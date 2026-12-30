import { BundleEvent, isFailStatus, Status } from "@/utils/api/dto/app-event";
import { toast } from "sonner";

const FAIL_TITLES: Partial<Record<Status, string>> = {
  [Status.VALIDATE_DATA_FAIL]: "Kiểm tra dữ liệu thất bại",
  [Status.CLEAR_FAIL]: "Xóa source cũ thất bại",
  [Status.CLONE_FAIL]: "Clone source thất bại",
  [Status.INSTALL_FAIL]: "Cài package thất bại",
  [Status.DECODE_ENV_FAIL]: "Đọc env thất bại",
  [Status.BUNDLE_FAIL]: "Build bundle thất bại",
  [Status.BUNDLE_UPLOAD_FAIL]: "Upload bundle thất bại",
};

const MAX_MESSAGE_LENGTH = 150;

// Build chạy lâu nên thông báo được giữ tới khi người dùng tự đóng, dùng chung id
// để lần build sau thay thông báo của lần trước
const TOAST_ID = "build-status";
const TOAST_OPTIONS = { id: TOAST_ID, duration: Infinity };

export const dismissBuildStatus = () => {
  toast.dismiss(TOAST_ID);
};

// Chỉ báo khi có bước lỗi, khi cần nhập env và khi upload xong, các bước còn lại
// xem trong log
const notifyBuildStatus = ({ status, message }: BundleEvent) => {
  if (isFailStatus(status)) {
    const firstLine = message.trim().split("\n")[0];
    toast.error(FAIL_TITLES[status] ?? "Đã có lỗi", {
      ...TOAST_OPTIONS,
      description: firstLine.slice(0, MAX_MESSAGE_LENGTH),
    });
    return;
  }

  if (status === Status.INSTALL_SUCCESS) {
    toast.success("Đã cài package xong", {
      ...TOAST_OPTIONS,
      description: "Vào màn Build bundle để nhập env và build tiếp",
    });
    return;
  }

  if (status === Status.BUNDLE_UPLOAD_SUCCESS) {
    toast.success("Build và upload bundle thành công", {
      ...TOAST_OPTIONS,
      description: undefined,
    });
    return;
  }

  // Đã sang bước khác nên thông báo cũ không còn đúng
  dismissBuildStatus();
};

export default notifyBuildStatus;
