import { RestApiModuleI, ApiModule, GraphApiModuleI, PaginatedDto, PaginatedGQL, BulkResponse, queryParams } from "@maioradv/client-core";
import { QueryPushSubscriptionGQLDto, PushSubscriptionsResolvers } from "./graphql";
import { CreatePushSubscriptionDto, QueryPushSubscriptionDto, PushSubscription, UpdatePushSubscriptionDto } from "./types";

export default class PushSubscriptions extends ApiModule implements RestApiModuleI, GraphApiModuleI {
  create(args:CreatePushSubscriptionDto): Promise<PushSubscription> {
    return this._call('post','/push-subscriptions',args)
  }

  findAll(args:QueryPushSubscriptionDto = {}): Promise<PaginatedDto<PushSubscription>> {
    return this._call('get','/push-subscriptions',queryParams(args))
  } 

  findOne(id:number): Promise<PushSubscription> {
    return this._call('get',`/push-subscriptions/${id}`)
  }

  update(id:number,data:UpdatePushSubscriptionDto): Promise<PushSubscription> {
    return this._call('patch',`/push-subscriptions/${id}`,data)
  }

  remove(id:number): Promise<PushSubscription> {
    return this._call('delete',`/push-subscriptions/${id}`)
  }

  list(args:QueryPushSubscriptionGQLDto = {}): Promise<PaginatedGQL<PushSubscription>> {
    return this._graphql(PushSubscriptionsResolvers.query.pushSubscriptions,args)
  }

  removeMany(id:number|number[]): Promise<BulkResponse> {
    return this._graphql(PushSubscriptionsResolvers.mutation.removePushSubscriptions,{
      id
    })
  }
}