import { BaseHandler, Method } from "../base-handler";

export type GetNativeVerionRequest = BaseGetRequest & {
  version?: string;
  appId: string;
};

export type NativeVersion = {
  id: string;
  version: string;
  description: string;
  appId: string;
  createAt: string;
};

export class GetNativeVersionsHanlder extends BaseHandler<
  BaseGetResponse<NativeVersion>
> {
  async callApi(request: GetNativeVerionRequest, token?: string) {
    const restResponse = await super.handleCallApiWithAuth(
      Method.GET,
      request,
      "/bundle/native-version",
      token,
      undefined,
    );
    return restResponse;
  }
}
