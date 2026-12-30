"use client";
import AppButton from "@/app/_components/app-button";
import AppSearchBar from "@/app/_components/app-search-bar";
import AppTable from "@/app/_components/app-table";
import { Box } from "@mui/material";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import useUpdateQuery from "../_custom-hook/use-update-query";
import SetRollbackDialog from "./_component/set-rollback-dialog";
import SetTargetDialog from "./_component/set-target-dialog";
import style from "./style";

export type BundleRow = {
  id: string;
  version: string;
  platform: string;
  nativeVersionId: string;
  branch: string;
  commit: string;
  isTarget: boolean;
  rollbackBundleId?: string;
  rollbackLabel: string;
  fileQuanity: number;
  createdAt: string;
};

type ClientComponentType = {
  rows: BundleRow[];
  total: number;
  from: number;
  quanity: number;
};

const fields: { label: string; key: keyof BundleRow }[] = [
  { label: "Id", key: "id" },
  { label: "Version", key: "version" },
  { label: "Nền tảng", key: "platform" },
  { label: "Native version id", key: "nativeVersionId" },
  { label: "Nhánh", key: "branch" },
  { label: "Commit", key: "commit" },
  { label: "Số file", key: "fileQuanity" },
  { label: "Rollback về", key: "rollbackLabel" },
  { label: "Ngày tạo", key: "createdAt" },
];

const ClientComponent = ({
  rows,
  total,
  from,
  quanity,
}: ClientComponentType) => {
  const [selectedBundle, setSelectedBundle] = useState<BundleRow>();
  const [rollbackBundle, setRollbackBundle] = useState<BundleRow>();
  const router = useRouter();
  const updateQuery = useUpdateQuery();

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
        <AppSearchBar
          inputs={[{ key: "version", label: "Version" }]}
          handleCLick={onSearchClick}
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
        renderAction={(row) => (
          <Box sx={style.actions}>
            {row.isTarget ? (
              <Box sx={style.targetLabel}>Đang là target</Box>
            ) : (
              <AppButton
                label="Đặt làm target"
                type="secondary"
                onClick={() => setSelectedBundle(row)}
              />
            )}
            <AppButton
              label="Cập nhật rollback"
              type="secondary"
              onClick={() => setRollbackBundle(row)}
            />
          </Box>
        )}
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
