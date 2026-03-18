export type Ok = {
    triggerURI: string;
    message: string;
    reachedAt: string;
    respondedAt: string;
    data?: Record<string, any>;
}