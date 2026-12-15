import AppDropdown from "@/app/_components/app-dropdown";
import { Platform } from "@/utils/api/handlers/clone-install-package-handler";
import { Controller } from "react-hook-form";

type PlatformItem = {
  value: Platform;
};

const platforms: PlatformItem[] = [{ value: "android" }, { value: "ios" }];

const PlatformPicker = () => {
  return (
    <Controller
      name="platform"
      render={({ field }) => {
        return (
          <AppDropdown
            title="Nền tảng"
            options={platforms}
            optionKey="value"
            label="value"
            value={field.value}
            onChangeValue={(app: PlatformItem) => {
              field.onChange(app);
            }}
          />
        );
      }}
    />
  );
};

export default PlatformPicker;
