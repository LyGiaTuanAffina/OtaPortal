import ApiClient from "@/utils/api/api-client";
import { Box } from "@mui/material";
import { cookies } from "next/headers";
import ClientComponent, { BundleRow } from "./client-component";
import style from "./style";

type BundlePageType = {
  searchParams: Promise<{ [key: string]: string | undefined }>;
};

const BundlePage = async ({ searchParams }: BundlePageType) => {
  const { from, quanity, version } = await searchParams;
  const token = (await cookies()).get("token")?.value;

  const restResponse = await ApiClient.getBundles(
    { from, quanity, version },
    token,
  );
  const getBundlesResponse = restResponse.data;

  if (!getBundlesResponse) {
    return <Box>Không tải được danh sách bundle</Box>;
  }

  const rows: BundleRow[] = getBundlesResponse.list.map((bundle) => ({
    id: bundle.id,
    version: bundle.version,
    platform: bundle.platform,
    nativeVersionId: bundle.nativeVersionId,
    branch: bundle.branch,
    commit: bundle.commit,
    isTarget: bundle.isTarget,
    rollbackBundleId: bundle.rollbackBundle?.id,
    rollbackLabel: bundle.rollbackBundle
      ? `${bundle.rollbackBundle.version} (id ${bundle.rollbackBundle.id})`
      : "Chưa có",
    fileQuanity: bundle.bundleLinks.length,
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
        total={getBundlesResponse.quanity}
        from={_from}
        quanity={_quanity}
      />
    </Box>
  );
};

export default BundlePage;
