import { BaseHandler, Method } from "../base-handler";

export type GetUsersRequest = BaseGetRequest & {
  deviceId?: string;
};

export type User = {
  id: string;
  deviceId: string;
  userPhone: string | null;
  nativeVersionId: string;
  nativeVersion: string | null;
  platform: string | null;
  currentBundleId: string | null;
  currentBundleVersion: string | null;
  targetBundleId: string | null;
  targetBundleVersion: string | null;
  createAt: string;
  updateAt: string;
};

export class GetUsersHandler extends BaseHandler<BaseGetResponse<User>> {
  async callApi(request: GetUsersRequest, token?: string) {
    const restResponse = await super.handleCallApiWithAuth(
      Method.GET,
      request,
      "/bundle/user",
      token,
      undefined,
    );
    return restResponse;
  }
}
