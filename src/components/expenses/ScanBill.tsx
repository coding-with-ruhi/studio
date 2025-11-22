"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, ScanLine } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { extractExpenseFromImage } from "@/ai/flows/extract-expense-flow";
import type { ExtractExpenseOutput } from "@/ai/flows/extract-expense-flow";

export type ExtractedExpense = ExtractExpenseOutput;

interface ScanBillProps {
  onScan: (data: ExtractedExpense) => void;
}

export function ScanBill({ onScan }: ScanBillProps) {
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const imageDataUri = reader.result as string;
        
        try {
            const result = await extractExpenseFromImage({ imageDataUri });
            if (!result || !result.name || result.amount === undefined || !result.category) {
                 throw new Error("AI failed to extract all details.");
            }
            onScan(result);
        } catch(e) {
             console.error("AI extraction error:", e);
             toast({
                title: "Scan Failed",
                description: "The AI couldn't read the details from the bill. Please enter them manually.",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
      };
      reader.onerror = (error) => {
        console.error("File reading error:", error);
        toast({
          title: "Error Reading File",
          description: "Could not read the selected image file.",
          variant: "destructive",
        });
        setIsLoading(false);
      };
    } catch (error) {
      console.error("Error handling file:", error);
      toast({
        title: "Something Went Wrong",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
      setIsLoading(false);
    }
    
    // Reset file input to allow scanning the same file again
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
        capture="environment"
      />
      <Button variant="outline" onClick={handleButtonClick} disabled={isLoading}>
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <ScanLine className="mr-2 h-4 w-4" />
        )}
        Scan Bill
      </Button>
    </>
  );
}
