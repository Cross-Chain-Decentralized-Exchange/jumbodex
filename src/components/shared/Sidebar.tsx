import React from 'react'

import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { NavlinkItemProps, NavlinksProps, SidebarProps } from '@/types/types'
import { X } from 'lucide-react'
import Link from 'next/link'


const Navlinks: NavlinksProps[] = [

    {

        title: "Swap",
        href: "/swap"

    },

    {

        title: "Liquidity",
        href: "/liquidity"

    },

    {

        title: "Lock Tokens",
        href: "/locktokens"

    },

    {

        title: "Stake",
        href: "/stake"

    },

    {

        title: "Dashboard",
        href: "/dashboard"

    },



]


const NavlinkItem: React.FC<NavlinkItemProps> = ({ setIsOpen }): React.JSX.Element => {

    return (

        <div className='flex justify-start flex-col w-full py-10 px-4'>

            {

                Navlinks?.map((navlink: NavlinksProps, index: number) => (

                    <Link

                        title={navlink.title}
                        href={navlink.href}
                        key={index}
                        onClick={() => setIsOpen(false)}
                        className='text-white cursor-pointer z-20 text-2xl sm:text-3xl font-medium mt-5'

                    >

                        {navlink.title}

                    </Link>

                ))

            }

        </div>

    )

}

const Sidebar: React.FC<SidebarProps> = ({ open, setIsOpen }): React.JSX.Element => {
    return (

        <div>

            <Sheet
                open={open}
                onOpenChange={setIsOpen}

            >
                <SheetTrigger asChild>Open</SheetTrigger>
                <SheetContent className='bg-black'>

                    <SheetTitle>

                        <X className='text-white cursor-pointer' size={30} onClick={() => setIsOpen(false)}></X>

                    </SheetTitle>

                    <SheetDescription>

                        <div className='flex items-center justify-center'>

                            <NavlinkItem setIsOpen={setIsOpen} />

                        </div>


                    </SheetDescription>

                </SheetContent>
            </Sheet>

        </div>
    )
}

export default Sidebar




