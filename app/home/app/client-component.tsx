"use client";
import AppButton from "@/app/_components/app-button";
import AppTable from "@/app/_components/app-table";
import { App } from "@/utils/api/handlers/add-app-handler";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useRef, useState } from "react";
import AddAppDialog from "./_component/add-app-dialog";
import { Box } from "@mui/system";
import style from "./style";
import AppSearchBar from "@/app/_components/app-search-bar";
import useUpdateQuery from "../_custom-hook/use-update-query";

type ClientComponentType = {
  getAppResponse?: BaseGetResponse<App>;
  from: number;
  quanity: number;
};

const ClientComponent = ({
  getAppResponse,
  from,
  quanity,
}: ClientComponentType) => {
  if (!getAppResponse) {
    return <></>;
  }

  const [open, setOpen] = useState(false);
  const router = useRouter();

  const updateQuery = useUpdateQuery();

  const apps = useMemo(() => {
    return getAppResponse.list;
  }, [getAppResponse.list]);

  const openDialog = useCallback(() => {
    setOpen(true);
  }, [setOpen]);

  const addApp = useCallback(() => {
    router.refresh();
  }, [router]);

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
        { key: "from", value: `0` },
      ]);
    },
    [updateQuery],
  );

  const onSearchClick = useCallback(
    (data: Record<string, string>) => {
      updateQuery([{ key: "name", value: data.name }]);
    },
    [updateQuery],
  );

  const fields: { label: string; key: keyof (typeof apps)[0] }[] = [
    { label: "Id", key: "id" },
    { label: "Tên", key: "name" },
    { label: "Link source", key: "repoLink" },
    { label: "Ngày tạo", key: "createdAt" },
    { label: "Mô tả", key: "description" },
  ];

  return (
    <>
      <Box sx={style.searchBarContainer}>
        <AppButton label={"Thêm ứng dụng"} onClick={openDialog} />
        <AppSearchBar
          inputs={[{ key: "name", label: "Tên" }]}
          handleCLick={onSearchClick}
        />
      </Box>
      <AppTable
        rows={apps}
        fields={fields}
        from={from}
        quanity={quanity}
        total={getAppResponse.quanity}
        quanityOptions={[10, 20, 30]}
        handleClick={handleClick}
        onQuanityChange={onQuanityChange}
      />
      <AddAppDialog open={open} setOpen={setOpen} onSubmit={addApp} />
    </>
  );
};

export default ClientComponent;
