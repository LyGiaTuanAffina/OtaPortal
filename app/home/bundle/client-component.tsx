"use client";
import AppButton from "@/app/_components/app-button";
import AppDropdown from "@/app/_components/app-dropdown";
import AppSearchBar from "@/app/_components/app-search-bar";
import AppTable from "@/app/_components/app-table";
import { Box } from "@mui/material";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import useUpdateQuery from "../_custom-hook/use-update-query";
import SetRollbackDialog from "./_component/set-rollback-dialog";
import SetTargetDialog from "./_component/set-target-dialog";
import style, { ACTION_WIDTH } from "./style";

export type BundleRow = {
  id: string;
  version: string;
  platform: string;
  appName: string | null;
  nativeVersionId: string;
  nativeVersion: string | null;
  branch: string;
  commit: string;
  isTarget: boolean;
  rollbackBundleId?: string;
  rollbackLabel: string;
  createdAt: string;
};

type FilterOption = {
  id: string;
  name: string;
};

type ClientComponentType = {
  rows: BundleRow[];
  apps: FilterOption[];
  // Các native version của app đang chọn
  nativeVersions: FilterOption[];
  // Rỗng nghĩa là không lọc
  appId: string;
  nativeVersionId: string;
  total: number;
  from: number;
  quanity: number;
};

const ALL_APPS: FilterOption = { id: "", name: "Tất cả ứng dụng" };
const ALL_NATIVE_VERSIONS: FilterOption = {
  id: "",
  name: "Tất cả native version",
};

const findOption = (options: FilterOption[], id: string) => {
  return options.find((option) => option.id === id) ?? { id, name: id };
};

const fields: { label: string; key: keyof BundleRow }[] = [
  { label: "Id", key: "id" },
  { label: "Version", key: "version" },
  { label: "Nền tảng", key: "platform" },
  { label: "Ứng dụng", key: "appName" },
  { label: "Native version", key: "nativeVersion" },
  { label: "Nhánh", key: "branch" },
  { label: "Commit", key: "commit" },
  { label: "Rollback về", key: "rollbackLabel" },
  { label: "Ngày tạo", key: "createdAt" },
];

const ClientComponent = ({
  rows,
  apps,
  nativeVersions,
  appId,
  nativeVersionId,
  total,
  from,
  quanity,
}: ClientComponentType) => {
  const [selectedBundle, setSelectedBundle] = useState<BundleRow>();
  const [rollbackBundle, setRollbackBundle] = useState<BundleRow>();
  const router = useRouter();
  const updateQuery = useUpdateQuery();
  const appOptions = [ALL_APPS, ...apps];
  const nativeVersionOptions = [ALL_NATIVE_VERSIONS, ...nativeVersions];

  // Native version thuộc về app nên đổi app thì bỏ native version đang chọn
  const onAppChange = useCallback(
    (app: FilterOption) => {
      updateQuery([
        { key: "appId", value: app.id },
        { key: "nativeVersionId", value: "" },
        { key: "from", value: "0" },
      ]);
    },
    [updateQuery],
  );

  const onNativeVersionChange = useCallback(
    (nativeVersion: FilterOption) => {
      updateQuery([
        { key: "nativeVersionId", value: nativeVersion.id },
        { key: "from", value: "0" },
      ]);
    },
    [updateQuery],
  );

  const onSearchClick = useCallback(
    (data: Record<string, string>) => {
      updateQuery([
        { key: "version", value: data.version },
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
        <Box sx={style.filters}>
          <Box sx={style.filter}>
            <AppDropdown
              options={appOptions}
              optionKey="id"
              label="name"
              value={findOption(appOptions, appId)}
              onChangeValue={onAppChange}
            />
          </Box>
          <Box sx={style.filter}>
            <AppDropdown
              options={nativeVersionOptions}
              optionKey="id"
              label="name"
              value={findOption(nativeVersionOptions, nativeVersionId)}
              onChangeValue={onNativeVersionChange}
              disabled={!appId}
            />
          </Box>
        </Box>
        <AppSearchBar
          inputs={[{ key: "version", label: "Version" }]}
          handleCLick={onSearchClick}
        />
      </Box>
      <AppTable
        key={`${appId}-${nativeVersionId}`}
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
            label: "Target",
            render: (row) =>
              row.isTarget ? (
                <Box sx={style.targetLabel}>Đang dùng</Box>
              ) : (
                <AppButton
                  label="Target"
                  width={ACTION_WIDTH}
                  type="secondary"
                  onClick={() => setSelectedBundle(row)}
                />
              ),
          },
          {
            label: "Rollback",
            render: (row) => (
              <AppButton
                label="Rollback"
                width={ACTION_WIDTH}
                type="secondary"
                onClick={() => setRollbackBundle(row)}
              />
            ),
          },
        ]}
      />
      {selectedBundle && (
        <SetTargetDialog
          bundle={selectedBundle}
          closeDialog={() => setSelectedBundle(undefined)}
          onSubmit={() => router.refresh()}
        />
      )}
      {rollbackBundle && (
        <SetRollbackDialog
          bundle={rollbackBundle}
          closeDialog={() => setRollbackBundle(undefined)}
          onSubmit={() => router.refresh()}
        />
      )}
    </>
  );
};

export default ClientComponent;
