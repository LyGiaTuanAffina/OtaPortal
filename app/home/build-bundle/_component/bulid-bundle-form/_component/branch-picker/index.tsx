import AppDropdown from "@/app/_components/app-dropdown";
import {
  Branch,
  GetBranchsRequest,
} from "@/utils/api/handlers/get-branchs-handler";
import { useCallback, useEffect, useState } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";
import { FormValues } from "../..";
import { getBrachs } from "@/app/home/build-bundle/action";
import { toast } from "sonner";

const BranchPicker = () => {
  const [branchs, setBranchs] = useState<Branch[]>([]);
  const { control, setValue } = useFormContext<FormValues>();

  const app = useWatch({ control, name: "app" });

  const handleChangeKeyword = useCallback(async () => {
    if (!app.id) {
      return;
    }
    const getBranchRequest: GetBranchsRequest = {
      appId: `${app.id}`,
    };
    const restResponse = await getBrachs(getBranchRequest);
    if (restResponse.status === 200 && restResponse.data) {
      setBranchs(restResponse.data.branchs);
      return;
    }
    toast.error(`Không tải được nhánh: ${restResponse.message}`, {
      id: "load-branchs",
    });
  }, [setBranchs, app]);

  useEffect(() => {
    handleChangeKeyword();
  }, [handleChangeKeyword]);

  useEffect(() => {
    setValue("branch", { name: "", commit: "" });
  }, [app]);

  return (
    <Controller
      name="branch"
      render={({ field, fieldState }) => {
        return (
          <AppDropdown
            title="Nhánh"
            options={branchs}
            optionKey="commit"
            label="name"
            value={field.value}
            onChangeValue={(branch: Branch) => {
              field.onChange(branch);
            }}
          />
        );
      }}
    />
  );
};

export default BranchPicker;
