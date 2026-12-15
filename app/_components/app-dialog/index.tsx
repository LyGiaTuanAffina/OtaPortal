"use client";

import { Box, Dialog } from "@mui/material";
import { ReactNode, useCallback } from "react";
import style from "./style";
import AppButton, { AppButtonType } from "../app-button";

export type AppDialogType = {
  open: boolean;
  setOpen: (open: boolean) => void;
  title: string;
  children?: ReactNode;
};

const AppDialog = ({ open, setOpen, title, children }: AppDialogType) => {
  const closeDialog = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  return (
    <Dialog open={open} onClose={closeDialog} sx={style.dialog}>
      <Box sx={style.title}>{title}</Box>
      <Box>{children}</Box>
    </Dialog>
  );
};

export default AppDialog;
