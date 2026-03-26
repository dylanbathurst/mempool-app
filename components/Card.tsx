import { FunctionComponent, PropsWithChildren } from "react";
import { StyleSheet, View } from "react-native";

type BasicCardProps = FunctionComponent<
  PropsWithChildren & {
    style?: any;
    contentContainerStyle?: any;
  }
>;
const BasicCard: BasicCardProps = ({
  children,
  style,
  contentContainerStyle,
  ...rest
}) => {
  return (
    <View style={[styles.container, style]} {...rest}>
      <View
        style={{
          flex: 1,
          borderTopWidth: 1,
          borderTopColor: "white",
          borderLeftWidth: 1,
          borderLeftColor: "white",
        }}
      >
        <View
          style={[
            {
              flex: 1,
              borderBottomWidth: 1,
              borderBottomColor: "#818181",
              borderRightWidth: 1,
              borderRightColor: "#818181",
            },
            contentContainerStyle,
          ]}
        >
          {children}
        </View>
      </View>
    </View>
  );
};

const InsetCard: BasicCardProps = ({
  children,
  style,
  contentContainerStyle,
  ...rest
}) => {
  return (
    <View style={[styles.insetContainer, style]} {...rest}>
      <View
        style={[
          {
            flex: 1,
            paddingVertical: 12,
            paddingHorizontal: 10,
            borderBottomWidth: 1,
            borderRightWidth: 1,
            borderBottomColor: "white",
            borderRightColor: "white",
          },
          contentContainerStyle,
        ]}
      >
        {children}
      </View>
    </View>
  );
};

const PaddedCard: FunctionComponent<PropsWithChildren> = ({ children }) => {
  return <View style={{ padding: 15 }}>{children}</View>;
};

const CardTitle: FunctionComponent<PropsWithChildren> = ({ children }) => {
  return (
    <View
      style={{
        alignItems: "center",
        flexDirection: "row",
        marginBottom: 15,
        gap: 10,
      }}
    >
      {children}
    </View>
  );
};

export { BasicCard, PaddedCard, CardTitle, InsetCard };

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderBottomColor: "black",
    borderRightColor: "black",
  },
  insetContainer: {
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderTopColor: "#818181",
    borderLeftColor: "#818181",
  },
});
