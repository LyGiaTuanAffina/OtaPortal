import { BaseHandler, Method } from "../base-handler";

export type AddNativeVersionRequest = {
  appId: string;
  version: string;
  password: string;
  description?: string;
};

export type AddNativeVersionResponse = {
  id: string;
  version: string;
  appId: string;
  createdAt: string;
  description: string | null;
};

export class AddNativeVersionHandler extends BaseHandler<AddNativeVersionResponse> {
  async callApi(request: AddNativeVersionRequest, token?: string) {
    const restResponse = await super.handleCallApiWithAuth(
      Method.POST,
      request,
      "/bundle/native-version",
      token,
      undefined,
    );
    return restResponse;
  }
}
