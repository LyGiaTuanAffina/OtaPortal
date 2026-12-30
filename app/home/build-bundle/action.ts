"use server";

import ApiClient from "@/utils/api/api-client";
import { CloneInstallPacakageRequest } from "@/utils/api/handlers/clone-install-package-handler";
import { GetAppsRequest } from "@/utils/api/handlers/get-apps-handler";
import { GetBranchsRequest } from "@/utils/api/handlers/get-branchs-handler";
import { GetNativeVerionRequest } from "@/utils/api/handlers/get-native-versions-handler";
import { cookies } from "next/headers";

export const getApps = async (request: GetAppsRequest) => {
  const token = (await cookies()).get("token")?.value;
  const restResponse = await ApiClient.getApps(request, token);
  return restResponse;
};

export const getNativeVersions = async (request: GetNativeVerionRequest) => {
  const token = (await cookies()).get("token")?.value;
  const restResponse = await ApiClient.getNativeVerions(request, token);
  return restResponse;
};

export const getBrachs = async (request: GetBranchsRequest) => {
  const token = (await cookies()).get("token")?.value;
  const restResponse = await ApiClient.getBranchs(request, token);
  return restResponse;
};

export const buildBundle = async (env: Record<string, string>) => {
  const token = (await cookies()).get("token")?.value;
  const encodedEnv = Buffer.from(JSON.stringify(env), "utf-8").toString(
    "base64",
  );
  const restResponse = await ApiClient.buildBundle({ env: encodedEnv }, token);
  return restResponse;
};

export const rollbackBuildStatus = async (isReset: boolean) => {
  const token = (await cookies()).get("token")?.value;
  const restResponse = await ApiClient.rollbackBuildStatus({ isReset }, token);
  return restResponse;
};

export const clonetInstallPackage = async (
  request: CloneInstallPacakageRequest,
) => {
  const token = (await cookies()).get("token")?.value;
  const restResponse = await ApiClient.cloneInstallPackage(request, token);
  return restResponse;
};
