"use client"

import React, { useState } from 'react'
import { Button } from '../ui/button'

import Sidebar from './Sidebar'

import Image from 'next/image'

import { ConnectWallet } from './CustomWalletButton'
import { useDisconnect, useAccount } from 'wagmi'

import { usePathname } from 'next/navigation'

import Link from 'next/link'

const Header = (): React.JSX.Element => {

    const {disconnect} = useDisconnect();

    const {isConnected} = useAccount();

    const pathName = usePathname();

    const [isOpen, setIsOpen] = useState<boolean>(false);

    return (

        <div className='flex items-center justify-center w-full'>

            <div className='flex items-center justify-between min-h-[10rem] max-w-[120rem] w-full px-5'>

                {/* <div className='flex items-center justify-center gap-8 h-full'> */}

                    <div className='flex items-center justify-center'>

                        <Image

                            alt='Icon'
                            src={"/assets/Header/Jumbodexicon.svg"}
                            height={200}
                            width={200}
                            className='h-[5rem] w-[14rem] md:h-[6rem] md:w-[16rem]'

                        />
                    </div>


                    {/* <div className='md:flex items-center justify-center gap-8 h-full hidden'>
                    <Link href={"/swap"}><Button variant={"custom"} size={"custom"} className={`${pathName === "/swap" ? "bg-[#7c35c5] border-none hidden" : ""}`}>Swap</Button></Link>
                    <Link href={"/liquidity"}><Button variant={"custom"} size={"custom"} className={`${pathName === "/liquidity" ? "bg-[#7c35c5] border-none hidden" : ""}`}>Liquidity</Button></Link>
                    <Link href={"/trade"}><Button variant={"custom"} size={"custom"} className={`${pathName === "/trade" ? "bg-[#7c35c5] border-none hidden" : ""}`}>Trade</Button></Link>
                    <Link href={"/dashboard"}><Button variant={"custom"} size={"custom"} className={`${pathName === "/dashboard" ? "bg-[#7c35c5] border-none hidden" : ""}`}>Dashboard</Button></Link>

                    </div> */}

                    <div className='max-w-[47rem] w-full h-[5rem] bg-gradient-to-r from-[#7C35C5] to-[#00FEBDB2] bg-opacity-70 rounded-lg hidden md:flex items-center justify-center'>

                        <ul className='flex items-center justify-center flex-row gap-[68px]'>

                            <Link href={"/swap"}><li className={`${pathName === "/swap" ? "font-semibold underline underline-offset-8" : "font-normal no-underline"} text-xl text-white font-normal cursor-pointer`}>Swap</li></Link>
                            <Link href={"/liquidity"}><li className={`${pathName === "/liquidity" ? "font-semibold underline underline-offset-8" : "font-normal no-underline"} text-xl text-white font-normal cursor-pointer`}>Liquidity</li></Link>
                            <Link href={"/trade"}><li className={`${pathName === "/trade" ? "font-semibold underline underline-offset-8" : "font-normal no-underline"} text-2xl text-white font-normal cursor-pointer`}>Stake</li></Link>
                            <Link href={"/dashboard"}><li className={`${pathName === "/dashboard" ? "font-semibold underline underline-offset-8" : "font-normal no-underline"} text-xl text-white font-normal cursor-pointer`}>Dashboard</li></Link>

                        </ul>

                    </div>

                {/* </div> */}

                <div className='flex items-center justify-center gap-3'>

                    {

                        isConnected ?

                            <Button variant={"custom"} size={"custom"} className='w-[10rem] h-[3rem]' onClick={() => disconnect()}>Disconnect</Button>
                            :
                            <ConnectWallet/>
                        
                    }

                    <div className='flex items-center justify-center md:hidden'>

                        <span className='text-white text-6xl mb-3 ml-2' onClick={() => setIsOpen(!isOpen)}>&#9776;</span>

                    </div>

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