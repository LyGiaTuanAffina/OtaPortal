"use client";
import AppButton from "@/app/_components/app-button";
import AppDialog from "@/app/_components/app-dialog";
import { Box } from "@mui/material";
import style from "./style";

type ErrorDetailDialogType = {
  errorReport: {
    bundle: string;
    deviceId: string;
    message: string;
    createAt: string;
  };
  closeDialog: () => void;
};

const ErrorDetailDialog = ({
  errorReport,
  closeDialog,
}: ErrorDetailDialogType) => {
  const { bundle, deviceId, message, createAt } = errorReport;

  return (
    <AppDialog open setOpen={closeDialog} title="Chi tiết lỗi">
      <Box sx={style.content}>
        <Box>
          <Box>
            Bundle: <b>{bundle}</b>
          </Box>
          <Box>
            Device id: <b>{deviceId}</b>
          </Box>
          <Box>
            Thời gian: <b>{createAt}</b>
          </Box>
        </Box>
        <Box sx={style.message}>{message}</Box>
      </Box>
      <Box sx={style.footer}>
        <AppButton label="Đóng" type="secondary" onClick={closeDialog} />
      </Box>
    </AppDialog>
  );
};

export default ErrorDetailDialog;
