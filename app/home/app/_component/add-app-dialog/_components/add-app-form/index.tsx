"use client";
import AppButton from "@/app/_components/app-button";
import AppInput from "@/app/_components/app-input";
import { App } from "@/utils/api/handlers/add-app-handler";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box } from "@mui/material";
import { useCallback } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import { addAppAction } from "../../action";
import addAppSchema from "./schema";
import style from "./style";

type AddAppFormType = {
  closeDialog: () => void;
  onSubmit: (app: App) => void;
};

const fields = [
  { key: "name", label: "Tên" },
  { key: "repoLink", label: "Link source" },
  { key: "description", label: "Mô tả", multiline: true },
];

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
          toast.error(`Đã có lỗi: ${restResponse.message}`);
          return;
        }

        const app = restResponse.data;
        if (!app) {
          toast.error("Đã có lỗi xảy ra");
          return;
        }

        toast.success("Đã thêm ứng dụng");
        closeDialog();
        onSubmit(app);
      } finally {
        methods.setValue("cancelDisabled", false);
        methods.setValue("loading", false);
      }
    },
    [methods, closeDialog, onSubmit]
  );

  return (
    <FormProvider {...methods}>
      <Box sx={style.fieldContainer}>
        {fields.map((_field, index) => {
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
                disabled={field.value}
              />
            );
          }}
        />
      </Box>
    </FormProvider>
  );
};
export default AddAppForm;
