import { FormikHelpers } from "formik";
import React, { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import * as Yup from "yup";

import { AppForm, AppFormField, SubmitButton } from "../components/forms";
import AppFormPicker from "../components/forms/AppFormPicker";
import FormImagePicker from "../components/forms/FormImagePicker";
import CategoryPickerItem from "../components/picker/CategoryPickerItem";
import { SafeScreen } from "../components/SafeScreen";

import UploadScreen from "./UploadScreen";

import { useApi } from "../hooks/useApi";
import { useLocation } from "../hooks/useLocation";

import categoriesApi from "../api/categories";
import listings from "../api/listings";
import useAuth from "../auth/useAuth";

import { ICategory, IError, IListing } from "../types/intefaces";

export interface IListingEditFormValues {
  title: string;
  price: number;
  description?: string;
  categoryId: string;
  userId: string;
  images: { url: string }[];
}

const validationSchema: Yup.Schema<IListingEditFormValues> = Yup.object({
  title: Yup.string().required().min(1).label("Title"),
  price: Yup.number().required().min(1).max(10000).label("Price"),
  description: Yup.string().label("Description"),
  categoryId: Yup.string().required().min(0).label("Category"),
  userId: Yup.string().required().min(0).label("User"),
  images: Yup.array()
    .of(
      Yup.object({
        url: Yup.string().required(),
      })
    )
    .min(1, "Please select at least one image")
    .required(),
});

function ListingEditScreen() {
  const location = useLocation();
  const { user } = useAuth();
  const [uploadVisible, setUploadVisible] = useState<boolean>(false);

  const { request: loadCategories, data: categories } = useApi<
    ICategory[],
    IError
  >(categoriesApi.getCategories);

  useEffect(() => {
    loadCategories();
  }, []);

  const handleSubmit = async (
    values: IListingEditFormValues,
    { resetForm }: FormikHelpers<IListingEditFormValues>
  ) => {
    setUploadVisible(true);
    const result = await listings.addListing({
      ...values,
      userId: user!._id,
      location,
    } as IListing);
    console.log("Submitting form with values:", {
      ...values,
      userId: user!._id,
      location,
    });

    if (!result.ok) {
      console.log("Add listing failed", {
        ok: result.ok,
        status: result.status,
        problem: result.problem,
        data: result.data,
        originalError: result.originalError?.message,
      });
      setUploadVisible(false);
      return alert("Could not save the listing.");
    }

    resetForm();
  };
  return (
    <SafeScreen style={styles.container}>
      <UploadScreen
        onDone={() => setUploadVisible(false)}
        visible={uploadVisible}
      />
      <AppForm<IListingEditFormValues>
        initialValues={{
          title: "",
          price: 0,
          description: "",
          categoryId: "",
          userId: user!._id,
          images: [],
        }}
        onSubmit={handleSubmit}
        validationSchema={validationSchema}
      >
        <FormImagePicker name="images" />
        <AppFormField name="title" placeholder="Title" maxLength={255} />
        <AppFormField
          keyboardType="numeric"
          maxLength={8}
          name="price"
          placeholder="Price"
          width={120}
        />
        <AppFormPicker
          items={categories ?? []}
          numberOfColumns={3}
          name="categoryId"
          PickerItemComponent={CategoryPickerItem}
          placeholder="Category"
          width="50%"
        />
        <AppFormField
          maxLength={255}
          multiline
          name="description"
          placeholder="Description"
          numberOfLines={3}
        />
        <SubmitButton title="Post" />
      </AppForm>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
});

export default ListingEditScreen;
