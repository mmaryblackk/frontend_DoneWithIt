import React from "react";
import { Alert, Keyboard, StyleSheet, View } from "react-native";

import * as Yup from "yup";

import { FormikHelpers } from "formik";
import { IListing, IListingResponse } from "../../types/intefaces";
import AppForm from "./AppForm";
import AppFormField from "./AppFormField";
import SubmitButton from "./SubmitButton";

interface IMessage {
  message: string;
}

const validationSchema: Yup.ObjectSchema<IMessage> = Yup.object({
  message: Yup.string().required().min(1).label("Message"),
});

function ContactSellerForm({ listing }: { listing: IListingResponse }) {
  function handleSubmit(
    values: { message: string },
    formikHelpers: FormikHelpers<{ message: string }>
  ): Promise<void> {
    throw new Error("Function not implemented.");
  }

  return (
    <View style={styles.container}>
      <AppForm
        initialValues={{ message: "" }}
        onSubmit={handleSubmit}
        validationSchema={validationSchema}
      >
        <AppFormField name="message" placeholder="Message..." maxLength={255} />
        <SubmitButton title="Contact seller" />
      </AppForm>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
  },
});

export default ContactSellerForm;
