"use client";
import AppButton from "@/app/_components/app-button";
import AppInput from "@/app/_components/app-input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
import { addNativeVersionAction } from "../../action";
import addNativeVersionSchema from "./schema";
import style from "./style";

type AddNativeVersionFormType = {
  appId: string;
  closeDialog: () => void;
  onSubmit: () => void;
};

type FormValues = z.infer<typeof addNativeVersionSchema>;

const fields: {
  key: keyof FormValues;
  label: string;
  type?: string;
  multiline?: boolean;
}[] = [
  { key: "version", label: "Version" },
  { key: "password", label: "Mật khẩu", type: "password" },
  { key: "description", label: "Mô tả", multiline: true },
];

const AddNativeVersionForm = ({
  appId,
  closeDialog,
  onSubmit,
}: AddNativeVersionFormType) => {
  const { control, handleSubmit, formState } = useForm<FormValues>({
    resolver: zodResolver(addNativeVersionSchema),
    defaultValues: { version: "", password: "", description: "" },
  });
  const { isSubmitting } = formState;

  const submit = async ({ version, password, description }: FormValues) => {
    const restResponse = await addNativeVersionAction({
      appId,
      version,
      password,
      description: description || undefined,
    });

    if (restResponse.status !== 200) {
      toast.error(`Đã có lỗi: ${restResponse.message}`);
      return;
    }

    toast.success("Thêm native version thành công");
    closeDialog();
    onSubmit();
  };

  return (
    <>
      <Box sx={style.fieldContainer}>
        {fields.map((_field) => (
          <Controller
            key={_field.key}
            name={_field.key}
            control={control}
            render={({ field, fieldState }) => (
              <AppInput
                label={_field.label}
                type={_field.type}
                multiline={_field.multiline}
                onChange={field.onChange}
                value={field.value}
                error={fieldState.error?.message}
              />
            )}
          />
        ))}
      </Box>
      <Box sx={style.footer}>
        <AppButton
          label={"Hủy"}
          onClick={closeDialog}
          type={"secondary"}
          disabled={isSubmitting}
        />
        <AppButton
          label={"Lưu"}
          onClick={handleSubmit(submit)}
          loading={isSubmitting}
          disabled={isSubmitting}
        />
      </Box>
    </>
  );
};

export default AddNativeVersionForm;
