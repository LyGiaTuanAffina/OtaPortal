import { BaseHandler, Method } from "../base-handler";

export type GetBranchsRequest = {
  appId: string;
};

export type Branch = {
  name: string;
  commit: string;
};

export type GetBranchsResponse = {
  branchs: Branch[];
};

export class GetBranchsHandler extends BaseHandler<GetBranchsResponse> {
  async callApi(request: GetBranchsRequest, token?: string) {
    const restResponse = await super.handleCallApiWithAuth(
      Method.GET,
      request,
      "/bundle/app/branch",
      token,
      undefined,
    );
    return restResponse;
  }
}
