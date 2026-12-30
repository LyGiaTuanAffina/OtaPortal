"use server";

import ApiClient from "@/utils/api/api-client";
import { CreateRollbackRequest } from "@/utils/api/handlers/create-rollback-handler";
import { GetBundlesRequest } from "@/utils/api/handlers/get-bundles-handler";
import { cookies } from "next/headers";

export async function getBundlesAction(request: GetBundlesRequest) {
  const token = (await cookies()).get("token")?.value;
  return await ApiClient.getBundles(request, token);
}

export async function createRollbackAction(request: CreateRollbackRequest) {
  const token = (await cookies()).get("token")?.value;
  return await ApiClient.createRollback(request, token);
}
