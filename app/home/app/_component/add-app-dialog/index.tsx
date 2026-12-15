"use client";
import AppDialog from "@/app/_components/app-dialog";
import { App } from "@/utils/api/handlers/add-app-handler";
import { useCallback } from "react";
import AddAppForm from "./_components/add-app-form";

type AddAppDialogType = {
  open: boolean;
  setOpen: (open: boolean) => void;
  onSubmit: (app: App) => void;
};

const AddAppDialog = ({ onSubmit, open, setOpen }: AddAppDialogType) => {
  const closeDialog = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  return (
    <AppDialog open={open} setOpen={setOpen} title={"Thêm ứng dụng"}>
      <AddAppForm closeDialog={closeDialog} onSubmit={onSubmit} />
    </AppDialog>
  );
};

export default AddAppDialog;
