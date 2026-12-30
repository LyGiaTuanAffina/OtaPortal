"use client";
import AppDialog from "@/app/_components/app-dialog";
import { useCallback } from "react";
import AddNativeVersionForm from "./_components/add-native-version-form";

type AddNativeVersionDialogType = {
  appId: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  onSubmit: () => void;
};

const AddNativeVersionDialog = ({
  appId,
  open,
  setOpen,
  onSubmit,
}: AddNativeVersionDialogType) => {
  const closeDialog = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  return (
    <AppDialog open={open} setOpen={setOpen} title={"Thêm native version"}>
      <AddNativeVersionForm
        appId={appId}
        closeDialog={closeDialog}
        onSubmit={onSubmit}
      />
    </AppDialog>
  );
};

export default AddNativeVersionDialog;
