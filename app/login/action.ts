"use server";

import ApiClient from "@/utils/api/api-client";
import { LoginRequest } from "@/utils/api/handlers/login-handler";
import { cookies } from "next/headers";

// Bằng thời hạn token admin của backend (1 giờ)
const TOKEN_MAX_AGE = 60 * 60;

export async function loginAction(request: LoginRequest) {
  const restResponse = await ApiClient.login(request);
  const token = restResponse.data?.token;
  if (token) {
    (await cookies()).set("token", token, {
      maxAge: TOKEN_MAX_AGE,
      sameSite: "lax",
    });
  }
  return restResponse;
}
