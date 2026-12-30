"use server";

import ApiClient from "@/utils/api/api-client";
import { AddNativeVersionRequest } from "@/utils/api/handlers/add-native-version-handler";
import { cookies } from "next/headers";

export async function addNativeVersionAction(request: AddNativeVersionRequest) {
  const token = (await cookies()).get("token")?.value;
  return await ApiClient.addNativeVersion(request, token);
}
