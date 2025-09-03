import { StackScreenProps } from "@react-navigation/stack";
import React, { useEffect } from "react";
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import Swiper from "react-native-swiper";

import AppActivityIndicator from "../components/AppActivityIndicator";
import AppText from "../components/core/AppText";
import Icon from "../components/core/Icon";
import ContactSellerForm from "../components/forms/ContactSellerForm";
import { ListItem } from "../components/lists";
import Maps from "../components/Maps";

import colors from "../config/colors";

import { FeedStackParamList } from "../navigation/route-types";
import { useUsersStore } from "../store/useUsersStore";

type IListingDetailsScreenProps = StackScreenProps<
  FeedStackParamList,
  "ListingDetails"
>;

const { width } = Dimensions.get("window");

function ListingDetailsScreen({ route }: IListingDetailsScreenProps) {
  const { item } = route.params;

  const { currentUser: user, loadUserById } = useUsersStore();

  useEffect(() => {
    loadUserById(item.user._id);
  }, [item.user._id]);

  const imageUrl = item.images[0].url;

  if (!user) return <AppActivityIndicator visible={!user} />;

  return (
    <KeyboardAvoidingView
      behavior="position"
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 100}
    >
      <ScrollView>
        {item.images.length > 1 ? (
          <Swiper
            style={{ height: 300 }}
            containerStyle={{ height: 300 }}
            loadMinimal
            loadMinimalSize={item.images.length}
            showsPagination
            dotStyle={{ backgroundColor: "rgba(255,255,255,0.5)" }}
            activeDotStyle={{ backgroundColor: colors.primary }}
          >
            {item.images.map((img) => (
              <Image
                key={img.url}
                style={{ width, height: 300 }}
                source={{ uri: img.url }}
                resizeMode="cover"
              />
            ))}
          </Swiper>
        ) : (
          <Image
            style={styles.image}
            source={{ uri: imageUrl }}
            resizeMode="cover"
          />
        )}
        <View style={styles.detailsContainer}>
          <AppText style={styles.title}>{item.title}</AppText>
          {item.description && (
            <AppText style={styles.description}>{item.description}</AppText>
          )}
          <AppText style={styles.price}>${item.price}</AppText>
        </View>
        <View>
          <ListItem
            title={user.name}
            subTitle="5 Listings"
            {...(user.avatarUrl
              ? { image: { uri: user.avatarUrl } }
              : {
                  IconComponent: (
                    <Icon
                      name="account"
                      backgroundColor={colors.light2}
                      size={60}
                    />
                  ),
                })}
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
