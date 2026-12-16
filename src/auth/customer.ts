import { CustomerPasskey, CustomerSession } from "../customers/types";
import { RestApiModuleI, ApiModule, queryParams, BulkResponse, PaginatedDto, PaginatedGQL  } from "@maioradv/client-core";
import {
  AccessTokenDto,
  PasskeyLoginOptions,
  PasskeyLoginOptionsDto,
  PasskeyRegistrationOptions,
  SignInDto,
  VerifyPasskeyLoginDto,
  VerifyPasskeyRegistrationDto,
} from "./types";

export class AuthCustomer extends ApiModule {
  signIn(data:SignInDto): Promise<AccessTokenDto> {
    return this._call<AccessTokenDto>('post','/auth/login',data)
  }

  refresh(refreshToken?:string): Promise<AccessTokenDto> {
    return this._call<AccessTokenDto>('post','/auth/refresh',{refreshToken})
  }

  recover(email:string): Promise<void> {
    return this._call<void>('post',`/auth/recover`,{email})
  }

  code({email,code}:{email:string,code:number}): Promise<AccessTokenDto> {
    return this._call<AccessTokenDto>('post',`/auth/code`,{email,code})
  }

  sessions() {
    return this._call<CustomerSession[]>('get',`/auth/sessions`)
  }

  passkeyRegistrationOptions(): Promise<PasskeyRegistrationOptions> {
    return this._call<PasskeyRegistrationOptions>('post', '/auth/passkeys/register/options')
  }

  registerPasskey(data: VerifyPasskeyRegistrationDto): Promise<CustomerPasskey> {
    return this._call<CustomerPasskey>('post', '/auth/passkeys/register/verify', data)
  }

  passkeyLoginOptions(data: PasskeyLoginOptionsDto = {}): Promise<PasskeyLoginOptions> {
    return this._call<PasskeyLoginOptions>('post', '/auth/passkeys/login/options', data)
  }

  passkeyLogin(data: VerifyPasskeyLoginDto): Promise<AccessTokenDto> {
    return this._call<AccessTokenDto>('post', '/auth/passkeys/login/verify', data)
  }

  passkeys(): Promise<CustomerPasskey[]> {
    return this._call<CustomerPasskey[]>('get', '/auth/passkeys')
  }

  deletePasskey(id: number): Promise<CustomerPasskey> {
    return this._call<CustomerPasskey>('delete', `/auth/passkeys/${id}`)
  }
}
