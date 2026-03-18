import type { ApiError } from "@/models/api-error";


export class ApiException extends Error {
    private readonly _apiError: ApiError;

    constructor({ apiError }: { apiError: ApiError }) {
        super(apiError.message);
        this.name = "ApiException";
        this._apiError = apiError;

        Object.setPrototypeOf(this, ApiException.prototype);
    }

    get ApiError(): ApiError {
        return this._apiError;
    }
}