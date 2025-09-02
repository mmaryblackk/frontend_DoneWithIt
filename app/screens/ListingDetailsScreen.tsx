import { StackScreenProps } from "@react-navigation/stack";
import { Image } from "expo-image";
import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import AppText from "../components/core/AppText";
import ContactSellerForm from "../components/forms/ContactSellerForm";
import { ListItem } from "../components/lists";
import Maps from "../components/Maps";

import colors from "../config/colors";

import { FeedStackParamList } from "../navigation/route-types";

type IListingDetailsScreenProps = StackScreenProps<
  FeedStackParamList,
  "ListingDetails"
>;

function ListingDetailsScreen({ route }: IListingDetailsScreenProps) {
  const { item } = route.params;
  console.log(item);

  const imageUrl = item.images[0].url;
  const thumbnailUrl = item.images[0].thumbnailUrl;

  return (
    <KeyboardAvoidingView
      behavior="position"
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 100}
    >
      <ScrollView>
        <Image
          style={styles.image}
          source={{ uri: imageUrl }}
          placeholder={{ uri: thumbnailUrl }}
          contentFit="cover"
          transition={500}
        />
        <View style={styles.detailsContainer}>
          <AppText style={styles.title}>{item.title}</AppText>
          {item.description && (
            <AppText style={styles.description}>{item.description}</AppText>
          )}
          <AppText style={styles.price}>${item.price}</AppText>
        </View>
        <View>
          <ListItem
            title={item.user.name}
            subTitle="5 Listings"
            image={require("../assets/icon.png")}
          />
        </View>
        <ContactSellerForm listing={item} />
        {item.location && <Maps location={item.location} title={item.title} />}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: 300,
  },
  detailsContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "500",
  },
  description: {
    fontSize: 16,
    fontWeight: "thin",
    color: colors.medium,
    marginTop: 10,
  },
  price: {
    color: colors.secondary,
    fontWeight: "bold",
    fontSize: 20,
    marginVertical: 10,
  },
});

export default ListingDetailsScreen;
