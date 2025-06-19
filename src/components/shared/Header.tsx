"use client"

import React, { useState } from 'react'

import Sidebar from './Sidebar'

import Image from 'next/image'

import { ConnectWallet } from './CustomWalletButton'
import { useDisconnect, useAccount } from 'wagmi'

import { usePathname } from 'next/navigation'

import Link from 'next/link'
import CustomGradientButton from './CustomGradientButton'
import { Button } from '../ui/button'

const Header = (): React.JSX.Element => {

    const { disconnect } = useDisconnect();

    const { isConnected, address } = useAccount();

    const pathName = usePathname();

    const [isOpen, setIsOpen] = useState<boolean>(false);

    return (

        <div className='flex items-center justify-center w-full'>

            <div className='flex items-center justify-between min-h-[10rem] max-w-[120rem] w-full px-5'>

                {/* <div className='flex items-center justify-center gap-8 h-full'> */}

                <div className='flex items-center justify-center'>

                    <Link

                        href={"/"}
                    
                    >

                        <Image

                            alt='Icon'
                            // src={"/assets/Header/Jumbodexicon.svg"}
                            src={"/assets/Header/Jumbodexicon.png"}
                            height={200}
                            width={200}
                            className='h-[5rem] w-[14rem] md:h-[7rem] md:w-[22rem]'

                        />
                    </Link>
                </div>


                {/* <div className='md:flex items-center justify-center gap-8 h-full hidden'>
                    <Link href={"/swap"}><Button variant={"custom"} size={"custom"} className={`${pathName === "/swap" ? "bg-[#7c35c5] border-none hidden" : ""}`}>Swap</Button></Link>
                    <Link href={"/liquidity"}><Button variant={"custom"} size={"custom"} className={`${pathName === "/liquidity" ? "bg-[#7c35c5] border-none hidden" : ""}`}>Liquidity</Button></Link>
                    <Link href={"/trade"}><Button variant={"custom"} size={"custom"} className={`${pathName === "/trade" ? "bg-[#7c35c5] border-none hidden" : ""}`}>Trade</Button></Link>
                    <Link href={"/dashboard"}><Button variant={"custom"} size={"custom"} className={`${pathName === "/dashboard" ? "bg-[#7c35c5] border-none hidden" : ""}`}>Dashboard</Button></Link>

                    </div> */}

                {

                    address &&
                    // (<div className='max-w-[52rem] w-full h-[4.5rem] bg-gradient-to-r from-[#7C35C5] to-[#00FEBDB2] bg-opacity-70 rounded-lg hidden lg:flex items-center justify-center'>
                    (<div className='max-w-[52rem] w-full h-[4.5rem] bg-transparent rounded-lg hidden xl:flex items-center justify-center'>

                        {/* <ul className='flex items-center justify-center flex-row gap-[68px]'> */}
                        <ul className='flex items-center justify-center flex-row gap-[60px]'>

                            <Link href={"/dashboard"}><li className={`${pathName === "/dashboard" ? "font-bold underline underline-offset-8" : "font-semibold no-underline"} text-3xl text-[#e7e1e1]  cursor-pointer content-font`}>Dashboard</li></Link>
                            <Link href={"/bridge"}><li className={`${pathName === "/bridge" ? "font-bold underline underline-offset-8" : "font-semibold no-underline"} text-3xl text-[#e7e1e1]  cursor-pointer content-font`}>Bridge</li></Link>
                            <Link href={"/swap"}><li className={`${pathName === "/swap" ? "font-bold underline underline-offset-8" : "font-semibold no-underline"} text-3xl text-[#e7e1e1] cursor-pointer content-font`}>Swap</li></Link>
                            <Link href={"/liquidity"}><li className={`${pathName === "/liquidity" ? "font-bold underline underline-offset-8" : "font-semibold no-underline"} text-3xl text-[#e7e1e1] cursor-pointer content-font`}>Liquidity</li></Link>
                            <Link href={"/stake"}><li className={`${pathName === "/stake" ? "font-bold underline underline-offset-8" : "font-semibold no-underline"} text-3xl text-[#e7e1e1] cursor-pointer content-font`}>Stake</li></Link>

                        </ul>

                    </div>)

                }



                {/* </div> */}

                <div className='flex items-center justify-center gap-3'>

                    {

                        // isConnected ?

                            // <Button variant={"custom3"} size={"custom3"} onClick={() => disconnect()}>Disconnect</Button>
                            
                            // <CustomGradientButton name='Disconnect' size='lg' className='h-[4rem] w-[10rem] hover:bg-transparent content-font text-xl' onClick={disconnect} />
                            // <ConnectWallet handler={}/>
                            // :

                            // <div className='w-full hidden sm:block'>

                                <ConnectWallet/>

                            // </div>

                            // <Button variant={"custom"} size={"custom"} className='w-[10rem] h-[3rem]' onClick={() => disconnect()}>Connect Wallet</Button>

                    }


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