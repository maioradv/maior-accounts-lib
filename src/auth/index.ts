import { AxiosInstance } from "axios";
import { RestApiModuleI, ApiModule, queryParams, BulkResponse, PaginatedDto, PaginatedGQL  } from "@maioradv/client-core";
import { Jwt, QueryAuthDashboardsDto } from "./types";
import AuthApiToken from "./apitoken";
import { AuthCustomer } from "./customer";
import AuthOperator from "./operator";
import { Dashboard } from "../dashboards/types";

export default class Auth extends ApiModule {
  readonly apitoken:AuthApiToken;
  readonly customer:AuthCustomer;
  readonly operator:AuthOperator;

  constructor(client:AxiosInstance){
    super(client)
    this.apitoken = new AuthApiToken(client)
    this.customer = new AuthCustomer(client)
    this.operator = new AuthOperator(client)
  }

  me<T = Jwt>() {
    return this._call<T>('get',`/auth/me`)
  }

  accessibleDashboards(args:QueryAuthDashboardsDto = {}) {
    return this._call<PaginatedDto<Dashboard>>('get','/auth/dashboards',queryParams(args))
  } 
}