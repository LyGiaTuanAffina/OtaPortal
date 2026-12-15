"use client";
import AppButton, { AppButtonType } from "@/app/_components/app-button";
import AppInput from "@/app/_components/app-input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box } from "@mui/material";
import { useCallback, useMemo, useRef } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import addAppSchema from "./schema";
import { toast } from "sonner";
import { addAppAction } from "../../action";
import style from "./style";
import { App } from "@/utils/api/handlers/add-app-handler";

type AddAppFormType = {
  closeDialog: () => void;
  onSubmit: (app: App) => void;
};

const AddAppForm = ({ closeDialog, onSubmit }: AddAppFormType) => {
  const methods = useForm({
    resolver: zodResolver(addAppSchema),
    defaultValues: {
      name: "",
      repoLink: "",
      description: undefined,
      loading: false,
      cancelDisabled: false,
    },
  });

  const submit = useCallback(
    async (data: { name: string; repoLink: string }) => {
      methods.setValue("loading", true);
      methods.setValue("cancelDisabled", true);
      try {
        const restResponse = await addAppAction(data);
        if (restResponse.status !== 200) {
          toast.success(`Đã có lỗi: ${restResponse.message}`);
          return;
        }

        const app = restResponse.data;
        if (!app) {
          toast.success("Đã có lỗi xẩy ra");
          return;
        }

        onSubmit(app);
      } finally {
        methods.setValue("cancelDisabled", false);
        methods.setValue("loading", false);
      }
    },
    [methods, onSubmit],
  );

  const fields = useRef([
    { key: "name", label: "Tên" },
    { key: "repoLink", label: "Link source" },
    { key: "description", label: "Mô tả", multiline: true },
  ]);

  return (
    <FormProvider {...methods}>
      <Box sx={style.fieldContainer}>
        {fields.current.map((_field, index) => {
          return (
            <Controller
              key={index}
              name={_field.key}
              render={({ field, fieldState }) => {
                return (
                  <AppInput
                    label={_field.label}
                    multiline={_field.multiline}
                    onChange={field.onChange}
                    value={field.value}
                    error={fieldState.error?.message}
                  />
                );
              }}
            />
          );
        })}
      </Box>
      <Box sx={style.footer}>
        <Controller
          name={"cancelDisabled"}
          render={({ field }) => {
            return (
              <AppButton
                label={"Hủy"}
                onClick={closeDialog}
                type={"secondary"}
                disabled={field.value}
              />
            );
          }}
        />
        <Controller
          name={"loading"}
          render={({ field }) => {
            return (
              <AppButton
                label={"Lưu"}
                onClick={methods.handleSubmit(submit)}
                loading={field.value}
              />
            );
          }}
        />
      </Box>
    </FormProvider>
  );
};
export default AddAppForm;
