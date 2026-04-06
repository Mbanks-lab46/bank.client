export interface LoginPayload {
    username: string;
    password: string;
    rememberMe: boolean;
}

export interface AuthResponse {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
}
