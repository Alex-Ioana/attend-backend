export interface RegisterRequest {
  identifier: string;
  password: string;
  displayName?: string;
}

export interface LoginRequest {
  identifier: string;
  password: string;
}

export interface RefreshSessionRequest {
  refreshToken: string;
}

export interface LogoutRequest {
  refreshToken: string;
}
