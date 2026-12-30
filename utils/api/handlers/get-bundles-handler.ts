import { BaseHandler, Method } from "../base-handler";

export type GetBundlesRequest = BaseGetRequest & {
  version?: string;
  nativeVersionId?: string;
  platform?: string;
};

export type BundleLink = {
  id: string;
  cloudId: string;
  index: string;
};

export type Bundle = {
  id: string;
  version: string;
  nativeVersionId: string;
  platform: string;
  branch: string;
  commit: string;
  createdAt: string;
  bundleLinks: BundleLink[];
  isTarget: boolean;
  rollbackBundle: { id: string; version: string } | null;
};

export class GetBundlesHandler extends BaseHandler<BaseGetResponse<Bundle>> {
  async callApi(request: GetBundlesRequest, token?: string) {
    const restResponse = await super.handleCallApiWithAuth(
      Method.GET,
      request,
      "/bundle/list",
      token,
      undefined,
    );
    return restResponse;
  }
}
