import { RestApiModuleI, ApiModule, queryParams, BulkResponse, PaginatedDto, PaginatedGQL, GraphApiModuleI  } from "@maioradv/client-core";
import { QueryDashboardGQLDto, dashboardsResolvers } from "./graphql";
import { Dashboard, CreateDashboard, UpdateDashboard, QueryDashboardDto, UpdateDashboardPlan, SlugCheck, SlugCheckResponse } from "./types";

export default class Dashboards extends ApiModule implements RestApiModuleI, GraphApiModuleI {
  create(data:CreateDashboard): Promise<Dashboard> {
    return this._call<Dashboard>('post','/dashboards',data)
  }

  slugCheck(data:SlugCheck) {
    return this._call<SlugCheckResponse>('post','/dashboards/slug',data)
  }

  findAll(args:QueryDashboardDto = {}): Promise<PaginatedDto<Dashboard>> {
    return this._call<PaginatedDto<Dashboard>>('get','/dashboards',queryParams(args,{
      where:{
        applyMetadataTransformerTo:['config']
      }
    }))
  } 

  findOne(id:number): Promise<Dashboard> {
    return this._call<Dashboard>('get',`/dashboards/${id}`)
  }

  update(id:number,data:UpdateDashboard): Promise<Dashboard> {
    return this._call<Dashboard>('patch',`/dashboards/${id}`,data)
  }

  updatePlan(id:number,data:UpdateDashboardPlan) {
    return this._call<void>('patch',`/dashboards/${id}/plan`,data)
  }

  /**
   * 
   * @param id Dashboard ID
   * @param config TiDelizioConfigDto | NotificationsConfigDto
   * @returns Dashboard
   */
  updateConfig<T extends Record<string,unknown>>(id:number,config:T) {
    return this._call<Dashboard>('patch',`/dashboards/${id}/config`,config)
  }

  remove(id:number): Promise<Dashboard> {
    return this._call<Dashboard>('delete',`/dashboards/${id}`)
  }

  syncPlan() {
    return this._call<void>('post','/dashboards/sync/plan')
  }

  syncConfig() {
    return this._call<void>('post','/dashboards/sync/config')
  }

  syncPermissions() {
    return this._call<void>('post','/dashboards/sync/permissions')
  }
  
  list(args:QueryDashboardGQLDto = {}): Promise<PaginatedGQL<Dashboard>> {
    return this._graphql<PaginatedGQL<Dashboard>>(dashboardsResolvers.query.dashboards,args)
  }

  removeMany(id:number|number[]): Promise<BulkResponse> {
    return this._graphql<BulkResponse>(dashboardsResolvers.mutation.removeDashboards,{
      id
    })
  }
}