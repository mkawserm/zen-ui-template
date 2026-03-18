import { createFileRoute, redirect } from '@tanstack/react-router'
import { SignIn } from '@/features/zio/qb/auth/sign-in'
import { removeGlobalAuth } from '@/stores/auth-store'

export const Route = createFileRoute('/(auth)/sign-in')({
    beforeLoad: ({ context }) => {
        // console.log("isAuthenticated", context.auth?.isAuthenticated())

        if (context.auth?.isAuthenticated()) {
            throw redirect({
                to: '/dashboard',
            })
        } else {
            removeGlobalAuth();
        }
    },

    component: SignIn,
})
