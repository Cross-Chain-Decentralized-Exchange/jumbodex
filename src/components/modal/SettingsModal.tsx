import React, { useState } from 'react'

import { FaAngleDown } from "react-icons/fa6";
import { ImCross } from "react-icons/im";
import { Button } from '../ui/button';
import { SettingsModalProps } from '@/types/types';

const SettingsModal: React.FC<SettingsModalProps> = ({ setShowSettings }): React.JSX.Element => {

    const [showTransactionSpeed, setShowTransactionSpeed] = useState<boolean>(false);
    const [showSlippage, setShowSlippage] = useState<boolean>(false);

    return (

        <>

         <div className='fixed inset-0 bg-black opacity-80 z-10'></div>

            <div className='z-50 relative min-h-[22rem] min-w-[28rem] w-full rounded-xl bg-[#EDDBFF] flex items-center justify-center flex-col gap-5 p-7'>

                <div className='flex items-center justify-between w-full mb-10'>

                    <span className='text-black text-2xl font-semibold'>Settings </span>
                    <ImCross size={15} className='text-black cursor-pointer' onClick={() => setShowSettings(false)} />

                </div>

                <div className='w-full flex items-center justify-center flex-col gap-5'>

                    <div className='flex items-center justify-between w-full'>

                        <div className='flex justify-start flex-col'>

                            <span className='text-black'>Transaction Speed</span>
                            <span className='text-black'>(GWEI)</span>

                        </div>

                        <div className='flex items-center justify-center gap-2 flex-row'>

                            <span className='text-black text-xl'>Fast</span>
                            <FaAngleDown className={`text-black cursor-pointer ${showTransactionSpeed ? "transition transform rotate-180 duration-200 ease-in" : "transition transform rotate-0 duration-200 ease-out"}`} size={20} onClick={() => setShowTransactionSpeed(!showTransactionSpeed)} />

                        </div>

                    </div>

                    {

                        showTransactionSpeed &&

                        (<div className='flex justify-start gap-2 flex-row w-full'>

                            <Button variant={"custom2"} size={"custom2"}>Normal</Button>
                            <Button variant={"custom2"} size={"custom2"}>Fast</Button>
                            <Button variant={"custom2"} size={"custom2"}>Instant</Button>

                        </div>)

                    }



                </div>

                <div className='h-[1px] bg-gray-700 w-full'></div>

                <div className='flex items-center justify-center flex-col gap-5 w-full'>

                    <div className='flex items-center justify-between w-full'>

                        <span className='text-black'>Slippage Tolerance</span>

                        <div className='flex items-center justify-center flex-row gap-2'>

                            <span className='text-black text-xl'>0.5%</span>
                            <FaAngleDown size={20} className={`text-black cursor-pointer ${showSlippage ? "transition transform duration-200 ease-in rotate-180" : "transition transform duration-200 ease-out rotate-0"}`} onClick={() => setShowSlippage(!showSlippage)} />

                        </div>
                    </div>

                    {

                        showSlippage &&

                        (<div className='flex justify-start flex-row gap-2 w-full'>


                            <Button variant={"custom2"} size={"custom2"}>0.1%</Button>
                            <Button variant={"custom2"} size={"custom2"}>0.5%</Button>
                            <Button variant={"custom2"} size={"custom2"}>1%</Button>

                        </div>)

                    }



                </div>

                <div className='h-[1px] bg-gray-700 w-full'></div>

                <div className='flex items-center justify-between w-full'>

                    <span className='text-black text-xl'>RPC</span>
                    <span className='text-black text-xl'>Public</span>

                </div>


            </div>

        </>

    )
}

export default SettingsModal