import { useFocusEffect } from "@react-navigation/native";
import { StackScreenProps } from "@react-navigation/stack";
import { useCallback } from "react";
import { FlatList, StyleSheet } from "react-native";

import { useListingsStore } from "../store/useListingsStore";

import AppActivityIndicator from "../components/AppActivityIndicator";
import Card from "../components/Card";
import { SafeScreen } from "../components/SafeScreen";
import AppButton from "../components/core/AppButton";
import AppText from "../components/core/AppText";

import colors from "../config/colors";

import { FeedStackParamList } from "../navigation/route-types";
import routes from "../navigation/routes";

type IListingsScreenProps = StackScreenProps<FeedStackParamList, "Listings">;

function ListingsScreen({ navigation }: IListingsScreenProps) {
  const { listings, loadListings, loading, error } = useListingsStore();

  useFocusEffect(
    useCallback(() => {
      loadListings();
    }, [])
  );

  return (
    <>
      <AppActivityIndicator visible={loading} />
      <SafeScreen style={styles.screen}>
        {error && (
          <>
            <AppText>Couldn't load the listings.</AppText>
            <AppButton title="Retry" onPress={loadListings} />
          </>
        )}
        <FlatList
          data={listings}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <Card
              title={item.title}
              subTitle={`$${item.price}`}
              imageUrl={item.images[0].url}
              thumbnailUrl={item.images[0].thumbnailUrl || ""}
              onPress={() =>
                navigation.navigate(routes.LISTING_DETAILS, { item })
              }
            />
          )}
        />
      </SafeScreen>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    paddingHorizontal: 20,
    backgroundColor: colors.light,
  },
});

export default ListingsScreen;
