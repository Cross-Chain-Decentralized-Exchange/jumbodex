"use client"

import React from 'react'
import { Button } from '../ui/button';
import { Input } from '../ui/input';


const UnstakeModal = (): React.JSX.Element => {


    return (
        <div className="min-h-[37rem] max-w-[35rem] w-full rounded-2xl flex items-center justify-center gap-3 flex-col px-6 py-4 shadow-custom">

            <div className='flex items-center justify-center gap-3 flex-col w-full'>

                <div className='flex justify-start w-full'>
                    <span className='text-2xl text-white font-normal p-6'>
                        Unstaking Amount
                    </span>
                </div>
                <div className='flex items-center justify-between w-full px-6 py-3'>

                    <span className='text-2xl text-white font-semibold'>JNFTC</span>

                    <div>
                        <span className='text-2xl text-white font-medium'>Balance: </span>
                        <span className='text-2xl text-white font-medium'>1034</span>

                    </div>

                </div>
                <div className='flex items-end justify-end w-full flex-col bg-[#0F0F0F] p-5 rounded-xl gap-3'>

                    <Input className='w-[5rem] h-[2rem] bg-transparent text-white border-none' type='number' />
                    <span className='text-2xl text-white font-medium'>Max</span>

                </div>

            </div>

            <div className='flex justify-start w-full px-5 py-2'>

                    <span className='text-2xl text-white font-semibold'>Your Position</span>             

            </div>


            <div className='flex items-center justify-center w-full py-2 gap-3 flex-col rounded-xl'>

                <div className='flex items-center justify-center w-full flex-col gap-2 bg-[#0F0F0F] px-5 py-7 rounded-xl'>

                    <div className='flex items-center justify-between w-full mb-1'>

                        <span className='text-white text-lg font-normal'>Your Staked Amount</span>
                        <span className='text-white text-lg font-normal'>9895JNFTC</span>

                    </div>

                    <div className='h-[1px] w-full bg-slate-700'></div>


                    <div className='flex items-center justify-between w-full mb-1'>

                        <span className='text-white text-lg font-normal'>Your Rewards</span>
                        <span className='text-white text-lg font-normal'>34.43JNFTC</span>

                    </div>

                    <div className='h-[1px] w-full bg-slate-700'></div>

                    <div className='flex items-center justify-between w-full mb-1'>

                        <span className='text-white text-lg font-normal'>JNFTC In Wallet</span>
                        <span className='text-white text-lg font-normal'>25.77USDT</span>

                    </div>


                </div>


            </div>

            <div className='flex items-center justify-center mb-2 mt-5'>

                <Button variant={"custom"} size={"custom"} className='bg-[#7C35C5] border-none w-[13rem] text-2xl'>Unstake</Button>

            </div>


        </div>
    )
}

export default UnstakeModal;