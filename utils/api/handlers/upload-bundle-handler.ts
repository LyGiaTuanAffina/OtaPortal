import { BaseHandler, Method } from "../base-handler";

export class UploadBundleHandler extends BaseHandler<undefined> {
  async callApi(_request: undefined, token?: string) {
    const restResponse = await super.handleCallApiWithAuth(
      Method.POST,
      undefined,
      "/bundle/upload",
      token,
      undefined,
    );
    return restResponse;
  }
}
