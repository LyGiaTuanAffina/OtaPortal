"use client";
import AppButton from "@/app/_components/app-button";
import AppDropdown from "@/app/_components/app-dropdown";
import AppSearchBar from "@/app/_components/app-search-bar";
import AppTable from "@/app/_components/app-table";
import { App } from "@/utils/api/handlers/add-app-handler";
import { NativeVersion } from "@/utils/api/handlers/get-native-versions-handler";
import { Box } from "@mui/material";
import { useRouter } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import useUpdateQuery from "../_custom-hook/use-update-query";
import AddNativeVersionDialog from "./_component/add-native-version-dialog";
import style from "./style";

type AppOption = Pick<App, "id" | "name">;

type ClientComponentType = {
  apps: AppOption[];
  appId: string;
  getNativeVersionsResponse?: BaseGetResponse<NativeVersion>;
  from: number;
  quanity: number;
};

const fields: { label: string; key: keyof NativeVersion }[] = [
  { label: "Id", key: "id" },
  { label: "Version", key: "version" },
  { label: "Ngày tạo", key: "createAt" },
  { label: "Mô tả", key: "description" },
];

const ClientComponent = ({
  apps,
  appId,
  getNativeVersionsResponse,
  from,
  quanity,
}: ClientComponentType) => {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const updateQuery = useUpdateQuery();

  const openDialog = useCallback(() => {
    setOpen(true);
  }, []);

  const onAdded = useCallback(() => {
    router.refresh();
  }, [router]);

  const currentApp = useMemo(() => {
    return apps.find((app) => app.id === appId) ?? { id: appId, name: appId };
  }, [apps, appId]);

  const onAppChange = useCallback(
    (app: AppOption) => {
      updateQuery([
        { key: "appId", value: app.id },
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
        <Box sx={style.actions}>
          <AppButton label={"Thêm native version"} onClick={openDialog} />
          <Box sx={style.appPicker}>
            <AppDropdown
              options={apps}
              optionKey="id"
              label="name"
              value={currentApp}
              onChangeValue={onAppChange}
            />
          </Box>
        </Box>
        <AppSearchBar
          inputs={[{ key: "version", label: "Version" }]}
          handleCLick={onSearchClick}
        />
      </Box>
      {getNativeVersionsResponse ? (
        <AppTable
          key={appId}
          rows={getNativeVersionsResponse.list}
          fields={fields}
          from={from}
          quanity={quanity}
          total={getNativeVersionsResponse.quanity}
          quanityOptions={[10, 20, 30]}
          handleClick={handleClick}
          onQuanityChange={onQuanityChange}
        />
      ) : (
        <Box>Không tải được danh sách native version</Box>
      )}
      <AddNativeVersionDialog
        appId={appId}
        open={open}
        setOpen={setOpen}
        onSubmit={onAdded}
      />
    </>
  );
};

export default ClientComponent;
