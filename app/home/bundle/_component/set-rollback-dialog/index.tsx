"use client";
import AppButton from "@/app/_components/app-button";
import AppDialog from "@/app/_components/app-dialog";
import AppDropdown from "@/app/_components/app-dropdown";
import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { createRollbackAction, getBundlesAction } from "./action";
import style from "./style";

type SetRollbackDialogType = {
  bundle: {
    id: string;
    version: string;
    platform: string;
    nativeVersionId: string;
    rollbackBundleId?: string;
  };
  closeDialog: () => void;
  onSubmit: () => void;
};

type BundleOption = {
  id: string;
  label: string;
};

const EMPTY_OPTION: BundleOption = { id: "", label: "" };

// Backend cho lấy tối đa 100 dòng mỗi lần
const MAX_BUNDLE_QUANITY = "100";

const SetRollbackDialog = ({
  bundle,
  closeDialog,
  onSubmit,
}: SetRollbackDialogType) => {
  const { id, version, platform, nativeVersionId, rollbackBundleId } = bundle;
  const [options, setOptions] = useState<BundleOption[]>();
  const [selected, setSelected] = useState(EMPTY_OPTION);
  const [loadError, setLoadError] = useState(false);
  const [loading, setLoading] = useState(false);

  // Chỉ lấy bundle khác có cùng native version và nền tảng
  useEffect(() => {
    let ignore = false;
    getBundlesAction({
      nativeVersionId,
      platform,
      quanity: MAX_BUNDLE_QUANITY,
    }).then((restResponse) => {
      if (ignore) {
        return;
      }
      if (!restResponse.data) {
        toast.error(`Không tải được bundle: ${restResponse.message}`);
        setLoadError(true);
        return;
      }
      const bundleOptions = restResponse.data.list
        .filter((item) => item.id !== id)
        .map((item) => ({
          id: item.id,
          label: `${item.version} - ${item.platform} (id ${item.id})`,
        }));
      setOptions(bundleOptions);
      // Chọn sẵn bundle đang được cấu hình
      setSelected(
        bundleOptions.find((option) => option.id === rollbackBundleId) ??
          EMPTY_OPTION,
      );
    });
    return () => {
      ignore = true;
    };
  }, [id, nativeVersionId, platform, rollbackBundleId]);

  const submit = async () => {
    setLoading(true);
    try {
      const restResponse = await createRollbackAction({
        currentBundleId: id,
        targetBundleId: selected.id,
      });
      if (restResponse.status !== 200) {
        toast.error(`Đã có lỗi: ${restResponse.message}`);
        return;
      }
      toast.success("Đã cập nhật rollback");
      closeDialog();
      onSubmit();
    } finally {
      setLoading(false);
    }
  };

  const renderBundles = () => {
    if (loadError) {
      return <Box>Không tải được danh sách bundle</Box>;
    }
    if (options?.length === 0) {
      return (
        <Box>Chưa có bundle nào khác cùng native version và nền tảng</Box>
      );
    }
    return (
      <AppDropdown
        title="Rollback về bundle"
        options={options ?? []}
        optionKey="id"
        label="label"
        value={selected}
        onChangeValue={setSelected}
        disabled={!options || loading}
      />
    );
  };

  return (
    <AppDialog open setOpen={closeDialog} title="Cập nhật rollback">
      <Box sx={style.content}>
        <Box>
          Khi bundle <b>{version}</b> (id {id}) bị lỗi, máy sẽ chuyển về bundle
          được chọn bên dưới.
        </Box>
        {renderBundles()}
      </Box>
      <Box sx={style.footer}>
        <AppButton
          label="Hủy"
          type="secondary"
          disabled={loading}
          onClick={closeDialog}
        />
        <AppButton
          label="Lưu"
          loading={loading}
          disabled={
            loading || !selected.id || selected.id === rollbackBundleId
          }
          onClick={submit}
        />
      </Box>
    </AppDialog>
  );
};

export default SetRollbackDialog;
