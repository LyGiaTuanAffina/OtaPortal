import { BaseHandler, Method } from "../base-handler";

export type BuildBundleRequest = {
  // JSON của các biến môi trường, mã hóa base64
  env: string;
};

export class BuildBundleHandler extends BaseHandler<undefined> {
  async callApi(request: BuildBundleRequest, token?: string) {
    const restResponse = await super.handleCallApiWithAuth(
      Method.POST,
      request,
      "/bundle/build",
      token,
      undefined,
    );
    return restResponse;
  }
}
