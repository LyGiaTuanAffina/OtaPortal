import { BaseHandler, Method } from "../base-handler";

export type CreateRollbackRequest = {
  currentBundleId: string;
  targetBundleId: string;
};

export class CreateRollbackHandler extends BaseHandler<unknown> {
  async callApi(request: CreateRollbackRequest, token?: string) {
    const restResponse = await super.handleCallApiWithAuth(
      Method.POST,
      request,
      "/bundle/rollback",
      token,
      undefined,
    );
    return restResponse;
  }
}
