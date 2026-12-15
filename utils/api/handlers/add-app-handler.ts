import { BaseHandler, Method } from "../base-handler";

export type App = {
  id: string;
  name: string;
  repoLink: string;
  description: string | null;
  createdAt: Date;
};

export class AddAppsHandler extends BaseHandler<App> {
  async callApi(
    request: App,
    token?: string,
    headers?: Record<string, string | undefined>,
  ) {
    const restResponse = await super.handleCallApiWithAuth(
      Method.POST,
      request,
      "/bundle/app",
      token,
      headers,
    );
    return restResponse;
  }
}
