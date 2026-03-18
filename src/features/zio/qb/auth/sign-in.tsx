import { LoginForm } from "@/components/login-form";
import { QbApi } from "@/features/zio/qb/core/lib/qb-api";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { ApiException } from "@/models/api-exception";
import { capitalize } from "@/lib/utils";



export function SignIn() {
    const qbApi = new QbApi();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (username: string, password: string, otp: string) => {
        // console.log("Login attempt:", username, password, otp);

        setIsLoading(true);

        try {
            await qbApi.authenticate({ username, password, otp });
            navigate({ to: "/dashboard" });
        } catch (error: any) {
            const apiException: ApiException = error;
            console.error("Authentication failed:", apiException);

            toast.error(capitalize(apiException.ApiError.message));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
                <div className="w-full max-w-sm md:max-w-3xl">
                    <LoginForm isLoading={isLoading} onLogin={handleLogin} />
                </div>
            </div>
        </>
    )
}