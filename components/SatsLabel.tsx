import Colors from "@/constants/Colors";
import { useColorScheme } from "@/components/useColorScheme";
import { MonoText } from "./StyledText";

const SatsLabel = () => {
  const colorScheme = useColorScheme();
  return (
    <MonoText style={{ color: Colors[colorScheme ?? "light"].tint }}>
      sat/vB
    </MonoText>
  );
};

export default SatsLabel;
