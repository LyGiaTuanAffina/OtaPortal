import { BaseHandler, Method } from "../base-handler";

export type Platform = "android" | "ios";

export type CloneInstallPacakageRequest = {
  nativeVersionId: string;
  branch: string;
  bundleVersion: string;
  platform: Platform;
};

class CloneInstallPacakageHandler extends BaseHandler<undefined> {
  async callApi(
    request: CloneInstallPacakageRequest,
    token?: string,
    headers?: Record<string, string | undefined>,
  ) {
    const restResponse = await super.handleCallApiWithAuth(
      Method.POST,
      request,
      "/bundle/clone-install-package",
      token,
      headers,
    );
    return restResponse;
  }
}

export default CloneInstallPacakageHandler;
