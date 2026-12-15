import { AddAppsHandler, App } from "./handlers/add-app-handler";
import CloneInstallPacakageHandler, {
  CloneInstallPacakageRequest,
} from "./handlers/clone-install-package-handler";

import { GetAppsRequest, GetAppsHandler } from "./handlers/get-apps-handler";
import {
  GetBranchsHandler,
  GetBranchsRequest,
} from "./handlers/get-branchs-handler";
import {
  GetNativeVerionRequest,
  GetNativeVersionsHanlder,
} from "./handlers/get-native-versions-handler";
import { LoginHandler, LoginRequest } from "./handlers/login-handler";

class ApiClient {
  private static readonly loginHandler = new LoginHandler();
  private static readonly getAppsHandler = new GetAppsHandler();
  private static readonly addAppHandler = new AddAppsHandler();
  private static readonly getNativeVersionsHandler =
    new GetNativeVersionsHanlder();
  private static readonly getBranchsHandler = new GetBranchsHandler();
  private static readonly cloneInstallPackageHandler =
    new CloneInstallPacakageHandler();

  public static login(request: LoginRequest) {
    return this.loginHandler.callApi(request);
  }

  public static getApps(request: GetAppsRequest, token?: string) {
    return this.getAppsHandler.callApi(request, token, undefined);
  }

  public static addApp(request: App, token?: string) {
    return this.addAppHandler.callApi(request, token, undefined);
  }

  public static getNativeVerions(
    request: GetNativeVerionRequest,
    token?: string,
  ) {
    return this.getNativeVersionsHandler.callApi(request, token);
  }

  public static getBranchs(request: GetBranchsRequest, token?: string) {
    return this.getBranchsHandler.callApi(request, token);
  }

  public static cloneInstallPackage(
    request: CloneInstallPacakageRequest,
    token?: string,
  ) {
    return this.cloneInstallPackageHandler.callApi(request, token);
  }
}
export default ApiClient;
