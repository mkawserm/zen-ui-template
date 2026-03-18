import { ApiClient } from "@/lib/api";
import type { AxiosResponse } from "axios";
import type { AuthUser } from "@/stores/auth-store";
import { ApiException } from "@/models/api-exception";
import { SessionExpiredError } from "@/models/errors";
import { setGlobalAuth, removeGlobalAuth } from "@/stores/auth-store";
import type { AuthRequest, AuthResponse } from "@/features/zio/qb/core/models/auth";


export class QbApi extends ApiClient {
    constructor(baseURL?: string, timeout?: number) {
        super(baseURL, timeout);
    }

    public saveQbAuth = (auth: AuthResponse): void => {
        const authUser: AuthUser = {
            email: auth.subject,
            fullName: "",
            firstName: "",
            lastName: "",
            photoUrl: "",
            username: auth.subject,
            mobileNumber: "",
            roles: auth.roles ?? [],
            bearer: auth.bearer,
            accessToken: auth.accessToken,
            refreshToken: auth.refreshToken,
            accessTokenExpiry: auth.accessTokenExpiresAt,
            refreshTokenExpiry: auth.refreshTokenExpiresAt
        }

        setGlobalAuth(JSON.stringify(authUser));
    }

    public getAuth = (): AuthUser | null => {
        const auth: AuthUser | null = this.getAuthAsJSON();
        return auth;
    }

    public authenticate = async (request: AuthRequest): Promise<AuthResponse> => {
        const resp: AxiosResponse = await this.instance().post("/api/v1/authenticate", request)
        const response: AuthResponse = resp.data as AuthResponse;
        if (response) {
            this.saveQbAuth(response);
        }

        return resp.data;
    }

    public authenticateByToken = async (): Promise<AuthResponse> => {
        const resp: AxiosResponse = await this.instance().post("/api/v1/authenticate-by-token", { "refreshToken": this.getRefreshTokenOnly() })
        const response: AuthResponse = resp.data as AuthResponse;
        if (response) {
            this.saveQbAuth(response);
        }

        return resp.data;
    }

    public isAccessTokenExpired(): boolean {
        const auth: AuthUser | null = this.getAuth()
        if (!auth) {
            return true;
        }

        return auth.accessTokenExpiry < Math.floor(Date.now() / 1000);
    }

    public isRefreshTokenExpired(): boolean {
        const auth: AuthUser | null = this.getAuth()
        if (!auth) {
            return true;
        }

        return auth.refreshTokenExpiry < Math.floor(Date.now() / 1000);
    }

    public optimisticRefresh = async (): Promise<void> => {
        const auth: AuthUser | null = this.getAuth()
        if (!auth) {
            throw new ApiException({ apiError: SessionExpiredError });
        }

        const refreshBeforeInSecs = 2;

        const accessTokenExpired = (auth.accessTokenExpiry - refreshBeforeInSecs) < Math.floor(Date.now() / 1000)
        const refreshTokenExpired = (auth.refreshTokenExpiry - refreshBeforeInSecs) < Math.floor(Date.now() / 1000)

        if (!accessTokenExpired) {
            return;
        }

        if (refreshTokenExpired) {
            throw new ApiException({ apiError: SessionExpiredError });
        }

        await this.authenticateByToken()
    }

    public logout = async (): Promise<void> => {
        removeGlobalAuth();
    }
}