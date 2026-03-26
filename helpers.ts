import { Platform } from "react-native";

export const isAndroid = Platform.OS === "android";

export const isIOS = Platform.OS === "ios";

export const shorten = (text: string, chars: number) => {
  const beginning = text.slice(0, chars);
  const ending = text.slice(text.length - chars);
  return `${beginning}...${ending}`;
};

export const satToBtc = (satAmount: number) => {
  const float = satAmount / 100_000_000;
  return float.toFixed(8);
};
