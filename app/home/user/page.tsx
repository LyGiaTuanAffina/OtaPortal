import ApiClient from "@/utils/api/api-client";
import { Box } from "@mui/material";
import { cookies } from "next/headers";
import ClientComponent, { UserRow } from "./client-component";
import style from "./style";

type UserPageType = {
  searchParams: Promise<{ [key: string]: string | undefined }>;
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
  });
};

const formatVersion = (id: string | null, version: string | null) => {
  return id ? `${version ?? "?"} (id ${id})` : "";
};

const UserPage = async ({ searchParams }: UserPageType) => {
  const { from, quanity, deviceId } = await searchParams;
  const token = (await cookies()).get("token")?.value;

  const restResponse = await ApiClient.getUsers(
    { from, quanity, deviceId },
    token,
  );
  const getUsersResponse = restResponse.data;

  if (!getUsersResponse) {
    return <Box>Không tải được danh sách user</Box>;
  }

  const rows: UserRow[] = getUsersResponse.list.map((user) => ({
    id: user.id,
    deviceId: user.deviceId,
    userPhone: user.userPhone,
    nativeVersionId: user.nativeVersionId,
    platform: user.platform,
    nativeVersion: formatVersion(user.nativeVersionId, user.nativeVersion),
    currentBundle: formatVersion(
      user.currentBundleId,
      user.currentBundleVersion,
    ),
    targetBundle: formatVersion(user.targetBundleId, user.targetBundleVersion),
    createAt: formatDate(user.createAt),
    updateAt: formatDate(user.updateAt),
  }));

  const _from = Number(from ? from : 0);
  const _quanity = Number(quanity ? quanity : 10);

  return (
    <Box sx={style.page}>
      <ClientComponent
        rows={rows}
        total={getUsersResponse.quanity}
        from={_from}
        quanity={_quanity}
      />
    </Box>
  );
};

export default UserPage;
