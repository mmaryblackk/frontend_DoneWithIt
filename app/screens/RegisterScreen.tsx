import React from "react";
import { Image, StyleSheet } from "react-native";
import * as Yup from "yup";

import {
  AppErrorMessage,
  AppForm,
  AppFormField,
  SubmitButton,
} from "../components/forms";
import { SafeScreen } from "../components/SafeScreen";

import useAuth from "../auth/useAuth";
import { useAuthStore } from "../store/useAuthStore";
import { useUsersStore } from "../store/useUsersStore";
import { IUserInfo } from "../types/intefaces";

const validationSchema: Yup.Schema<IUserInfo> = Yup.object().shape({
  name: Yup.string().required().label("Name"),
  email: Yup.string().required().email().label("Email"),
  password: Yup.string().required().min(4).label("Password"),
});

function RegisterScreen() {
  const { registerUser, error: registerError } = useUsersStore();
  const { loginUser, error: authError } = useAuthStore();
  const auth = useAuth();

  const handleSubmit = async (userInfo: IUserInfo) => {
    await registerUser(userInfo);

    if (registerError) {
      console.log("Registration error:", registerError);
      return;
    }

    await loginUser(userInfo.email, userInfo.password);

    if (authError) {
      console.log("Login error:", authError);
      return;
    }
    const token = useAuthStore().token;
    auth.logIn(token as string);
  };

  return (
    <>
      <SafeScreen style={styles.container}>
        <Image style={styles.logo} source={require("../assets/logo-red.png")} />
        <AppForm<IUserInfo>
          initialValues={{ name: "", email: "", password: "" }}
          onSubmit={handleSubmit}
          validationSchema={validationSchema}
        >
          <AppErrorMessage
            error={registerError || authError || ""}
            visible={!!(registerError || authError)}
          />
          <AppFormField
            name="name"
            autoCapitalize="words"
            autoCorrect={false}
            placeholder="Name"
            icon="account"
            textContentType="name"
          />
          <AppFormField
            name="email"
            autoCapitalize="none"
            autoCorrect={false}
            placeholder="Email"
            icon="email"
            keyboardType="email-address"
            textContentType="emailAddress"
          />
          <AppFormField
            name="password"
            autoCapitalize="none"
            autoCorrect={false}
            placeholder="Password"
            icon="lock"
            keyboardType="email-address"
            textContentType="password"
            secureTextEntry
          />
          <SubmitButton title="Register" />
        </AppForm>
      </SafeScreen>
    </>
  );
}

export default RegisterScreen;

const styles = StyleSheet.create({
  container: { padding: 10 },
  logo: {
    width: 80,
    height: 80,
    alignSelf: "center",
    marginTop: 50,
    marginBottom: 20,
  },
});
