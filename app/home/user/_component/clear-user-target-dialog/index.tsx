"use client";
import AppButton from "@/app/_components/app-button";
import AppDialog from "@/app/_components/app-dialog";
import { Box } from "@mui/material";
import { useState } from "react";
import { toast } from "sonner";
import { clearUserTargetAction } from "./action";
import style from "./style";

type ClearUserTargetDialogType = {
  closeDialog: () => void;
  onSubmit: () => void;
};

const ClearUserTargetDialog = ({
  closeDialog,
  onSubmit,
}: ClearUserTargetDialogType) => {
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    try {
      const restResponse = await clearUserTargetAction();
      if (restResponse.status !== 200) {
        toast.error(`Đã có lỗi: ${restResponse.message}`);
        return;
      }
      toast.success(
        `Đã xóa target riêng của ${restResponse.data?.quantity ?? 0} máy`,
      );
      closeDialog();
      onSubmit();
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppDialog open setOpen={closeDialog} title="Xóa tất cả target riêng">
      <Box sx={style.content}>
        Xóa target riêng của <b>tất cả các máy</b>, kể cả máy không có trong kết
        quả tìm kiếm và máy đã được rollback? Các máy này sẽ dùng lại target
        chung. Không thể hoàn tác.
      </Box>
      <Box sx={style.footer}>
        <AppButton
          label="Hủy"
          type="secondary"
          disabled={loading}
          onClick={closeDialog}
        />
        <AppButton
          label="Xóa tất cả"
          loading={loading}
          disabled={loading}
          onClick={submit}
        />
      </Box>
    </AppDialog>
  );
};

export default ClearUserTargetDialog;
