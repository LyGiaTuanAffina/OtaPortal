import ApiClient from "@/utils/api/api-client";
import { Box } from "@mui/material";
import { cookies } from "next/headers";
import ClientComponent, { BundleRow } from "./client-component";
import style from "./style";

type BundlePageType = {
  searchParams: Promise<{ [key: string]: string | undefined }>;
};

// Backend cho lấy tối đa 100 dòng mỗi lần
const MAX_OPTION_QUANITY = "100";

const BundlePage = async ({ searchParams }: BundlePageType) => {
  const { from, quanity, version, appId, nativeVersionId } =
    await searchParams;
  const token = (await cookies()).get("token")?.value;

  // Chưa chọn app thì chưa có danh sách native version để lọc
  const [restResponse, getAppsResponse, getNativeVersionsResponse] =
    await Promise.all([
      ApiClient.getBundles(
        {
          from,
          quanity,
          version,
          appId: appId || undefined,
          nativeVersionId: nativeVersionId || undefined,
        },
        token,
      ),
      ApiClient.getApps({ quanity: MAX_OPTION_QUANITY }, token),
      appId
        ? ApiClient.getNativeVerions(
            { appId, quanity: MAX_OPTION_QUANITY },
            token,
          )
        : undefined,
    ]);
  const getBundlesResponse = restResponse.data;

  if (!getBundlesResponse) {
    return <Box>Không tải được danh sách bundle</Box>;
  }

  const rows: BundleRow[] = getBundlesResponse.list.map((bundle) => ({
    id: bundle.id,
    version: bundle.version,
    platform: bundle.platform,
    appName: bundle.appName,
    nativeVersionId: bundle.nativeVersionId,
    nativeVersion: bundle.nativeVersion,
    branch: bundle.branch,
    commit: bundle.commit,
    isTarget: bundle.isTarget,
    rollbackBundleId: bundle.rollbackBundle?.id,
    rollbackLabel: bundle.rollbackBundle?.version ?? "Chưa có",
    createdAt: new Date(bundle.createdAt).toLocaleString("vi-VN", {
      timeZone: "Asia/Ho_Chi_Minh",
    }),
  }));

  const _from = Number(from ? from : 0);
  const _quanity = Number(quanity ? quanity : 10);

  return (
    <Box sx={style.page}>
      <ClientComponent
        rows={rows}
        apps={(getAppsResponse.data?.list ?? []).map(({ id, name }) => ({
          id,
          name,
        }))}
        nativeVersions={(getNativeVersionsResponse?.data?.list ?? []).map(
          ({ id, version }) => ({ id, name: version }),
        )}
        appId={appId ?? ""}
        nativeVersionId={nativeVersionId ?? ""}
        total={getBundlesResponse.quanity}
        from={_from}
        quanity={_quanity}
      />
    </Box>
  );
};

export default BundlePage;
