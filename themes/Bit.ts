import { Theme } from "@react-navigation/native";
import { DefaultTheme } from "@react-navigation/native";

type BitTheme = Theme & {
  colors: Record<string, string>;
};

const Bit: BitTheme = {
  ...DefaultTheme,
  dark: false,
  colors: {
    primary: "rgb(0, 122, 255)",
    background: "#C0C0C0",
    card: "rgb(255, 255, 255)",
    text: "rgb(0, 0, 0)",
    border: "rgb(216, 216, 216)",
    notification: "rgb(255, 59, 48)",
    white: "white",
    backgrounddark: "#acacac",
  },
};

export default Bit;
