import { Header } from "@/components/layout/header"
import { Search } from "@/components/search"
import { ThemeSwitch } from "@/components/theme-switch"
import { Avatar } from "@/components/ui/avatar"
import { AvatarImage } from "@/components/ui/avatar"
import { AvatarFallback } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"

export function TopHeader() {
    return (
        <>
            {/* ===== Top Heading ===== */}
            <Header className="bg-sidebar sticky top-0 h-[calc(var(--sidebar-width-icon)+1px)] border-b shadow-lg">

                <Avatar className='h-8 w-8 rounded-lg md:invisible md:w-0 md:opacity-0 transition-all duration-300 ease-in-out origin-left scale-100 md:scale-0 md:absolute'>
                    <AvatarImage src="/brand.svg" alt="brand" className='p-1' />
                    <AvatarFallback className='rounded-lg'>
                        <Skeleton />
                    </AvatarFallback>
                </Avatar>

                {/* Left section empty for flex balance */}
                <div className="flex-1" />

                <div className='flex justify-center flex-1'>
                    <Search className="min-w-[250px] max-w-[600px] w-full md:min-w-[400px] md:max-w-[600px]" />
                </div>

                <div className='flex-1 flex justify-end items-center space-x-4'>
                    <div className="block md:hidden">
                        <ThemeSwitch />
                    </div>
                </div>
            </Header>

        </>
    )
}