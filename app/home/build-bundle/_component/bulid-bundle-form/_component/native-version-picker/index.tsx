"use client";

import { App } from "@/utils/api/handlers/add-app-handler";
import {
  GetNativeVerionRequest,
  NativeVersion,
} from "@/utils/api/handlers/get-native-versions-handler";
import { useCallback, useEffect, useState } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";
import { getNativeVersions } from "../../../../action";
import AppDropdown from "@/app/_components/app-dropdown";
import { FormValues } from "../..";
import { toast } from "sonner";

const NativeVersionPicker = () => {
  const [nativeVersions, setNativeVersions] = useState<NativeVersion[]>([]);
  const { control, setValue } = useFormContext<FormValues>();

  const app = useWatch({ control, name: "app" });

  const handleChangeKeyword = useCallback(
    async (version?: string) => {
      if (!app.id) {
        return;
      }
      const getNativeVerionRequest: GetNativeVerionRequest = {
        appId: `${app.id}`,
        version: version,
      };
      const restResponse = await getNativeVersions(getNativeVerionRequest);
      if (restResponse.status === 200 && restResponse.data) {
        setNativeVersions(restResponse.data.list);
        return;
      }
      toast.error(`Không tải được native version: ${restResponse.message}`, {
        id: "load-native-versions",
      });
    },
    [setNativeVersions, app],
  );

  useEffect(() => {
    handleChangeKeyword();
  }, [handleChangeKeyword]);

  useEffect(() => {
    setValue("nativeVersion", { id: "", version: "" });
  }, [app]);

  return (
    <Controller
      name="nativeVersion"
      render={({ field }) => {
        return (
          <AppDropdown
            title="Native version"
            options={nativeVersions}
            optionKey="id"
            label="version"
            value={field.value}
            onChangeValue={(nativeVersion: NativeVersion) => {
              field.onChange(nativeVersion);
            }}
            handleChangeKeyword={handleChangeKeyword}
          />
        );
      }}
    />
  );
};

export default NativeVersionPicker;
