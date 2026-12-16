import { EnumClause, QueryParamsDto, Sorting, SortingParamsDto, StringClause, WhereClausesDto } from "@maioradv/client-core";
import { ApiToken } from "../apitokens/types";
import { Customer } from "../customers/types";
import { Operator } from "../operators/types";
import Maior from "@maioradv/types";
import { DashboardStatus } from "../dashboards/types";

export type SignInDto = {
  email:string;
  password:string;
}

/** WebAuthn JSON data accepted by the passkey endpoints. */
export type PasskeyLoginOptionsDto = { email?: string }

export type PasskeyAttestationResponseDto = {
  clientDataJSON: string;
  attestationObject: string;
  authenticatorData?: string;
  transports?: string[];
  publicKeyAlgorithm?: number;
  publicKey?: string;
}

export type PasskeyRegistrationCredentialDto = {
  id: string;
  rawId: string;
  response: PasskeyAttestationResponseDto;
  authenticatorAttachment?: 'platform' | 'cross-platform';
  clientExtensionResults?: Record<string, unknown>;
  type: 'public-key';
}

export type VerifyPasskeyRegistrationDto = {
  name?: string;
  response: PasskeyRegistrationCredentialDto;
}

export type PasskeyAssertionResponseDto = {
  clientDataJSON: string;
  authenticatorData: string;
  signature: string;
  userHandle?: string;
}

export type PasskeyAuthenticationCredentialDto = {
  id: string;
  rawId: string;
  response: PasskeyAssertionResponseDto;
  authenticatorAttachment?: 'platform' | 'cross-platform';
  clientExtensionResults?: Record<string, unknown>;
  type: 'public-key';
}

export type VerifyPasskeyLoginDto = {
  response: PasskeyAuthenticationCredentialDto;
}

export type PasskeyRegistrationOptions = {
  challenge: string;
  rp: { name: string; id: string };
  user: { id: string; name: string; displayName: string };
  pubKeyCredParams: Array<{ alg: number; type: 'public-key' }>;
  timeout?: number;
  excludeCredentials?: Array<{ id: string; type: 'public-key'; transports?: string[] }>;
  authenticatorSelection?: Record<string, unknown>;
  attestation?: string;
  [key: string]: unknown;
}

export type PasskeyLoginOptions = {
  challenge: string;
  rpId: string;
  timeout?: number;
  allowCredentials?: Array<{ id: string; type: 'public-key'; transports?: string[] }>;
  userVerification?: string;
  [key: string]: unknown;
}

export type AccessTokenDto = Maior.AccessTokenDto

export enum JwtContextType {
  customer = 'Customer',
  apiToken = 'ApiToken',
  operator = 'Operator'
}

export type JwtPayloadContext = {
  type:JwtContextType;
  id:number;
  name:string;
}

export type JwtPayload = Maior.JwtPayload<JwtPayloadContext>

export type JwtContext = {
  Customer?:Customer;
  Operator?:Operator;
  ApiToken?:ApiToken;
}

export type Jwt = {
  payload:JwtPayload;
} & JwtContext

export type JwtWith<T extends keyof JwtContext> = {
  payload: JwtPayload;
} & Record<T, JwtContext[T]>

export enum Permission {
  read_customers = 'read_customers',
  write_customers = 'write_customers',
  read_dashboards = 'read_dashboards',
  write_dashboards = 'write_dashboards',
  read_operators = 'read_operators',
  write_operators = 'write_operators',
  read_products = 'read_products',
  write_products = 'write_products',
  read_plans = 'read_plans',
  write_plans = 'write_plans',
  read_contracts = 'read_contracts',
  write_contracts = 'write_contracts',
  read_invoices = 'read_invoices',
  write_invoices = 'write_invoices',
  read_activity_logs = 'read_activity_logs',
  write_activity_logs = 'write_activity_logs',
  read_order_templates = 'read_order_templates',
  write_order_templates = 'write_order_templates',
  read_operator_roles = 'read_operator_roles',
  write_operator_roles = 'write_operator_roles',
  read_companies = 'read_companies',
  write_companies = 'write_companies',
  read_services = 'read_services',
  write_services = 'write_services',
  read_scheduled_payments = 'read_scheduled_payments',
  write_scheduled_payments = 'write_scheduled_payments',
  read_purchase_methods = 'read_purchase_methods',
  write_purchase_methods = 'write_purchase_methods',
  read_orders = 'read_orders',
  write_orders = 'write_orders',
  read_tax_rates = 'read_tax_rates',
  write_tax_rates = 'write_tax_rates',
  read_pushsubscriptions = 'read_pushsubscriptions',
  write_pushsubscriptions = 'write_pushsubscriptions',

  send_pushnotifications = 'send_pushnotifications',

  access_dbs = 'access_dbs',
  access_tidelizio = 'access_tidelizio',
  access_notifications = 'access_notifications',

  manage_own_dashboards = 'manage_own_dashboards',
  manage_own_companies = 'manage_own_companies',
  manage_own_orders = 'manage_own_orders',
  manage_own_pushsubscriptions = 'manage_own_pushsubscriptions',

  push_customer = 'push_customer'
}

export type SortingAuthDashboardsDto = SortingParamsDto<{
  plan?:Sorting,
  domain?:Sorting,
  name?:Sorting,
}>

export type ClausesAuthDashboardsDto = WhereClausesDto<{
  api?:StringClause,
  name?:StringClause,
  domain?:StringClause,
  plan?:StringClause,
  status?:EnumClause<DashboardStatus>,
  search?:StringClause,
  dashboardTypeSlug?:StringClause,
}>

export type QueryAuthDashboardsDto = QueryParamsDto<SortingAuthDashboardsDto,ClausesAuthDashboardsDto>
