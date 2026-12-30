"use client";
import AppButton from "@/app/_components/app-button";
import AppSearchBar from "@/app/_components/app-search-bar";
import AppTable from "@/app/_components/app-table";
import { Box } from "@mui/material";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import useUpdateQuery from "../_custom-hook/use-update-query";
import ClearUserTargetDialog from "./_component/clear-user-target-dialog";
import SetUserTargetDialog from "./_component/set-user-target-dialog";
import style from "./style";

export type UserRow = {
  id: string;
  deviceId: string;
  userPhone: string | null;
  nativeVersionId: string;
  nativeVersion: string;
  platform: string | null;
  currentBundle: string;
  targetBundle: string;
  createAt: string;
  updateAt: string;
};

type ClientComponentType = {
  rows: UserRow[];
  total: number;
  from: number;
  quanity: number;
};

const fields: { label: string; key: keyof UserRow }[] = [
  { label: "Id", key: "id" },
  { label: "Device id", key: "deviceId" },
  { label: "Số điện thoại", key: "userPhone" },
  { label: "Native version", key: "nativeVersion" },
  { label: "Nền tảng", key: "platform" },
  { label: "Bundle hiện tại", key: "currentBundle" },
  { label: "Target riêng", key: "targetBundle" },
  { label: "Ngày tạo", key: "createAt" },
  { label: "Cập nhật", key: "updateAt" },
];

const ClientComponent = ({
  rows,
  total,
  from,
  quanity,
}: ClientComponentType) => {
  const [selectedUser, setSelectedUser] = useState<UserRow>();
  const [isClearOpen, setIsClearOpen] = useState(false);
  const router = useRouter();
  const updateQuery = useUpdateQuery();

  const onSearchClick = useCallback(
    (data: Record<string, string>) => {
      updateQuery([
        { key: "deviceId", value: data.deviceId },
        { key: "from", value: "0" },
      ]);
    },
    [updateQuery],
  );

  const handleClick = useCallback(
    (newFrom: number) => {
      updateQuery([{ key: "from", value: `${newFrom}` }]);
    },
    [updateQuery],
  );

  const onQuanityChange = useCallback(
    (newQuanity: number) => {
      updateQuery([
        { key: "quanity", value: `${newQuanity}` },
        { key: "from", value: "0" },
      ]);
    },
    [updateQuery],
  );

  return (
    <>
      <Box sx={style.searchBarContainer}>
        <AppSearchBar
          inputs={[{ key: "deviceId", label: "Device id" }]}
          handleCLick={onSearchClick}
        />
        <AppButton
          label="Xóa tất cả target riêng"
          type="secondary"
          onClick={() => setIsClearOpen(true)}
        />
      </Box>
      <AppTable
        rows={rows}
        fields={fields}
        from={from}
        quanity={quanity}
        total={total}
        quanityOptions={[10, 20, 30]}
        handleClick={handleClick}
        onQuanityChange={onQuanityChange}
        actions={[
          {
            label: "Thao tác",
            render: (row) => (
              <AppButton
                label="Target"
                type="secondary"
                onClick={() => setSelectedUser(row)}
              />
            ),
          },
        ]}
      />
      {isClearOpen && (
        <ClearUserTargetDialog
          closeDialog={() => setIsClearOpen(false)}
          onSubmit={() => router.refresh()}
        />
      )}
      {selectedUser && (
        <SetUserTargetDialog
          user={selectedUser}
          closeDialog={() => setSelectedUser(undefined)}
          onSubmit={() => router.refresh()}
        />
      )}
    </>
  );
};

export default ClientComponent;
