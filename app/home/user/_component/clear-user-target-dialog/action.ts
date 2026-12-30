"use server";

import ApiClient from "@/utils/api/api-client";
import { cookies } from "next/headers";

export async function clearUserTargetAction() {
  const token = (await cookies()).get("token")?.value;
  return await ApiClient.clearUserTarget(token);
}
