import { BaseHandler, Method } from "../base-handler";

export type CreateTargetBundleRequest = {
  nativeVersionId: string;
  bundleId: string;
};

export class CreateTargetBundleHandler extends BaseHandler<unknown> {
  async callApi(request: CreateTargetBundleRequest, token?: string) {
    const restResponse = await super.handleCallApiWithAuth(
      Method.POST,
      request,
      "/bundle/target-bundle",
      token,
      undefined,
    );
    return restResponse;
  }
}
