"use client"

import React, { useState } from 'react'

import { GiSettingsKnobs } from "react-icons/gi";

import { FaAngleDown } from "react-icons/fa6";
import Image from 'next/image';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import SettingsModal from './SettingsModal';

const SwapModal = (): React.JSX.Element => {

    const [showDetails, setShowDetails] = useState<boolean>(false);
    const [showSetings, setShowSettings] = useState<boolean>(false);

    return (
        <div className="relative min-h-[37rem] max-w-[35rem] w-full rounded-2xl flex items-center justify-center gap-5 text-white flex-col px-6 py-4 shadow-custom">

            {

                showSetings && 
                

                <div className='absolute z-10'>

                    <SettingsModal

                        setShowSettings={setShowSettings}

                    />

                </div>


            }


            <div className='flex justify-end w-full px-1'>
                <GiSettingsKnobs className='rotate-90 cursor-pointer' size={20} onClick={() => setShowSettings(true)} />
            </div>

            <div className='flex items-center justify-center gap-7 flex-col w-full bg-[#0F0F0F] p-5 rounded-xl'>

                <div className='flex justify-start w-full'>
                    <span className='text-2xl text-white font-semibold'>
                        From
                    </span>
                </div>
                <div className='flex items-center justify-between w-full'>

                    <span className='text-2xl text-white font-semibold'>JNFTC</span>
                    <Input className='w-[5rem] h-[2rem] bg-transparent text-white border-none' />

                </div>
                <div className='flex items-center justify-between w-full'>

                    <span className='text-2xl text-white font-medium'>Balance</span>
                    <span className='text-2xl text-white font-medium'>10</span>

                </div>

            </div>

            <div className='absolute flex items-center justify-center top-60'>


                <Image

                    src={"/assets/SwapPage/SwapIcon.svg"}
                    height={25}
                    width={25}
                    alt='swap'
                    className='bg-white rounded-full p-1 cursor-pointer'

                />

            </div>


            <div className='flex items-center justify-center gap-7 flex-col w-full bg-[#0F0F0F] p-5 rounded-xl'>

                <div className='flex justify-start w-full'>
                    <span className='text-2xl text-white font-semibold'>
                        To
                    </span>
                </div>
                <div className='flex items-center justify-between w-full'>

                    <span className='text-2xl text-white font-semibold'>USDT</span>
                    <Input className='w-[5rem] h-[2rem] bg-transparent text-white border-none' />

                </div>
                <div className='flex items-center justify-between w-full'>

                    <span className='text-2xl text-white font-medium'>Balance</span>
                    <span className='text-2xl text-white font-medium'>10</span>

                </div>

            </div>


            <div className='flex items-center justify-center w-full px-5 py-2 gap-3 bg-[#0F0F0F] flex-col rounded-xl'>

                <div className='flex items-center justify-between w-full'>


                    <span className='text-xl text-white font-medium'>1JNFTC = $30 USDT</span>
                    <span><FaAngleDown className={`text-white cursor-pointer ${showDetails ? "transition transform duration-150 ease-in rotate-180" : "transition transform ease-out duration-300 rotate-0"}`} size={20} onClick={() => setShowDetails(!showDetails)} /></span>

                </div>

                {

                    showDetails &&
                    (<div className='flex items-center justify-center w-full flex-col gap-2'>

                        <div className='flex items-center justify-between w-full'>

                            <span className='text-white text-lg font-normal'>Slippage Tolerance</span>
                            <span className='text-white text-lg font-normal'>0.5%</span>

                        </div>
                        <div className='flex items-center justify-between w-full'>

                            <span className='text-white text-lg font-normal'>Minimum Receive</span>
                            <span className='text-white text-lg font-normal'>9.34USDT</span>

                        </div>
                        <div className='flex items-center justify-between w-full'>

                            <span className='text-white text-lg font-normal'>Network Fee</span>
                            <span className='text-white text-lg font-normal'>0.7545JNFTC</span>

                        </div>


                    </div>)

                }



            </div>

            <div className='flex items-center justify-center mb-2 mt-5'>

                <Button variant={"custom"} size={"custom"} className='bg-[#7C35C5] border-none'>Swap</Button>

            </div>


        </div>
    )
}

export default SwapModal