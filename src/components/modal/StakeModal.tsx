"use client"

import React, { useState } from 'react'
import { Button } from '../ui/button';
import { Input } from '../ui/input';

import { useAccount, useBalance } from 'wagmi';
import { errorMsg, formatBalance, successMsg } from '@/utils/utilities/utilities';
import { StakeModalProps } from '@/types/types';
import { stake } from '@/constants/writeFunctions';
import { STAKING_CONTRACT_ADDRESS } from '@/constants/readFunctions';
import { StakeABI } from '@/utils/config/ABIs/stake.abi';



const StakeModal: React.FC<StakeModalProps> = ({ totalStakedAmount, rewardRate }): React.JSX.Element => {

    const { address } = useAccount();
    const { data: balance, isFetched } = useBalance({ address: address });

    const [tokenAmount, setTokenAmount] = useState<bigint>();

    const stakeTokens = async() => {

        try {

            console.log("The Token Amount i am getting is", tokenAmount);

            if(!tokenAmount || tokenAmount! < 0 || tokenAmount! < 240) return errorMsg("Please Enter A Valid Amount"); 
            
            const receipt = await stake(tokenAmount, STAKING_CONTRACT_ADDRESS, StakeABI);

            setTokenAmount(BigInt(""));

            if(receipt?.hash){

                successMsg(`${tokenAmount} Tokens Has Been Staked Successfully`);

            }else{

                errorMsg("Failed To Stake The Tokens");

            }

        } catch (error) {

            console.log(error);
            
        }

    }

    return (
        <div className="min-h-[37rem] max-w-[35rem] w-full rounded-2xl flex items-center justify-center gap-3 flex-col px-6 py-4 shadow-custom">

            <div className='flex items-center justify-center gap-3 flex-col w-full'>

                <div className='flex justify-start w-full'>
                    <span className='text-2xl text-white font-normal p-6'>
                        Staking Amount
                    </span>
                </div>
                <div className='flex items-center justify-between w-full px-6 py-3'>

                    <span className='text-2xl text-white font-semibold'>JNFTC</span>

                    <div>
                        <span className='text-2xl text-white font-medium'>Balance: </span>
                        <span className='text-2xl text-white font-medium'>{isFetched && (formatBalance(balance?.value!))}</span>

                    </div>

                </div>
                <div className='flex items-end justify-end w-full flex-col bg-[#0F0F0F] p-5 rounded-xl gap-3'>

                    <Input 
                    className='w-[5rem] h-[2rem] bg-transparent text-white border-none' 
                    type='number' 
                    value={Number(tokenAmount)}
                    required={true} 
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTokenAmount(BigInt(e?.target?.value))}
                    />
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
                        <span className='text-white text-lg font-normal'>{totalStakedAmount ?? 0} {balance?.symbol}</span>

                    </div>

                    <div className='h-[1px] w-full bg-slate-700'></div>


                    <div className='flex items-center justify-between w-full mb-1'>

                        <span className='text-white text-lg font-normal'>Current APY</span>
                        <span className='text-white text-lg font-normal'>{rewardRate}%</span>

                    </div>

                    <div className='h-[1px] w-full bg-slate-700'></div>

                    <div className='flex items-center justify-between w-full mb-1'>

                        <span className='text-white text-lg font-normal'>JNFTC In Wallet</span>
                        <span className='text-white text-lg font-normal'>{isFetched && (formatBalance(balance?.value!))} {balance?.symbol}</span>

                    </div>


                </div>


            </div>

            <div className='flex items-center justify-center mb-2 mt-5'>

                <Button variant={"custom"} size={"custom"} className='bg-[#7C35C5] border-none w-[13rem] text-2xl' onClick={() => stakeTokens()}>Stake</Button>

            </div>


        </div>
    )
}

export default StakeModal