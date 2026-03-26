import { Text, TextProps } from "./Themed";

export function MonoText(
  props: TextProps & {
    style?: {
      fontWeight?:
        | "100"
        | "200"
        | "300"
        | "400"
        | "500"
        | "600"
        | "700"
        | "800"
        | "900";
    };
  }
) {
  let fontFamily = "SFMonoRegular";
  switch (props.style?.fontWeight) {
    case "100":
      fontFamily = "SFMonoLight";
      break;
    case "200":
      fontFamily = "SFMonoMedium";
      break;
    case "300":
      fontFamily = "SFMonoRegular";
      break;
    case "400":
      fontFamily = "SFMonoSemiBold";
      break;
    case "500":
      fontFamily = "SFMonoBold";
      break;
    case "600":
      fontFamily = "SFMonoHeavy";
      break;
  }
  return (
    <Text {...props} style={[{ fontFamily, color: "black" }, props.style]} />
  );
}
