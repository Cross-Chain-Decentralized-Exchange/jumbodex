"use client"

import { STAKING_CONTRACT_ADDRESS } from '@/utils/config/addressesConfig';
import { unStake } from '@/constants/writeFunctions';
import { UnstakeModalProps } from '@/types/types';
import { StakeABI } from '@/utils/config/ABIs/stake.abi';
import { errorMsg, formatBalance, successMsg } from '@/utils/utilities/utilities';
import { ethers } from 'ethers';
import React, { useEffect, useState } from 'react';
import { useAccount, useBalance } from 'wagmi';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { ContractFunctionExecutionError } from 'viem';


const UnstakeModal: React.FC<UnstakeModalProps> = ({ availableTokenAmount, setAvailableTokenAmount, lockedAmount, totalStakedAmount, rewardAmount }): React.JSX.Element => {

    const { address } = useAccount();
    const { data: balance, isFetched, refetch } = useBalance({ address: address });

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


            console.log(reciept);


        } catch (error) {

            console.log(error)

            if (error instanceof ContractFunctionExecutionError) {

                const details = error?.cause;
                console.log("The details of error is", details?.message);

                if (details?.message?.includes("User rejected the request")) {

                    errorMsg("Bhai Tune Hi Reject Kri Hai Transaction");
                    return;

                }
            }
        } finally {

            setIsUnstaking(false);
            setTokenAmount(Number(""));

            refetch()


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

        <div className="relative min-h-[37rem] md:min-h-[42rem] max-w-[30rem] md:max-w-[40rem] xl:min-h-[48rem] xl:max-w-[45rem] w-full rounded-[2rem] outline outline-8 outline-newThemeColor outline-offset-[10px] flex items-center justify-center gap-5 mx-5 flex-col p-10  bg-newThemeColor2">

            <div className='flex items-center justify-center gap-3 flex-col w-full'>

                <div className='flex justify-start w-full'>
                    <span className='text-2xl md:text-3xl text-newThemeColor font-semibold p-6 content-font'>
                        Unstaking Amount
                    </span>
                </div>
                <div className='flex items-center justify-between w-full px-6 py-3 content-font'>

                    <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor font-semibold'>JNFTC</span>


                    <div>

                        <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor font-medium mx-1'>Balance: </span>
                        <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor font-medium mx-1'>{isFetched && (formatBalance(balance?.value ?? BigInt(0)))}</span>

                    </div>

                </div>
                <div className='flex items-end justify-end w-full flex-col bg-newThemeColor p-5 rounded-xl gap-3'>

                    <Input
                        className='max-w-[15rem] w-full h-[3rem] ml-5 mr-2 text-2xl bg-transparent text-newThemeColor2 border-2 border-newThemeColor2'

                        type='number'
                        required={true}
                        value={tokenAmount}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTokenAmount(Number(e?.target?.value))} />
                    <span className='text-2xl text-newThemeColor2 font-medium content-font'>Max</span>

                </div>

            </div>

            <div className='flex justify-start w-full px-5 py-2'>

                <span className='text-2xl text-newThemeColor font-semibold'>Your Position</span>


            </div>


            <div className='flex items-center justify-center w-full py-2 gap-3 flex-col rounded-xl'>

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

            </div>


        </div>
    )
}

export default UnstakeModal;