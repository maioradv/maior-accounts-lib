import { RestApiModuleI, ApiModule, queryParams, BulkResponse, PaginatedDto, PaginatedGQL  } from "@maioradv/client-core";
import { OrderItemTemplate, UpdateOrderItemTemplate } from "./types";

export default class OrderItemTemplates extends ApiModule {
  findOne(id:number) {
    return this._call<OrderItemTemplate>('get',`/order-item-templates/${id}`)
  }

  update(id:number,data:UpdateOrderItemTemplate) {
    return this._call<OrderItemTemplate>('patch',`/order-item-templates/${id}`,data)
  }

  remove(id:number) {
    return this._call<OrderItemTemplate>('delete',`/order-item-templates/${id}`)
  }
}