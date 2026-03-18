export type ApiError = {
    prefix?: string;
    message?: string;
    parameters?: Record<string, string>;
    errors?: ApiError[];
}