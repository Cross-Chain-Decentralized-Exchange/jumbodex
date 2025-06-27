"use client"

import React, { useEffect, useState } from 'react'
import { Input } from '../ui/input';
import { unStake } from '@/constants/writeFunctions';
import { ethers } from 'ethers';
import { useAccount, useBalance } from 'wagmi';
import { STAKING_CONTRACT_ADDRESS } from '@/constants/readFunctions';
import { StakeABI } from '@/utils/config/ABIs/stake.abi';
import { UnstakeModalProps } from '@/types/types';
import { errorMsg, formatBalance, successMsg } from '@/utils/utilities/utilities';
import CustomGradientButton from '../shared/CustomGradientButton';
import { Button } from '../ui/button';


const UnstakeModal: React.FC<UnstakeModalProps> = ({ availableTokenAmount, setAvailableTokenAmount, lockedAmount, totalStakedAmount, rewardAmount }): React.JSX.Element => {

    const { address } = useAccount();
    const { data: balance, isFetched } = useBalance({ address: address });

    const [tokenAmount, setTokenAmount] = useState<number>();
    const [isUnstaking, setIsUnstaking] = useState<boolean>();


    const unstakeTokens = async () => {

        try {

            if (!tokenAmount || tokenAmount! <= 0 || tokenAmount! > availableTokenAmount!) return errorMsg("Please Enter A Valid Amount");

            setIsUnstaking(true);

            const reciept = await unStake(ethers.parseUnits(tokenAmount!.toString()), address!, STAKING_CONTRACT_ADDRESS, StakeABI as []);

            console.log("The receipt we are getting is from line 30", reciept);

            if (reciept) {

                successMsg(`${tokenAmount} JNFTC Unstaked Successfully`);

            } else {

                errorMsg("Failed to unstake the tokens");

            }

            // setTokenAmount(Number(""));



            console.log(reciept);


        } catch (error) {

            console.log(error)

        } finally {

            setIsUnstaking(false);
            setTokenAmount(Number(""));


        }

    }

    const caculateAvaiableTokens = async () => {

        const availableAmount = totalStakedAmount - lockedAmount;
        setAvailableTokenAmount(availableAmount);

    }

    useEffect(() => {

        caculateAvaiableTokens();

    })


    return (
        // <div className="min-h-[37rem] max-w-[35rem] w-full rounded-2xl flex items-center justify-center gap-3 flex-col px-6 py-4 shadow-custom">
        // <div className="relative min-h-[40rem] md:min-h-[42rem] max-w-[38rem] md:max-w-[40rem] w-full rounded-[2rem] outline outline-2 outline-white outline-offset-[10px] flex items-center justify-center gap-5 mx-5 flex-col p-7  bg-[#B7C3FF]">
        // <div className="relative min-h-[25rem] md:min-h-[42rem] max-w-[27rem] md:max-w-[40rem] w-full rounded-[2rem] outline outline-2 outline-newThemeColor2 outline-offset-[10px] flex items-center justify-center gap-5 mx-5 flex-col p-10  bg-newThemeColor2">
        <div className="relative min-h-[37rem] md:min-h-[42rem] max-w-[30rem] md:max-w-[40rem] xl:min-h-[48rem] xl:max-w-[45rem] w-full rounded-[2rem] outline outline-8 outline-newThemeColor outline-offset-[10px] flex items-center justify-center gap-5 mx-5 flex-col p-10  bg-newThemeColor2">




            <div className='flex items-center justify-center gap-3 flex-col w-full'>

                <div className='flex justify-start w-full'>
                    {/* <span className='text-2xl text-[#e7e1e1] font-normal p-6 content-font'> */}
                    <span className='text-2xl md:text-3xl text-newThemeColor font-semibold p-6 content-font'>
                        Unstaking Amount
                    </span>
                </div>
                <div className='flex items-center justify-between w-full px-6 py-3 content-font'>

                    {/* <span className='text-2xl text-[#e7e1e1] font-semibold '>JNFTC</span> */}
                    <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor font-semibold'>JNFTC</span>


                    <div>
                        {/* <span className='text-2xl text-[#e7e1e1] font-medium'>Balance: </span>
                        <span className='text-2xl text-[#e7e1e1] font-medium'>{isFetched && (formatBalance(balance?.value ?? BigInt(0)))}</span> */}

                        <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor font-medium mx-1'>Balance: </span>
                        <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor font-medium mx-1'>{isFetched && (formatBalance(balance?.value ?? BigInt(0)))}</span>

                    </div>

                </div>
                {/* <div className='flex items-end justify-end w-full flex-col bg-[#0F0F0F] p-5 rounded-xl gap-3'> */}
                <div className='flex items-end justify-end w-full flex-col bg-newThemeColor p-5 rounded-xl gap-3'>

                    <Input
                        // className='w-[5rem] h-[2rem] bg-transparent text-[#e7e1e1] border-[#3e7e1e1]'
                    // className='max-w-[15rem] w-full h-[3rem] ml-5 mr-2 text-2xl bg-transparent text-[#e7e1e1] border border-white'
                    className='max-w-[15rem] w-full h-[3rem] ml-5 mr-2 text-2xl bg-transparent text-newThemeColor2 border-2 border-newThemeColor2'

                        type='number'
                        required={true}
                        value={tokenAmount}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTokenAmount(Number(e?.target?.value))} />
                    <span className='text-2xl text-newThemeColor2 font-medium content-font'>Max</span>

                </div>

            </div>

            <div className='flex justify-start w-full px-5 py-2'>

                {/* <span className='text-2xl text-[#e7e1e1] font-semibold content-font'>Your Position</span> */}
                <span className='text-2xl text-newThemeColor font-semibold'>Your Position</span>


            </div>


            <div className='flex items-center justify-center w-full py-2 gap-3 flex-col rounded-xl'>

                {/* <div className='flex items-center justify-center w-full flex-col gap-2 bg-[#0F0F0F] px-5 py-7 rounded-xl'> */}
                <div className='flex items-center justify-center w-full flex-col gap-2 bg-newThemeColor px-5 py-7 rounded-xl'>

                    <div className='flex items-center justify-between w-full mb-1'>

                        <span className='text-newThemeColor2 text-lg md:text-xl font-normal md:font-medium content-font'>Your Staked Amount</span>
                        <span className='text-newThemeColor2 text-lg md:text-xl font-normal md:font-medium content-font'>{totalStakedAmount ?? 0} {balance?.symbol}</span>

                    </div>

                    <div className='h-[1px] w-full bg-slate-700'></div>


                    <div className='flex items-center justify-between w-full mb-1'>

                        <span className='text-newThemeColor2 text-lg md:text-xl font-normal md:font-medium content-font'>Your Rewards</span>
                        <span className='text-newThemeColor2 text-lg md:text-xl font-normal md:font-medium content-font'>{rewardAmount ?? 0} {balance?.symbol}</span>

                    </div>

                    <div className='h-[1px] w-full bg-slate-700'></div>

                    <div className='flex items-center justify-between w-full mb-1'>

                        <span className='text-newThemeColor2 text-lg md:text-xl font-normal md:font-medium content-font'>JNFTC In Wallet</span>
                        <span className='text-newThemeColor2 text-lg md:text-xl font-normal md:font-medium content-font'>{isFetched && (formatBalance(balance?.value ?? BigInt(0)))} {balance?.symbol}</span>

                    </div>


                </div>


            </div>

            <div className='flex items-center justify-center mb-2 mt-5'>

                <Button variant={"unstake"} size={"unstake"} onClick={() => unstakeTokens()} className='text-newThemeColor2 font-semibold' disabled={isUnstaking}>Unstake</Button>

                {/* <CustomGradientButton name='Unstake' size='lg' disabled={isUnstaking} className='h-[3rem] w-[10rem] hover:bg-transparent content-font' onClick={unstakeTokens} /> */}

            </div>


        </div>
    )
}

export default UnstakeModal;