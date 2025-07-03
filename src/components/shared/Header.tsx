"use client"

import React, { useState } from 'react'

import Sidebar from './Sidebar'

import Image from 'next/image'

import { useAccount, useDisconnect } from 'wagmi'
import { ConnectWallet } from './CustomWalletButton'

import { usePathname } from 'next/navigation'

import Link from 'next/link'

const Header = (): React.JSX.Element => {

    const { address } = useAccount();

    const pathName = usePathname();

    const [isOpen, setIsOpen] = useState<boolean>(false);

    return (

        <div className='flex items-center justify-center w-full'>

            <div className='flex items-center justify-between min-h-[10rem] max-w-[120rem] w-full px-5'>

                <div className='flex items-center justify-center'>

                    <Link

                        href={"/"}
                    
                    >

                        <Image

                            alt='Icon'
                            src={"/assets/Header/Jumbodexicon.png"}
                            height={200}
                            width={200}
                            className='h-[5rem] w-[14rem] md:h-[7rem] md:w-[22rem]'

                        />
                    </Link>
                </div>

                {

                    address &&
                    (<div className='max-w-[52rem] w-full h-[4.5rem] bg-transparent rounded-lg hidden xl:flex items-center justify-center'>

                        <ul className='flex items-center justify-center flex-row gap-[60px]'>

                            <Link href={"/dashboard"}><li className={`${pathName === "/dashboard" ? "font-bold underline underline-offset-8" : "font-semibold no-underline"} text-3xl text-[#e7e1e1]  cursor-pointer content-font`}>Dashboard</li></Link>
                            <Link href={"/bridge"}><li className={`${pathName === "/bridge" ? "font-bold underline underline-offset-8" : "font-semibold no-underline"} text-3xl text-[#e7e1e1]  cursor-pointer content-font`}>Bridge</li></Link>
                            <Link href={"/swap"}><li className={`${pathName === "/swap" ? "font-bold underline underline-offset-8" : "font-semibold no-underline"} text-3xl text-[#e7e1e1] cursor-pointer content-font`}>Swap</li></Link>
                            <Link href={"/liquidity"}><li className={`${pathName === "/liquidity" ? "font-bold underline underline-offset-8" : "font-semibold no-underline"} text-3xl text-[#e7e1e1] cursor-pointer content-font`}>Liquidity</li></Link>
                            <Link href={"/stake"}><li className={`${pathName === "/stake" ? "font-bold underline underline-offset-8" : "font-semibold no-underline"} text-3xl text-[#e7e1e1] cursor-pointer content-font`}>Stake</li></Link>

                        </ul>

                    </div>)

                }



                <div className='flex items-center justify-center gap-3'>



                    <ConnectWallet/>        


                    {

                        address &&

                        <div className='flex items-center justify-center xl:hidden'>

                            <span className='text-[#e7e1e1] text-6xl mb-3 ml-2 mr-2' onClick={() => setIsOpen(!isOpen)}>&#9776;</span>

                        </div>

                    }
                    {

                        isOpen &&

                        <div className='block md:hidden'>


                            <Sidebar

                                open={isOpen}
                                setIsOpen={setIsOpen}

                            />
                        </div>

                    }

                </div>

            </div>

        </div>


    )
}

export default Header