import useBlocksTipHeight from "@/components/useBlocksTipHeight";
import Bit from "@/themes/Bit";
import { TxStatus } from "@mempool/mempool.js/lib/interfaces/bitcoin/transactions";
import { FC } from "react";
import { Image, Pressable, View } from "react-native";
import Toast from "react-native-root-toast";

interface ConfirmationsProps {
  status: TxStatus;
}
const Confirmations: FC<ConfirmationsProps> = ({ status }) => {
  const { data: blockTip } = useBlocksTipHeight();

  if (!blockTip) return null;
  const confirmations = status.confirmed
    ? blockTip - status.block_height + 1
    : -1;

  const handlePress = () => {
    const text = status.confirmed
      ? `${confirmations} Confirmations`
      : "This transaction is not confirmed";
    Toast.show(text, {
      containerStyle: {
        backgroundColor: Bit.colors.background,
        borderRadius: 0,
        borderTopColor: Bit.colors.border,
        borderLeftColor: Bit.colors.border,
        borderWidth: 2,
      },
      opacity: 1,
      shadow: false,
      textColor: Bit.colors.text,
      position: 90,
    });
  };

  return (
    <View>
      <Pressable onPress={handlePress}>
        {!status.confirmed ? (
          <Image source={require("../../assets/images/Small/HourGlass.png")} />
        ) : (
          <ConfirmationsImage confirmations={confirmations} />
        )}
      </Pressable>
    </View>
  );
};

const ConfirmationsImage: FC<{ confirmations: number }> = ({
  confirmations,
}) => {
  switch (confirmations) {
    case 1:
      return (
        <Image
          source={require("../../assets/images/Small/BatteryIndicator-25.png")}
        />
      );
    case 2:
      return (
        <Image
          source={require("../../assets/images/Small/BatteryIndicator-50.png")}
        />
      );
    case 3:
      return (
        <Image
          source={require("../../assets/images/Small/BatteryIndicator-75.png")}
        />
      );
    default:
      return (
        <Image
          source={require("../../assets/images/Small/BatteryIndicator-100.png")}
        />
      );
  }
};

export default Confirmations;
