import { RestApiModuleI, ApiModule, queryParams, BulkResponse, PaginatedDto, PaginatedGQL  } from "@maioradv/client-core";
import { PaymentMethod, UpdatePaymentMethod } from "./types";

export default class PaymentMethods extends ApiModule {
  findOne(id:number) {
    return this._call<PaymentMethod>('get',`/payment-methods/${id}`)
  }

  update(id:number,data:UpdatePaymentMethod) {
    return this._call<PaymentMethod>('patch',`/payment-methods/${id}`,data)
  }

  remove(id:number) {
    return this._call<PaymentMethod>('delete',`/payment-methods/${id}`)
  }
}