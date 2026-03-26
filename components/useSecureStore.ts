import * as SecureStore from "expo-secure-store";
import { useCallback, useEffect, useState } from "react";

export const useLocalStorage = <T>(
  key: string,
  defaultValue?: T
): [T, (value: T) => void] => {
  const [value, setLocalValue] = useState<T>();

  useEffect(() => {
    SecureStore.getItemAsync(key).then((value) => {
      if (value) {
        setValue(value as T);
      }
    });
  }, [key]);

  const setValue = useCallback(
    (value: T) => {
      try {
        if (value !== undefined) {
          SecureStore.setItemAsync(key, value as string).then(() => {
            setLocalValue(value);
          });
        } else {
          SecureStore.deleteItemAsync(key).then(() => {
            setLocalValue(value);
          });
        }
      } catch (e) {
        throw new Error(`could not set ${value} to secure store`);
      }
    },
    [key, defaultValue]
  );

  return [value || (defaultValue as T), setValue];
};
