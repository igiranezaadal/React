import { useState, useEffect } from "react";

export function useLocalStorage(key, initialValue) {
  // 1. Get the saved value from localStorage on the first render
  const [value, setValue] = useState(() => {
    try {
      const savedItem = window.localStorage.getItem(key);
      if (savedItem !== null) {
        return JSON.parse(savedItem);
      }
      return initialValue;
    } catch (error) {
      console.error("Error reading from localStorage:", error);
      return initialValue;
    }
  });

  // 2. Save the new value to localStorage whenever 'key' or 'value' changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Error saving to localStorage:", error);
    }
  }, [key, value]);

  return [value, setValue];
}