"use client";

import AppButton from "@/app/_components/app-button";
import AppInput from "@/app/_components/app-input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box } from "@mui/material";
import { ChangeEvent, DragEvent, useRef, useState } from "react";
import {
  Controller,
  FieldErrors,
  useFieldArray,
  useForm,
} from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
import { buildBundle } from "../../action";
import { mergeEnvRows, parseEnvFile } from "./env-file";
import envSchema from "./schema";
import style from "./style";

type EnvFormValues = z.infer<typeof envSchema>;

const EMPTY_ROW = { key: "", value: "" };
const MAX_FILE_SIZE = 50 * 1024;

const EnvForm = () => {
  const { control, handleSubmit, formState, getValues, clearErrors } =
    useForm<EnvFormValues>({
      resolver: zodResolver(envSchema),
      defaultValues: { rows: [EMPTY_ROW] },
    });
  const { fields, append, remove, replace } = useFieldArray({
    control,
    name: "rows",
  });
  const { isSubmitting } = formState;
  const [isDragging, setIsDragging] = useState(false);
  const rowsRef = useRef<HTMLDivElement>(null);

  const scrollToRow = (index: number) => {
    // Đợi dòng mới được vẽ xong
    requestAnimationFrame(() => {
      rowsRef.current?.children[index]?.scrollIntoView({ block: "nearest" });
    });
  };

  const importFile = async (file?: File) => {
    if (!file || isSubmitting) {
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      toast.error("File quá lớn, tối đa 50KB");
      return;
    }

    let content: string;
    try {
      content = await file.text();
    } catch {
      toast.error("Không đọc được file");
      return;
    }

    const { rows, errorLines } = parseEnvFile(content);
    if (!rows.length) {
      toast.error("File không có biến nào dạng KEY=VALUE");
      return;
    }

    replace(mergeEnvRows(getValues("rows"), rows));
    clearErrors();
    toast.success(`Đã nhập ${rows.length} biến từ ${file.name}`);
    if (errorLines.length) {
      toast.warning(`Bỏ qua dòng sai dạng: ${errorLines.join(", ")}`);
    }
  };

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    importFile(e.target.files?.[0]);
    // Để chọn lại cùng một file vẫn nhận
    e.target.value = "";
  };

  // Nhận file thả vào bất kỳ đâu trong form, chỉ bắt kéo file để không ảnh
  // hưởng việc kéo chữ giữa các input
  const onDragOver = (e: DragEvent) => {
    if (e.dataTransfer.types.includes("Files")) {
      e.preventDefault();
      setIsDragging(true);
    }
  };

  const onDragLeave = (e: DragEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsDragging(false);
    }
  };

  const onDrop = (e: DragEvent) => {
    if (e.dataTransfer.types.includes("Files")) {
      e.preventDefault();
      setIsDragging(false);
      importFile(e.dataTransfer.files[0]);
    }
  };

  const addRow = () => {
    append(EMPTY_ROW);
    scrollToRow(fields.length);
  };

  // Gọi thành công thì backend đổi trạng thái qua socket và form này tự ẩn
  const submit = async ({ rows }: EnvFormValues) => {
    const env = Object.fromEntries(
      rows.filter((row) => row.key).map((row) => [row.key, row.value]),
    );
    const restResponse = await buildBundle(env);
    if (restResponse.status !== 200) {
      toast.error(`Đã có lỗi: ${restResponse.message}`);
    }
  };

  const onInvalid = (errors: FieldErrors<EnvFormValues>) => {
    const index = fields.findIndex((_, i) => errors.rows?.[i]);
    scrollToRow(index);
  };

  return (
    <Box
      sx={style.form}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <Box sx={style.title}>Biến môi trường (env)</Box>

      <Box sx={[style.dropZone, isDragging && style.activeDropZone]}>
        Thả file .env vào đây hoặc bấm để chọn file
        <Box
          component="input"
          type="file"
          aria-label="Chọn file .env"
          title=""
          disabled={isSubmitting}
          onChange={onFileChange}
          sx={style.fileInput}
        />
      </Box>

      <Box sx={style.table}>
        <Box sx={style.header}>
          <Box>Key</Box>
          <Box>Value</Box>
        </Box>
        <Box sx={style.rows} ref={rowsRef}>
          {fields.map((row, index) => (
            <Box sx={style.row} key={row.id}>
              <Controller
                name={`rows.${index}.key`}
                control={control}
                render={({ field, fieldState }) => (
                  <AppInput
                    placeholder="API_URL"
                    value={field.value}
                    onChange={field.onChange}
                    error={fieldState.error?.message}
                  />
                )}
              />
              <Controller
                name={`rows.${index}.value`}
                control={control}
                render={({ field }) => (
                  <AppInput
                    placeholder="https://example.com"
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
              <AppButton
                label="Xóa"
                type="secondary"
                disabled={fields.length === 1 || isSubmitting}
                onClick={() => remove(index)}
              />
            </Box>
          ))}
        </Box>
      </Box>

      <Box sx={style.buttonContainer}>
        <AppButton
          label="Thêm"
          type="secondary"
          disabled={isSubmitting}
          onClick={addRow}
        />
        <AppButton
          label="Build & upload"
          onClick={(e) => handleSubmit(submit, onInvalid)(e)}
          loading={isSubmitting}
          disabled={isSubmitting}
        />
      </Box>
    </Box>
  );
};

export default EnvForm;
