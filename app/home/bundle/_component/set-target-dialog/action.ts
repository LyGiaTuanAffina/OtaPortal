"use server";

import ApiClient from "@/utils/api/api-client";
import { CreateTargetBundleRequest } from "@/utils/api/handlers/create-target-bundle-handler";
import { cookies } from "next/headers";

export async function createTargetBundleAction(
  request: CreateTargetBundleRequest,
) {
  const token = (await cookies()).get("token")?.value;
  return await ApiClient.createTargetBundle(request, token);
}
