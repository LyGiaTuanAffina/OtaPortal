"use client";

import AppButton from "@/app/_components/app-button";
import useSocket from "@/app/home/_custom-hook/use-socket";
import { isFailStatus, Status } from "@/utils/api/dto/app-event";
import { Box } from "@mui/material";
import { useState } from "react";
import { toast } from "sonner";
import { rollbackBuildStatus, uploadBundleAgain } from "../../action";
import style from "./style";

// Các bước dừng lại chờ người dùng, bấm hoàn tất để quay về form chọn app
const DONE_STATUSES: Status[] = [
  Status.INSTALL_SUCCESS,
  Status.BUNDLE_SUCCESS,
  Status.BUNDLE_UPLOAD_SUCCESS,
];

// Bundle đã build xong nhưng chưa đẩy lên được
const UPLOAD_AGAIN_STATUSES: Status[] = [
  Status.BUNDLE_UPLOAD_FAIL,
  Status.BUNDLE_SUCCESS,
];

const StatusActions = () => {
  const { currentStatus } = useSocket();
  const [loading, setLoading] = useState(false);

  if (!currentStatus) {
    return null;
  }

  const isFail = isFailStatus(currentStatus);

  if (!isFail && !DONE_STATUSES.includes(currentStatus)) {
    return null;
  }

  // Gọi thành công thì trạng thái mới được gửi về qua socket
  const callApi = async (
    api: () => ReturnType<typeof rollbackBuildStatus>,
  ) => {
    setLoading(true);
    try {
      const restResponse = await api();
      if (restResponse.status !== 200) {
        toast.error(`Đã có lỗi: ${restResponse.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={style.actions}>
      {isFail && (
        <AppButton
          label="Rollback"
          type="secondary"
          disabled={loading}
          onClick={() => callApi(() => rollbackBuildStatus(false))}
        />
      )}
      {UPLOAD_AGAIN_STATUSES.includes(currentStatus) && (
        <AppButton
          label="Đẩy lại"
          type="secondary"
          disabled={loading}
          onClick={() =>
            callApi(() =>
              uploadBundleAgain(currentStatus === Status.BUNDLE_UPLOAD_FAIL),
            )
          }
        />
      )}
      <AppButton
        label={isFail ? "Reset" : "Hoàn tất"}
        disabled={loading}
        onClick={() => callApi(() => rollbackBuildStatus(true))}
      />
    </Box>
  );
};

export default StatusActions;
