import { BasicCard, CardTitle, InsetCard, PaddedCard } from "../Card";
import { MonoText } from "../StyledText";
import { FlatList, StyleSheet } from "react-native";
import ItemRow from "./ItemRow";
import Empty from "./Empty";
import { NotificationsShimmer } from "../Loading";
import { useSettings } from "@/providers/UserSettingsProvider";

const BookmarksCard = () => {
  const { settings, loading } = useSettings();
  return (
    <BasicCard>
      <PaddedCard>
        <CardTitle>
          <MonoText style={styles.cardTitle}>BOOKMARKS</MonoText>
        </CardTitle>
        <InsetCard>
          <FlatList
            scrollEnabled={false}
            data={settings.bookmarks.txids}
            contentContainerStyle={styles.contentContainer}
            renderItem={({ item }) => <ItemRow item={item} />}
            keyExtractor={(item) => item.txid}
            ListEmptyComponent={() => {
              return loading ? <NotificationsShimmer /> : <Empty />;
            }}
          />
        </InsetCard>
      </PaddedCard>
    </BasicCard>
  );
};

export default BookmarksCard;

const styles = StyleSheet.create({
  contentContainer: {
    gap: 10,
  },
  cardTitle: {
    color: "black",
    fontWeight: "400",
    fontSize: 14,
    letterSpacing: 2,
  },
});
