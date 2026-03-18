import * as React from "react"
import * as ImagePrimitive from "@radix-ui/react-avatar"

import { cn } from "@/lib/utils"

function ImageRoot({
    className,
    ...props
}: React.ComponentProps<typeof ImagePrimitive.Root>) {
    return (
        <ImagePrimitive.Root
            data-slot="image"
            className={cn(
                "relative flex size-8 shrink-0 overflow-hidden rounded-full",
                className
            )}
            {...props}
        />
    )
}

function ImageMain({
    className,
    ...props
}: React.ComponentProps<typeof ImagePrimitive.Image>) {
    return (
        <ImagePrimitive.Image
            data-slot="image-main"
            className={cn("aspect-square size-full", className)}
            {...props}
        />
    )
}

function ImageFallback({
    className,
    ...props
}: React.ComponentProps<typeof ImagePrimitive.Fallback>) {
    return (
        <ImagePrimitive.Fallback
            data-slot="image-fallback"
            className={cn(
                "bg-muted flex size-full items-center justify-center rounded-full",
                className
            )}
            {...props}
        />
    )
}

export { ImageRoot, ImageMain, ImageFallback }