import { ReactNode } from "react";
import { StyleProp, ViewStyle } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

interface ISafeScreenProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export const SafeScreen = ({ children, style }: ISafeScreenProps) => (
  <SafeAreaProvider>
    <SafeAreaView style={[{ flex: 1, backgroundColor: "white" }, style]}>
      {children}
    </SafeAreaView>
  </SafeAreaProvider>
);
