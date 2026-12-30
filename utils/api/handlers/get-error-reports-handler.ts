import { BaseHandler, Method } from "../base-handler";

export type GetErrorReportsRequest = BaseGetRequest & {
  version?: string;
  deviceId?: string;
};

export type ErrorReport = {
  id: string;
  deviceId: string;
  bundleId: string;
  bundleVersion: string | null;
  platform: string | null;
  nativeVersionId: string | null;
  nativeVersion: string | null;
  message: string;
  createAt: string;
};

export class GetErrorReportsHandler extends BaseHandler<
  BaseGetResponse<ErrorReport>
> {
  async callApi(request: GetErrorReportsRequest, token?: string) {
    const restResponse = await super.handleCallApiWithAuth(
      Method.GET,
      request,
      "/bundle/error-report",
      token,
      undefined,
    );
    return restResponse;
  }
}
