import AppButton from "@/app/_components/app-button";
import { CloneInstallPacakageRequest } from "@/utils/api/handlers/clone-install-package-handler";
import { useFormContext } from "react-hook-form";
import { FormValues } from "../..";
import { clonetInstallPackage } from "../../../../action";
import { toast } from "sonner";

const BuildButton = () => {
  const { handleSubmit, formState } = useFormContext<FormValues>();
  const submit = async ({
    nativeVersion,
    branch,
    bundleVersion,
    platform,
  }: FormValues) => {
    const cloneInstallPacakageRequest: CloneInstallPacakageRequest = {
      nativeVersionId: `${nativeVersion.id}`,
      branch: branch.name,
      bundleVersion: bundleVersion,
      platform: platform.value,
    };

    const restResponse = await clonetInstallPackage(
      cloneInstallPacakageRequest,
    );
    if (restResponse.status !== 200) {
      toast.error(`Đã có lỗi: ${restResponse.message}`);
    }
  };

  // Các ô trong form không hiện lỗi riêng nên báo chung ở đây
  const onInvalid = () => {
    toast.error("Vui lòng nhập đủ thông tin để build");
  };

  return (
    <AppButton
      disabled={formState.isSubmitting}
      label={"Build bundle"}
      onClick={handleSubmit(submit, onInvalid)}
    />
  );
};

export default BuildButton;
