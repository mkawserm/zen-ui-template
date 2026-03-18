export type AuthRequest = {
    username: string,
    password: string,
    otp?: string,
    deviceFingerprint?: string,
}

export type AuthRefreshRequest = {
    refreshToken: string,
}


export type AuthResponse = {
    bearer: string,
    issuer: string,
    audiences?: string[],
    subject: string,
    roles?: string[],
    userVariant: string,
    accessToken: string,
    refreshToken: string,
    accessTokenExpiresAt: number,
    refreshTokenExpiresAt: number,
}
