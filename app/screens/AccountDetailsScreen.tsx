import React from "react";
import { StyleSheet, View } from "react-native";
import * as Yup from "yup";

import { AppForm, AppFormField, SubmitButton } from "../components/forms";
import ImageInput from "../components/images/ImageInput";

import colors from "../config/colors";
import { SafeScreen } from "../components/SafeScreen";
import Icon from "../components/core/Icon";
import AppButton from "../components/core/AppButton";
import { FormikHelpers } from "formik";
import useAuth from "../auth/useAuth";

interface IUserEditFormValues {
  name: string;
  email: string;
  avatarUrl?: string | null;
}

const validationSchema: Yup.Schema<IUserEditFormValues> = Yup.object({
  avatarUrl: Yup.string().nullable(),
  name: Yup.string().required().min(1).label("Name"),
  email: Yup.string().email().required().min(1).label("Email"),
});

function AccountDetailsScreen() {
  const { user } = useAuth();
  function handleSubmit(
    values: IUserEditFormValues,
    formikHelpers: FormikHelpers<IUserEditFormValues>
  ): Promise<void> {
    throw new Error("Function not implemented.");
  }

  return (
    <SafeScreen style={styles.container}>
      <View style={styles.imageInput}>
        <View style={styles.pencilIcon}>
          <Icon name="pencil" backgroundColor={colors.primary} />
        </View>
        <ImageInput
          imageUri={user?.avatarUrl ?? ""}
          onChangeImage={() => {}}
          borderRadius={50}
        />
      </View>

      <View style={styles.form}>
        <AppForm<IUserEditFormValues>
          initialValues={{
            avatarUrl: user!.avatarUrl,
            name: user!.name,
            email: user!.email,
          }}
          onSubmit={handleSubmit}
          validationSchema={validationSchema}
        >
          <View style={styles.formFields}>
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
            <AppButton
              title="Reset Password"
              color="secondary"
              onPress={() => {}}
            />
            <View style={{ width: "100%", position: "absolute", bottom: 0 }}>
              <SubmitButton title="Submit changes" />
            </View>
          </View>
        </AppForm>
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
  },
  pencilIcon: {
    position: "absolute",
    zIndex: 1,
    right: 0,
  },
  imageInput: {
    marginBottom: 20,
  },

  form: {
    paddingVertical: 20,
    paddingHorizontal: 10,
    flex: 1,
  },

  formFields: {
    alignItems: "center",
    gap: 15,
    flex: 1,
  },
});

export default AccountDetailsScreen;
