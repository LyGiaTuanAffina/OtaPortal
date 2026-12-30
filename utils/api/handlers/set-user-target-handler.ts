import { BaseHandler, Method } from "../base-handler";

export type SetUserTargetRequest = {
  deviceId: string;
  bundleId: string;
};

export type SetUserTargetResponse = {
  deviceId: string;
  targetBundleId: string;
  platform: string;
};

export class SetUserTargetHandler extends BaseHandler<SetUserTargetResponse> {
  async callApi(request: SetUserTargetRequest, token?: string) {
    const restResponse = await super.handleCallApiWithAuth(
      Method.POST,
      request,
      "/bundle/user-target",
      token,
      undefined,
    );
    return restResponse;
  }
}
