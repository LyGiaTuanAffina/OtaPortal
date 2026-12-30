"use client";
import AppButton from "@/app/_components/app-button";
import AppDialog from "@/app/_components/app-dialog";
import AppDropdown from "@/app/_components/app-dropdown";
import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getBundlesAction, setUserTargetAction } from "./action";
import style from "./style";

type SetUserTargetDialogType = {
  user: {
    deviceId: string;
    nativeVersionId: string;
    nativeVersion: string;
    platform: string | null;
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

const SetUserTargetDialog = ({
  user,
  closeDialog,
  onSubmit,
}: SetUserTargetDialogType) => {
  const { deviceId, nativeVersionId, nativeVersion, platform } = user;
  const [options, setOptions] = useState<BundleOption[]>();
  const [selected, setSelected] = useState(EMPTY_OPTION);
  const [loading, setLoading] = useState(false);

  // Chỉ lấy bundle máy dùng được: cùng native version và nền tảng
  useEffect(() => {
    let ignore = false;
    getBundlesAction({
      nativeVersionId,
      platform: platform ?? undefined,
      quanity: MAX_BUNDLE_QUANITY,
    }).then((restResponse) => {
      if (ignore) {
        return;
      }
      if (!restResponse.data) {
        toast.error(`Không tải được bundle: ${restResponse.message}`);
      }
      setOptions(
        (restResponse.data?.list ?? []).map((bundle) => ({
          id: bundle.id,
          label: `${bundle.version} - ${bundle.platform} (id ${bundle.id})`,
        })),
      );
    });
    return () => {
      ignore = true;
    };
  }, [nativeVersionId, platform]);

  const submit = async () => {
    setLoading(true);
    try {
      const restResponse = await setUserTargetAction({
        deviceId,
        bundleId: selected.id,
      });
      if (restResponse.status !== 200) {
        toast.error(`Đã có lỗi: ${restResponse.message}`);
        return;
      }
      toast.success("Đã đặt target riêng");
      closeDialog();
      onSubmit();
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppDialog open setOpen={closeDialog} title="Đặt target riêng">
      <Box sx={style.content}>
        <Box>
          <Box>
            Device id: <b>{deviceId}</b>
          </Box>
          <Box>
            Native version: <b>{nativeVersion}</b>
          </Box>
        </Box>
        {options?.length === 0 ? (
          <Box>Chưa có bundle nào cho native version này</Box>
        ) : (
          <AppDropdown
            title="Target bundle"
            options={options ?? []}
            optionKey="id"
            label="label"
            value={selected}
            onChangeValue={setSelected}
            disabled={!options || loading}
          />
        )}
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
          disabled={loading || !selected.id}
          onClick={submit}
        />
      </Box>
    </AppDialog>
  );
};

export default SetUserTargetDialog;
