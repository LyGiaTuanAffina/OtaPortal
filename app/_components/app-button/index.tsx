"use client";

import { Button } from "@mui/material";
import { MouseEventHandler } from "react";
import style from "./style";

export type AppButtonType = {
  width?: string | number;
  label: string;
  onClick: MouseEventHandler<HTMLButtonElement> | undefined;
  loading?: boolean;
  type?: "primary" | "secondary";
  disabled?: boolean;
};

const AppButton = ({
  onClick,
  label,
  width,
  loading = false,
  type = "primary",
  disabled = false,
}: AppButtonType) => {
  return (
    <Button
      sx={[
        style.button,
        type === "secondary" && style.secondaryButton,
        { width: width },
      ]}
      disabled={disabled}
      onClick={onClick}
    >
      {loading ? "pending" : label}
    </Button>
  );
};

export default AppButton;
