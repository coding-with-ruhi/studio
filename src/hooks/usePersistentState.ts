"use client";

import { useState, useEffect, useCallback, SetStateAction, Dispatch } from 'react';

// A simple event emitter to notify other tabs/windows
const broadcastChannel = (typeof window !== 'undefined') && new BroadcastChannel('app_state_channel');

export function usePersistentState<T>(key: string, defaultValue: T): [T, Dispatch<SetStateAction<T>>] {
    const [state, setState] = useState<T>(() => {
        if (typeof window === 'undefined') {
            return defaultValue;
        }
        try {
            const storedValue = window.localStorage.getItem(key);
            return storedValue ? JSON.parse(storedValue) : defaultValue;
        } catch (error) {
            console.error(`Error reading localStorage key “${key}”:`, error);
            return defaultValue;
        }
    });

    // This effect runs when the state changes and updates localStorage
    useEffect(() => {
        if (typeof window !== 'undefined') {
            try {
                const valueToStore = JSON.stringify(state);
                window.localStorage.setItem(key, valueToStore);
                // Notify other tabs
                broadcastChannel && broadcastChannel.postMessage({ key, newValue: valueToStore });
            } catch (error) {
                console.error(`Error setting localStorage key “${key}”:`, error);
            }
        }
    }, [key, state]);

    // This effect listens for changes from other tabs/windows
    useEffect(() => {
        const handleMessage = (event: MessageEvent) => {
            if (event.data && event.data.key === key) {
                try {
                    setState(JSON.parse(event.data.newValue));
                } catch (error) {
                     console.error(`Error parsing broadcasted value for key “${key}”:`, error);
                }
            }
        };

        broadcastChannel && broadcastChannel.addEventListener('message', handleMessage);

        return () => {
            broadcastChannel && broadcastChannel.removeEventListener('message', handleMessage);
        };
    }, [key]);

    // This effect listens for direct storage changes (e.g., from dev tools or other windows)
    useEffect(() => {
        const handleStorageChange = (event: StorageEvent) => {
            if (event.key === key && event.newValue !== null) {
                 try {
                    setState(JSON.parse(event.newValue));
                 } catch (error) {
                    console.error(`Error parsing storage event value for key “${key}”:`, error);
                 }
            }
        };

        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, [key]);


    return [state, setState];
}
