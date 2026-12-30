import { BaseHandler, Method } from "../base-handler";

export type RollbackBuildStatusRequest = {
  // true: xóa log và về từ đầu, false: lùi về bước trước để thử lại
  isReset: boolean;
};

export class RollbackBuildStatusHandler extends BaseHandler<undefined> {
  async callApi({ isReset }: RollbackBuildStatusRequest, token?: string) {
    const restResponse = await super.handleCallApiWithAuth(
      Method.POST,
      undefined,
      `/bundle/status/rollback?isReset=${isReset}`,
      token,
      undefined,
    );
    return restResponse;
  }
}
