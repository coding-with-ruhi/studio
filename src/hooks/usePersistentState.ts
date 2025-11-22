"use client";

import { useState, useEffect, SetStateAction, Dispatch } from 'react';

const broadcastChannel =
  typeof window !== "undefined" ? new BroadcastChannel("app_state_channel") : null;

export function usePersistentState<T>(
  key: string,
  defaultValue: T
): [T, Dispatch<SetStateAction<T>>] {
  const [state, setState] = useState<T>(defaultValue);
  const [loaded, setLoaded] = useState(false);

  // Load from localStorage AFTER hydration
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const storedValue = window.localStorage.getItem(key);
      if (storedValue !== null) {
        setState(JSON.parse(storedValue));
      }
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
    }

    setLoaded(true);
  }, [key]);

  // Save to localStorage ONLY after initial load
  useEffect(() => {
    if (!loaded) return; // prevent hydration mismatch

    try {
      const valueToStore = JSON.stringify(state);
      window.localStorage.setItem(key, valueToStore);
      broadcastChannel?.postMessage({ key, newValue: valueToStore });
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, state, loaded]);


  // Listen to changes from other tabs
  useEffect(() => {
    if (!broadcastChannel) return;

    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.key === key) {
        setState(JSON.parse(event.data.newValue));
      }
    };

    broadcastChannel.addEventListener("message", handleMessage);

    return () => {
      broadcastChannel.removeEventListener("message", handleMessage);
    };
  }, [key]);

  // Listen for direct changes (Chrome devtools / other tabs)
  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === key && event.newValue !== null) {
        setState(JSON.parse(event.newValue));
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [key]);

  return [state, setState];
}
