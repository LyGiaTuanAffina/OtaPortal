import { AddAppsHandler, App } from "./handlers/add-app-handler";
import {
  AddNativeVersionHandler,
  AddNativeVersionRequest,
} from "./handlers/add-native-version-handler";
import {
  BuildBundleHandler,
  BuildBundleRequest,
} from "./handlers/build-bundle-handler";
import { ClearUserTargetHandler } from "./handlers/clear-user-target-handler";
import CloneInstallPacakageHandler, {
  CloneInstallPacakageRequest,
} from "./handlers/clone-install-package-handler";

import {
  CreateRollbackHandler,
  CreateRollbackRequest,
} from "./handlers/create-rollback-handler";
import {
  CreateTargetBundleHandler,
  CreateTargetBundleRequest,
} from "./handlers/create-target-bundle-handler";
import { GetAppsRequest, GetAppsHandler } from "./handlers/get-apps-handler";
import {
  GetBranchsHandler,
  GetBranchsRequest,
} from "./handlers/get-branchs-handler";
import { GetBundlesHandler, GetBundlesRequest } from "./handlers/get-bundles-handler";
import {
  GetErrorReportsHandler,
  GetErrorReportsRequest,
} from "./handlers/get-error-reports-handler";
import {
  GetNativeVerionRequest,
  GetNativeVersionsHanlder,
} from "./handlers/get-native-versions-handler";
import { GetUsersHandler, GetUsersRequest } from "./handlers/get-users-handler";
import { LoginHandler, LoginRequest } from "./handlers/login-handler";
import {
  RollbackBuildStatusHandler,
  RollbackBuildStatusRequest,
} from "./handlers/rollback-build-status-handler";
import {
  SetUserTargetHandler,
  SetUserTargetRequest,
} from "./handlers/set-user-target-handler";
import { UploadBundleHandler } from "./handlers/upload-bundle-handler";

class ApiClient {
  private static readonly loginHandler = new LoginHandler();
  private static readonly getAppsHandler = new GetAppsHandler();
  private static readonly addAppHandler = new AddAppsHandler();
  private static readonly getNativeVersionsHandler =
    new GetNativeVersionsHanlder();
  private static readonly addNativeVersionHandler =
    new AddNativeVersionHandler();
  private static readonly createTargetBundleHandler =
    new CreateTargetBundleHandler();
  private static readonly createRollbackHandler = new CreateRollbackHandler();
  private static readonly setUserTargetHandler = new SetUserTargetHandler();
  private static readonly clearUserTargetHandler = new ClearUserTargetHandler();
  private static readonly getUsersHandler = new GetUsersHandler();
  private static readonly getErrorReportsHandler = new GetErrorReportsHandler();
  private static readonly getBundlesHandler = new GetBundlesHandler();
  private static readonly getBranchsHandler = new GetBranchsHandler();
  private static readonly rollbackBuildStatusHandler =
    new RollbackBuildStatusHandler();
  private static readonly buildBundleHandler = new BuildBundleHandler();
  private static readonly uploadBundleHandler = new UploadBundleHandler();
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

  public static addNativeVersion(
    request: AddNativeVersionRequest,
    token?: string,
  ) {
    return this.addNativeVersionHandler.callApi(request, token);
  }

  public static createTargetBundle(
    request: CreateTargetBundleRequest,
    token?: string,
  ) {
    return this.createTargetBundleHandler.callApi(request, token);
  }

  public static createRollback(request: CreateRollbackRequest, token?: string) {
    return this.createRollbackHandler.callApi(request, token);
  }

  public static setUserTarget(request: SetUserTargetRequest, token?: string) {
    return this.setUserTargetHandler.callApi(request, token);
  }

  public static clearUserTarget(token?: string) {
    return this.clearUserTargetHandler.callApi(undefined, token);
  }

  public static getUsers(request: GetUsersRequest, token?: string) {
    return this.getUsersHandler.callApi(request, token);
  }

  public static getErrorReports(
    request: GetErrorReportsRequest,
    token?: string,
  ) {
    return this.getErrorReportsHandler.callApi(request, token);
  }

  public static getBundles(request: GetBundlesRequest, token?: string) {
    return this.getBundlesHandler.callApi(request, token);
  }

  public static getBranchs(request: GetBranchsRequest, token?: string) {
    return this.getBranchsHandler.callApi(request, token);
  }

  public static rollbackBuildStatus(
    request: RollbackBuildStatusRequest,
    token?: string,
  ) {
    return this.rollbackBuildStatusHandler.callApi(request, token);
  }

  public static buildBundle(request: BuildBundleRequest, token?: string) {
    return this.buildBundleHandler.callApi(request, token);
  }

  public static uploadBundle(token?: string) {
    return this.uploadBundleHandler.callApi(undefined, token);
  }

  public static cloneInstallPackage(
    request: CloneInstallPacakageRequest,
    token?: string,
  ) {
    return this.cloneInstallPackageHandler.callApi(request, token);
  }
}
export default ApiClient;
