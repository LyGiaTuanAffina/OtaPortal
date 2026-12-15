import AppButton from "@/app/_components/app-button";
import { CloneInstallPacakageRequest } from "@/utils/api/handlers/clone-install-package-handler";
import { useFormContext } from "react-hook-form";
import { FormValues } from "../../../../client-component";
import { clonetInstallPackage } from "../../../../action";
import { useState } from "react";

const BuildButton = () => {
  const { handleSubmit } = useFormContext<FormValues>();
  const [disableButton, setDiaableButton] = useState(false);
  const submit = async ({
    nativeVersion,
    branch,
    bundleVersion,
    platform,
  }: FormValues) => {
    setDiaableButton(true);
    const cloneInstallPacakageRequest: CloneInstallPacakageRequest = {
      nativeVersionId: `${nativeVersion.id}`,
      branch: branch.name,
      bundleVersion: bundleVersion,
      platform: platform.value,
    };

    const restResponse = await clonetInstallPackage(
      cloneInstallPacakageRequest,
    );
  };

  return (
    <AppButton
      disabled={disableButton}
      label={"Build bundle"}
      onClick={handleSubmit(submit)}
    />
  );
};

export default BuildButton;
