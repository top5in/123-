// WebDev Auth TypeScript types
// Auto-generated from protobuf definitions
// Generated on: 2025-09-24T05:57:57.338Z

/**
 * Интерфейс `AuthorizeRequest` описывает структуру данных и её контракт.
 */
export interface AuthorizeRequest {
  redirectUri: string;
  projectId: string;
  state: string;
  responseType: string;
  scope: string;
}

/**
 * Интерфейс `AuthorizeResponse` описывает структуру данных и её контракт.
 */
export interface AuthorizeResponse {
  redirectUrl: string;
}

/**
 * Интерфейс `ExchangeTokenRequest` описывает структуру данных и её контракт.
 */
export interface ExchangeTokenRequest {
  grantType: string;
  code: string;
  refreshToken?: string;
  clientId: string;
  clientSecret?: string;
  redirectUri: string;
}

/**
 * Интерфейс `ExchangeTokenResponse` описывает структуру данных и её контракт.
 */
export interface ExchangeTokenResponse {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
  refreshToken?: string;
  scope: string;
  idToken: string;
}

/**
 * Интерфейс `GetUserInfoRequest` описывает структуру данных и её контракт.
 */
export interface GetUserInfoRequest {
  accessToken: string;
}

/**
 * Интерфейс `GetUserInfoResponse` описывает структуру данных и её контракт.
 */
export interface GetUserInfoResponse {
  openId: string;
  projectId: string;
  name: string;
  email?: string | null;
  platform?: string | null;
  loginMethod?: string | null;
}

/**
 * Интерфейс `CanAccessRequest` описывает структуру данных и её контракт.
 */
export interface CanAccessRequest {
  openId: string;
  projectId: string;
}

/**
 * Интерфейс `CanAccessResponse` описывает структуру данных и её контракт.
 */
export interface CanAccessResponse {
  canAccess: boolean;
}

/**
 * Интерфейс `GetUserInfoWithJwtRequest` описывает структуру данных и её контракт.
 */
export interface GetUserInfoWithJwtRequest {
  jwtToken: string;
  projectId: string;
}

/**
 * Интерфейс `GetUserInfoWithJwtResponse` описывает структуру данных и её контракт.
 */
export interface GetUserInfoWithJwtResponse {
  openId: string;
  projectId: string;
  name: string;
  email?: string | null;
  platform?: string | null;
  loginMethod?: string | null;
  /** Cron-only; references `schedule_task.uid`. */
  taskUid?: string | null;
}
