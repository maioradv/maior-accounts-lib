import { CreateDashboardAccess } from "../dashboards/types";
import { QueryParamsDto, Sorting, SortingParamsDto, BooleanClause, StringClause, WhereClausesDto } from "@maioradv/client-core";
import { WithRequired } from "@maioradv/types";

export type Customer = {
  id: number;
  email: string;
  password: string;
  name: string|null;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type CustomerProfile = {
  id: number;
  language: string;
  createdAt: Date;
  updatedAt: Date;
}

export type CustomerPasskey = {
  id: number;
  name: string | null;
  deviceType: 'singleDevice' | 'multiDevice';
  backedUp: boolean;
  transports: string[];
  aaguid: string | null;
  rpId: string;
  lastUsedAt: Date | null;
  counter?: number;
  credentialId?: string;
  customerId?: number;
  createdAt: Date;
  updatedAt: Date;
}

export type CustomerSession = {
  id: number;
  refreshToken: string;
  expireAt: Date;
  ip: string|null;
  userAgent: string|null;
  customerId: number;
  createdAt: Date;
  updatedAt: Date;
}

type PartialCustomer = Partial<Omit<Customer,'id'|'createdAt'|'updatedAt'>>
type PartialCustomerProfile = Partial<Omit<CustomerProfile,'id'|'createdAt'|'updatedAt'>>

export type CreateCustomerProfile = PartialCustomerProfile
export type UpdateCustomerProfile = PartialCustomerProfile
export type CreateCustomerDashboardAccess = Omit<CreateDashboardAccess,'customerId'>

export type CreateCustomer = PartialCustomer & WithRequired<PartialCustomer,'email'|'password'> & {
  dashboards?:CreateCustomerDashboardAccess[],
  profile?:CreateCustomerProfile
}
export type UpdateCustomer = PartialCustomer
export type PushCustomer = Omit<CreateCustomer,'active'|'dashboards'|'profile'>

export type SortingCustomerDto = SortingParamsDto<{
  active?:Sorting,
  email?:Sorting,
  name?:Sorting,
}>

export type ClausesCustomerDto = WhereClausesDto<{
  email?:StringClause,
  active?:BooleanClause,
  search?:StringClause,
}>

export type QueryCustomerDto = QueryParamsDto<SortingCustomerDto,ClausesCustomerDto>
