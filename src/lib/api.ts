import axios, { type AxiosInstance, type AxiosResponse } from "axios";
import type { ApiError } from "@/models/api-error";
import { ApiException } from "@/models/api-exception";
import { AxiosApiError, InvalidResponseError, UnknownError } from "@/models/errors"
import { getGlobalAuth } from "@/stores/auth-store";


export class ApiClient {
    private readonly baseURL: string;
    private readonly timeout: number;
    private readonly axiosInstance: AxiosInstance;

    constructor(baseURL?: string, timeout?: number) {
        if (baseURL) {
            this.baseURL = baseURL;
        } else {
            this.baseURL = "";
            if (import.meta.env.VITE_BASE_API_URL) {
                this.baseURL = import.meta.env.VITE_BASE_API_URL;
            }
        }

        if (timeout) {
            this.timeout = timeout;
        } else {
            if (import.meta.env.VITE_GLOBAL_API_TIMEOUT) {
                this.timeout = import.meta.env.GLOBAL_API_TIMEOUT as number;
            } else {
                this.timeout = 60000;
            }
        }

        if (this.baseURL.length == 0) {
            this.axiosInstance = axios.create(
                {
                    timeout: this.timeout,
                    headers: this.mainHeaders()
                }
            );
        } else {
            this.axiosInstance = axios.create(
                {
                    baseURL: this.baseURL,
                    timeout: this.timeout,
                    headers: this.mainHeaders()
                }
            );
        }

        this.axiosInstance.interceptors.response.use(
            (response: AxiosResponse): AxiosResponse => response,
            (error) => {
                return Promise.reject(this.transformError(error));
            }
        )

        Object.setPrototypeOf(this, ApiClient.prototype);
    }

    private mainHeaders(): any {
        return {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        }
    }

    public instance(): AxiosInstance {
        return this.axiosInstance;
    }

    public transformError(error: any): ApiException {

        if (error.request && !error.response) {
            return new ApiException({ apiError: AxiosApiError });
        }

        if (!error.response) {
            return new ApiException({ apiError: UnknownError });
        }

        const contentType = error.response.headers['content-type'] || '';

        if (contentType.includes('application/json')) {
            const apiError: ApiError = error.response.data;
            return new ApiException({ apiError: apiError });
        }

        return new ApiException({ apiError: InvalidResponseError });
    }


    public getAuthAsJSON(): any | null {
        const data = getGlobalAuth();
        if (!data) {
            return null;
        }

        return JSON.parse(data);
    }

    public getAccessToken(): string {
        const dataMap = this.getAuthAsJSON();
        if (!dataMap) {
            return "";
        }
        return dataMap['bearer'] + " " + dataMap['accessToken'];
    }

    public getRefreshToken(): string {
        const dataMap = this.getAuthAsJSON();
        if (!dataMap) {
            return "";
        }

        return dataMap['bearer'] + " " + dataMap['refreshToken'];
    }

    public getAccessTokenOnly(): string {
        const dataMap = this.getAuthAsJSON();
        if (!dataMap) {
            return "";
        }

        return dataMap['accessToken'];
    }

    public getRefreshTokenOnly(): string {
        const dataMap = this.getAuthAsJSON();
        if (!dataMap) {
            return "";
        }

        return dataMap['refreshToken'];
    }

    public getTimeout(): number {
        return this.timeout;
    }
}