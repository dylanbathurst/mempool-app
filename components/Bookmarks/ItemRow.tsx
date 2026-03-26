import { router, useFocusEffect } from "expo-router";
import { Pressable, View } from "react-native";
import { MonoText } from "../StyledText";
import { shorten } from "@/helpers";
import { formatDistance } from "date-fns";
import { FC, useState } from "react";

const ItemRow: FC<{
  item: {
    createdAt: number;
    txid: string;
  };
}> = ({ item: event }) => {
  const [relativeTime, setRelativeTime] = useState<string>();
  const handlePress = () => {
    router.push({
      pathname: "/tx/[txid]",
      params: {
        txid: event.txid,
      },
    });
  };

  useFocusEffect(() => {
    const time = formatDistance(new Date(event.createdAt), new Date(), {
      includeSeconds: true,
      addSuffix: true,
    });
    setRelativeTime(time.replace(/less than|about/, ""));
  });

  return (
    <Pressable onPress={handlePress}>
      <View
        style={{
          width: "100%",
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <MonoText>{shorten(event.txid, 6)}</MonoText>
        <MonoText>{relativeTime}</MonoText>
      </View>
    </Pressable>
  );
};

export default ItemRow;
