import axios from "axios";

export enum Method {
  POST = "POST",
  GET = "GET",
  PUT = "PUT",
  PATCH = "PATCH",
  DELETE = "DELETE",
}

export type RestResponse<T> = {
  status: number;
  code: number;
  data: T;
  message: string;
};

export abstract class BaseHandler<T> {
  constructor() {}

  private static readonly client = axios.create({
    baseURL: process.env.SERVER_URL,
  });

  abstract callApi(
    request: any,
    token?: string,
    headers?: Record<string, string | undefined>,
  ): Promise<any>;

  protected async handleCallApi(
    method: Method,
    request: any,
    path: string,
    headers?: Record<string, string | undefined>,
  ) {
    let handle = null;
    switch (method) {
      case Method.GET:
        handle = BaseHandler.client.get;
        break;

      case Method.POST:
        handle = BaseHandler.client.post;
        break;

      case Method.PUT:
        handle = BaseHandler.client.put;
        break;

      case Method.PATCH:
        handle = BaseHandler.client.patch;
        break;

      default:
        handle = BaseHandler.client.delete;
        break;
    }

    try {
      let res = null;
      if (Method.GET === method) {
        res = await handle(path, {
          params: request,
          headers: headers,
        });
      } else {
        res = await handle(path, request, { headers: headers });
      }

      const data = res.data as RestResponse<T>;
      data.status = 200;

      return data;
    } catch (ex: any) {
      const data = ex.response?.data;
      const status = ex.status;
      if (data) {
        const restResponse: RestResponse<undefined> = {
          status: status,
          code: data.code,
          message: data.message,
          data: undefined,
        };
        return restResponse;
      }

      const message = ex.message;

      const restResponse: RestResponse<undefined> = {
        status: status,
        code: 500,
        message: message,
        data: undefined,
      };

      return restResponse;
    }
  }

  protected handleCallApiWithAuth(
    method: Method,
    request: any,
    path: string,
    token?: string,
    headers?: Record<string, string | undefined>,
  ) {
    if (!token) {
      const restResponse: RestResponse<undefined> = {
        status: 400,
        code: 400,
        message: "Unauthorized",
        data: undefined,
      };
      return restResponse;
    }
    const _headers = headers ?? {};
    _headers.Authorization = `Bearer ${token}`;
    return this.handleCallApi(method, request, path, _headers);
  }
}
