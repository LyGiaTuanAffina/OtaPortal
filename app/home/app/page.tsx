import ApiClient from "@/utils/api/api-client";
import { Box } from "@mui/material";
import { cookies } from "next/headers";
import ClientComponent from "./client-component";
import style from "./style";

type AppPageType = {
  searchParams: Promise<{ [key: string]: string | undefined }>;
};

const AppPage = async ({ searchParams }: AppPageType) => {
  const { from, quanity, name } = await searchParams;
  const token = (await cookies()).get("token")?.value;

  const restResponse = await ApiClient.getApps({ from, quanity, name }, token);
  const getAppResponse = restResponse.data;

  if (!getAppResponse) {
    return <Box>Không tải được danh sách ứng dụng</Box>;
  }

  const _from = Number(from ? from : 0);
  const _quanity = Number(quanity ? quanity : 10);

  return (
    <Box sx={style.page}>
      <ClientComponent
        getAppResponse={getAppResponse}
        from={_from}
        quanity={_quanity}
      />
    </Box>
  );
};

export default AppPage;
