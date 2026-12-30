"use client";
import AppButton from "@/app/_components/app-button";
import AppDialog from "@/app/_components/app-dialog";
import { Box } from "@mui/material";
import { useState } from "react";
import { toast } from "sonner";
import { createTargetBundleAction } from "./action";
import style from "./style";

type SetTargetDialogType = {
  bundle: {
    id: string;
    version: string;
    platform: string;
    nativeVersionId: string;
  };
  closeDialog: () => void;
  onSubmit: () => void;
};

const SetTargetDialog = ({
  bundle,
  closeDialog,
  onSubmit,
}: SetTargetDialogType) => {
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    try {
      const restResponse = await createTargetBundleAction({
        nativeVersionId: bundle.nativeVersionId,
        bundleId: bundle.id,
      });
      if (restResponse.status !== 200) {
        toast.error(`Đã có lỗi: ${restResponse.message}`);
        return;
      }
      toast.success(`Đã chọn bundle ${bundle.version} làm target`);
      closeDialog();
      onSubmit();
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppDialog open setOpen={closeDialog} title="Đặt làm target">
      <Box sx={style.content}>
        Phát hành bundle <b>{bundle.version}</b> (id {bundle.id}) cho các máy{" "}
        <b>{bundle.platform}</b> thuộc native version id{" "}
        <b>{bundle.nativeVersionId}</b>? Target hiện tại sẽ bị thay thế.
      </Box>
      <Box sx={style.footer}>
        <AppButton
          label="Hủy"
          type="secondary"
          disabled={loading}
          onClick={closeDialog}
        />
        <AppButton
          label="Đồng ý"
          loading={loading}
          disabled={loading}
          onClick={submit}
        />
      </Box>
    </AppDialog>
  );
};

export default SetTargetDialog;
