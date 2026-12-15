import { BaseHandler, Method } from "../base-handler";
import { App } from "./add-app-handler";

export type GetAppsRequest = BaseGetRequest & {
  name?: string;
};

export class GetAppsHandler extends BaseHandler<BaseGetResponse<App>> {
  async callApi(
    request: GetAppsRequest,
    token?: string,
    headers?: Record<string, string | undefined>,
  ) {
    const restResponse = await super.handleCallApiWithAuth(
      Method.GET,
      request,
      "/bundle/app",
      token,
      headers,
    );
    return restResponse;
  }
}
