import { BaseHandler, Method, RestResponse } from "../base-handler";

export type LoginRequest = {
  username: string;
  password: string;
};

export type LoginResponse = {
  token: string;
};

export class LoginHandler extends BaseHandler<LoginResponse> {
  async callApi(request: LoginRequest) {
    const restResponse = await super.handleCallApi(
      Method.POST,
      request,
      "auth/admin/login",
    );
    return restResponse;
  }
}
