import { Status } from "@/utils/api/dto/app-event";

// Giải thích từng bước build, hiện dưới tên bước trong log
const STATUS_DESCRIPTION: Record<Status, string> = {
  [Status.AVAILABLE]: "Hệ thống sẵn sàng, có thể bắt đầu build",
  [Status.VALIDATING_DATA]: "Kiểm tra ứng dụng và native version đã chọn",
  [Status.CLEARING]: "Xóa source của lần build trước",
  [Status.CLONING]: "Tải source từ nhánh đã chọn về server",
  [Status.INSTALLING]: "Cài các package của source (npm install)",
  [Status.INSTALL_SUCCESS]: "Đã cài package xong, nhập env để build tiếp",

  [Status.START_BUNDLE]: "Đã nhận env, bắt đầu build",
  [Status.DECODING_ENV]: "Đọc các biến env đã nhập",
  [Status.BUNDLING]: "Build source thành bundle Hermes",
  [Status.BUNDLE_SUCCESS]: "Đã build xong bundle, chưa upload",
  [Status.BUNDLE_UPLOADING]: "Upload bundle lên Cloudinary",
  [Status.BUNDLE_UPLOAD_SUCCESS]:
    "Đã upload và lưu bundle, có thể đặt làm target",

  [Status.VALIDATE_DATA_FAIL]:
    "Không tìm thấy ứng dụng hoặc native version, xem log bên dưới",
  [Status.CLEAR_FAIL]: "Không xóa được source cũ, xem log bên dưới",
  [Status.CLONE_FAIL]:
    "Không tải được source, kiểm tra link repo, nhánh và quyền truy cập",
  [Status.INSTALL_FAIL]: "Không cài được package, xem log bên dưới",
  [Status.DECODE_ENV_FAIL]: "Không đọc được env, rollback để nhập lại",
  [Status.BUNDLE_FAIL]:
    "Build bundle bị lỗi, xem log bên dưới rồi rollback để nhập lại env",
  [Status.BUNDLE_UPLOAD_FAIL]:
    "Upload hoặc lưu bundle bị lỗi, bấm Đẩy lại để thử lại",
};

export default STATUS_DESCRIPTION;
