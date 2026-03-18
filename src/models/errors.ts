import type { ApiError } from "@/models/api-error";


export const UnknownError: ApiError = {
    prefix: "E400AZI1",
    message: "Unknown error occurred",
};

export const AxiosApiError: ApiError = {
    prefix: "E400AZI2",
    message: "Unknown error occurred",
}

export const InvalidResponseError: ApiError = {
    prefix: "E400AZI3",
    message: "Unknown error occurred",
}

export const SessionExpiredError: ApiError = {
    prefix: "E401AZI4",
    message: "Session expired",
}
