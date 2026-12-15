"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import buildBundleSchema from "./schema";
import z from "zod";
import { Box } from "@mui/material";
import AppPicker from "./_component/app-picker";
import style from "./style";
import NativeVersionPicker from "./_component/native-version-picker";
import BranchPicker from "./_component/branch-picker";
import BundleVersionInput from "./_component/bundle-version-input";
import PlatformPicker from "./_component/platform-picker";
import BuildButton from "./_component/build-button";

export type FormValues = z.infer<typeof buildBundleSchema>;

const BuildBundleForm = () => {
  const method = useForm<FormValues>({
    resolver: zodResolver(buildBundleSchema),
    defaultValues: {
      app: { id: "", name: "" },
      nativeVersion: { id: "", version: "" },
      branch: { name: "", commit: "" },
      platform: { value: "android" },
    },
  });

  return (
    <FormProvider {...method}>
      <Box sx={style.page}>
        <AppPicker />
        <NativeVersionPicker />
        <BranchPicker />
        <BundleVersionInput />
        <PlatformPicker />
        <Box sx={style.buttonContainer}>
          <BuildButton />
        </Box>
      </Box>
    </FormProvider>
  );
};

export default BuildBundleForm;
