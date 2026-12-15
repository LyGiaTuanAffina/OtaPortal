import ApiClient from "@/utils/api/api-client";
import { cookies } from "next/headers";

const NativeVersionPage = async () => {
  const token = (await cookies()).get("token")?.value;
  const restResponse = await ApiClient.getNativeVerions(token);
  const nativeVersions = restResponse.data;
  if (!nativeVersions) {
    return <></>;
  }

  

  
};

export default NativeVersionPage;
