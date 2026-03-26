import Bit from "@/themes/Bit";
import ContentLoader, { Rect } from "react-content-loader/native";
import { Dimensions, View } from "react-native";

export const DashboardShimmer = () => {
  const screenWidth = Dimensions.get("screen").width;
  const blockWidth = screenWidth - 32;
  return (
    <View>
      <ContentLoader
        backgroundColor={Bit.colors.backgrounddark}
        foregroundColor={Bit.colors.background}
        height={900}
        speed={2}
        width="100%"
      >
        <Rect x="16" y="0" rx="0" ry="0" width={180} height={37} />
        <Rect x="205" y="0" rx="0" ry="0" width={180} height={37} />
        <Rect x="16" y="55" rx="0" ry="0" width={blockWidth} height={322} />
        <Rect x="16" y="397" rx="0" ry="0" width={blockWidth} height={220} />
      </ContentLoader>
    </View>
  );
};

export const NotificationsShimmer = () => {
  const screenWidth = Dimensions.get("screen").width;
  const blockWidth = screenWidth - 32;
  return (
    <View>
      <ContentLoader
        backgroundColor={Bit.colors.backgrounddark}
        foregroundColor={Bit.colors.background}
        height={140}
        speed={2}
        width="100%"
      >
        <Rect x="0" y="0" rx="0" ry="0" width={"80%"} height={37} />
        <Rect x="88%" y="0" rx="0" ry="0" width={37} height={37} />

        <Rect x="0" y="50" rx="0" ry="0" width={"80%"} height={37} />
        <Rect x="88%" y="50" rx="0" ry="0" width={37} height={37} />

        <Rect x="0" y="100" rx="0" ry="0" width={"80%"} height={37} />
        <Rect x="88%" y="100" rx="0" ry="0" width={37} height={37} />
      </ContentLoader>
    </View>
  );
};
