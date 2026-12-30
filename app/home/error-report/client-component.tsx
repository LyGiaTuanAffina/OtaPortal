"use client";
import AppButton from "@/app/_components/app-button";
import AppSearchBar from "@/app/_components/app-search-bar";
import AppTable from "@/app/_components/app-table";
import { Box } from "@mui/material";
import { useCallback, useState } from "react";
import useUpdateQuery from "../_custom-hook/use-update-query";
import ErrorDetailDialog from "./_component/error-detail-dialog";
import style from "./style";

export type ErrorReportRow = {
  id: string;
  bundle: string;
  nativeVersion: string;
  platform: string | null;
  deviceId: string;
  message: string;
  shortMessage: string;
  createAt: string;
};

type ClientComponentType = {
  rows: ErrorReportRow[];
  total: number;
  from: number;
  quanity: number;
};

const fields: { label: string; key: keyof ErrorReportRow }[] = [
  { label: "Id", key: "id" },
  { label: "Bundle", key: "bundle" },
  { label: "Native version", key: "nativeVersion" },
  { label: "Nền tảng", key: "platform" },
  { label: "Device id", key: "deviceId" },
  { label: "Lỗi", key: "shortMessage" },
  { label: "Thời gian", key: "createAt" },
];

const ClientComponent = ({
  rows,
  total,
  from,
  quanity,
}: ClientComponentType) => {
  const [selectedReport, setSelectedReport] = useState<ErrorReportRow>();
  const updateQuery = useUpdateQuery();

  const onSearchClick = useCallback(
    (data: Record<string, string>) => {
      updateQuery([
        { key: "version", value: data.version },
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
          inputs={[
            { key: "version", label: "Version bundle" },
            { key: "deviceId", label: "Device id" },
          ]}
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
        actions={[
          {
            label: "Thao tác",
            render: (row) => (
              <AppButton
                label="Chi tiết"
                type="secondary"
                onClick={() => setSelectedReport(row)}
              />
            ),
          },
        ]}
      />
      {selectedReport && (
        <ErrorDetailDialog
          errorReport={selectedReport}
          closeDialog={() => setSelectedReport(undefined)}
        />
      )}
    </>
  );
};

export default ClientComponent;
