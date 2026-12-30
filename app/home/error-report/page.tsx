import ApiClient from "@/utils/api/api-client";
import { Box } from "@mui/material";
import { cookies } from "next/headers";
import ClientComponent, { ErrorReportRow } from "./client-component";
import style from "./style";

type ErrorReportPageType = {
  searchParams: Promise<{ [key: string]: string | undefined }>;
};

const MAX_SHORT_MESSAGE_LENGTH = 100;

// Bảng chỉ hiện dòng đầu, xem đầy đủ trong popup
const getShortMessage = (message: string) => {
  const firstLine = message.trim().split("\n")[0];
  return firstLine.length > MAX_SHORT_MESSAGE_LENGTH
    ? `${firstLine.slice(0, MAX_SHORT_MESSAGE_LENGTH)}...`
    : firstLine;
};

const ErrorReportPage = async ({ searchParams }: ErrorReportPageType) => {
  const { from, quanity, version, deviceId } = await searchParams;
  const token = (await cookies()).get("token")?.value;

  const restResponse = await ApiClient.getErrorReports(
    { from, quanity, version, deviceId },
    token,
  );
  const getErrorReportsResponse = restResponse.data;

  if (!getErrorReportsResponse) {
    return <Box>Không tải được danh sách lỗi</Box>;
  }

  const rows: ErrorReportRow[] = getErrorReportsResponse.list.map(
    (errorReport) => ({
      id: errorReport.id,
      bundle: `${errorReport.bundleVersion ?? "?"} (id ${errorReport.bundleId})`,
      nativeVersion: errorReport.nativeVersionId
        ? `${errorReport.nativeVersion ?? "?"} (id ${errorReport.nativeVersionId})`
        : "",
      platform: errorReport.platform,
      deviceId: errorReport.deviceId,
      message: errorReport.message,
      shortMessage: getShortMessage(errorReport.message),
      createAt: new Date(errorReport.createAt).toLocaleString("vi-VN", {
        timeZone: "Asia/Ho_Chi_Minh",
      }),
    }),
  );

  const _from = Number(from ? from : 0);
  const _quanity = Number(quanity ? quanity : 10);

  return (
    <Box sx={style.page}>
      <ClientComponent
        rows={rows}
        total={getErrorReportsResponse.quanity}
        from={_from}
        quanity={_quanity}
      />
    </Box>
  );
};

export default ErrorReportPage;
