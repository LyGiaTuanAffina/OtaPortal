import AppInput from "@/app/_components/app-input";
import { ChangeEvent } from "react";
import { Controller } from "react-hook-form";

const BundleVersionInput = () => {
  return (
    <Controller
      name="bundleVersion"
      render={({ field }) => {
        return <AppInput label={"Bundle version"} onChange={field.onChange} />;
      }}
    />
  );
};

export default BundleVersionInput;
