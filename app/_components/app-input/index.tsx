"use client";

import { Box, TextField } from "@mui/material";
import { ChangeEvent, HTMLInputTypeAttribute } from "react";
import style from "./styles";

type AppInputType<T> = {
  type?: HTMLInputTypeAttribute;
  value?: T;
  onChange: (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => void;
  error?: string;
  label?: string;
  placeholder?: string;
  multiline?: boolean;
};

const AppInput = <T,>({
  value,
  onChange,
  error,
  label,
  type = "text",
  placeholder,
  multiline = false,
}: AppInputType<T>) => {
  return (
    <div>
      {label && <Box sx={style.label}>{label}</Box>}
      <TextField
        sx={style.input}
        multiline={multiline}
        type={type}
        value={value}
        onChange={onChange}
        error={!!error}
        helperText={error}
        placeholder={placeholder}
      />
    </div>
  );
};

export default AppInput;
