"use client";
import AppDropdown from "@/app/_components/app-dropdown";
import ApiClient from "@/utils/api/api-client";
import { App } from "@/utils/api/handlers/add-app-handler";
import { GetAppsRequest } from "@/utils/api/handlers/get-apps-handler";
import { useCallback, useEffect, useState } from "react";
import { Controller, useWatch } from "react-hook-form";
import { getApps } from "../../../../action";
import { toast } from "sonner";

const AppPicker = () => {
  const [apps, setApps] = useState<App[]>([]);

  const handleChangeKeyword = useCallback(
    async (name?: string) => {
      const getAppsRequest: GetAppsRequest = { name: name };
      const restResponse = await getApps(getAppsRequest);
      if (restResponse.status === 200 && restResponse.data) {
        setApps(restResponse.data.list);
        return;
      }
      toast.error(`Không tải được ứng dụng: ${restResponse.message}`, {
        id: "load-apps",
      });
    },
    [setApps],
  );

  useEffect(() => {
    handleChangeKeyword();
  }, [handleChangeKeyword]);

  return (
    <Controller
      name="app"
      render={({ field }) => {
        return (
          <AppDropdown
            title="App"
            options={apps}
            optionKey="id"
            label="name"
            value={field.value}
            onChangeValue={(app: App) => {
              field.onChange(app);
            }}
            handleChangeKeyword={handleChangeKeyword}
          />
        );
      }}
    />
  );
};

export default AppPicker;
