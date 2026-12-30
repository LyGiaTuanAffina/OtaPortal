"use server";

import ApiClient from "@/utils/api/api-client";
import { GetBundlesRequest } from "@/utils/api/handlers/get-bundles-handler";
import { SetUserTargetRequest } from "@/utils/api/handlers/set-user-target-handler";
import { cookies } from "next/headers";

export async function getBundlesAction(request: GetBundlesRequest) {
  const token = (await cookies()).get("token")?.value;
  return await ApiClient.getBundles(request, token);
}

export async function setUserTargetAction(request: SetUserTargetRequest) {
  const token = (await cookies()).get("token")?.value;
  return await ApiClient.setUserTarget(request, token);
}
