"use server";

import ApiClient from "@/utils/api/api-client";
import { cookies } from "next/headers";

export async function loginAction(request: any) {
  const restResponse = await ApiClient.login(request);
  (await cookies()).set("token", `${restResponse.data?.token}`);
  return restResponse;
}
