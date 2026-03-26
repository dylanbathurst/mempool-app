import * as React from "react";
import { StyleSheet, View } from "react-native";
import Svg, {
  SvgProps,
  G,
  Path,
  Defs,
  Pattern,
  Use,
  Rect,
} from "react-native-svg";

const Checkered = () => (
  <View style={styles.container}>
    <Svg width="100%" height="100%">
      <Rect width="100%" height="100%" fill="url(#checkered)" />
      <Defs>
        <Pattern
          viewBox="0,0,10,10"
          id="checkered"
          patternUnits="userSpaceOnUse"
          width="5"
          height="5"
        >
          <Rect x="0" y="0" width="5" height="5" fill="#a7a7a7" />
          <Rect x="5" y="5" width="5" height="5" fill="#a7a7a7" />
        </Pattern>
      </Defs>
    </Svg>
  </View>
);
export default Checkered;

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#FFFFFF",
  },
});
