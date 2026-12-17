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
import { OperatorPasskey, OperatorSession } from "../operators/types";

export default class AuthOperator extends ApiModule {
  signIn(data:SignInDto): Promise<AccessTokenDto> {
    return this._call<AccessTokenDto>('post','/auth/operator/login',data)
  }

  refresh(refreshToken?:string): Promise<AccessTokenDto> {
    return this._call<AccessTokenDto>('post','/auth/operator/refresh',{refreshToken})
  }

  sessions() {
    return this._call<OperatorSession[]>('get',`/auth/operator/sessions`)
  }

  passkeyRegistrationOptions(): Promise<PasskeyRegistrationOptions> {
    return this._call<PasskeyRegistrationOptions>('post', '/auth/operator/passkeys/register/options')
  }

  registerPasskey(data: VerifyPasskeyRegistrationDto): Promise<OperatorPasskey> {
    return this._call<OperatorPasskey>('post', '/auth/operator/passkeys/register/verify', data)
  }

  passkeyLoginOptions(data: PasskeyLoginOptionsDto = {}): Promise<PasskeyLoginOptions> {
    return this._call<PasskeyLoginOptions>('post', '/auth/operator/passkeys/login/options', data)
  }

  passkeyLogin(data: VerifyPasskeyLoginDto): Promise<AccessTokenDto> {
    return this._call<AccessTokenDto>('post', '/auth/operator/passkeys/login/verify', data)
  }

  passkeys(): Promise<OperatorPasskey[]> {
    return this._call<OperatorPasskey[]>('get', '/auth/operator/passkeys')
  }

  deletePasskey(id: number): Promise<OperatorPasskey> {
    return this._call<OperatorPasskey>('delete', `/auth/operator/passkeys/${id}`)
  }
}
