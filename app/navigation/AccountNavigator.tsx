import { createStackNavigator } from "@react-navigation/stack";
import React from "react";

import { AccountStackParamList } from "./route-types";
import routes from "./routes";

import AccountScreen from "../screens/AccountScreen";
import MessagesScreen from "../screens/MessagesScreen";
import AccountDetailsScreen from "../screens/AccountDetailsScreen";

const Stack = createStackNavigator<AccountStackParamList>();

const AccountNavigator: React.FC = () => (
  <Stack.Navigator>
    <Stack.Screen
      name={routes.PROFILE}
      component={AccountScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen name={routes.MESSAGES} component={MessagesScreen} />
    <Stack.Screen
      name={routes.ACCOUNT_DETAILS}
      component={AccountDetailsScreen}
    />
  </Stack.Navigator>
);

export default AccountNavigator;
