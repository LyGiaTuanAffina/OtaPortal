import { BaseHandler, Method } from "../base-handler";

export type ClearUserTargetResponse = {
  // Số máy đã xóa target riêng
  quantity: number;
};

export class ClearUserTargetHandler extends BaseHandler<ClearUserTargetResponse> {
  async callApi(_request: undefined, token?: string) {
    const restResponse = await super.handleCallApiWithAuth(
      Method.POST,
      undefined,
      "/bundle/user-target/clear",
      token,
      undefined,
    );
    return restResponse;
  }
}
