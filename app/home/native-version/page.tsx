import ApiClient from "@/utils/api/api-client";
import { Box } from "@mui/material";
import { cookies } from "next/headers";
import ClientComponent from "./client-component";
import style from "./style";

type NativeVersionPageType = {
  searchParams: Promise<{ [key: string]: string | undefined }>;
};

// Backend cho lấy tối đa 100 dòng mỗi lần
const MAX_APP_QUANITY = "100";

const NativeVersionPage = async ({ searchParams }: NativeVersionPageType) => {
  const { from, quanity, version, appId } = await searchParams;
  const token = (await cookies()).get("token")?.value;

  const getAppsResponse = await ApiClient.getApps(
    { quanity: MAX_APP_QUANITY },
    token,
  );
  const apps = getAppsResponse.data?.list;

  if (!apps) {
    return <Box>Không tải được danh sách ứng dụng</Box>;
  }

  // Chưa chọn app thì lấy app đầu tiên
  const currentAppId = appId || apps[0]?.id;

  if (!currentAppId) {
    return <Box>Chưa có ứng dụng nào</Box>;
  }

  const restResponse = await ApiClient.getNativeVerions(
    { appId: currentAppId, from, quanity, version },
    token,
  );

  const _from = Number(from ? from : 0);
  const _quanity = Number(quanity ? quanity : 10);

  return (
    <Box sx={style.page}>
      <ClientComponent
        apps={apps}
        appId={currentAppId}
        getNativeVersionsResponse={restResponse.data}
        from={_from}
        quanity={_quanity}
      />
    </Box>
  );
};

export default NativeVersionPage;
