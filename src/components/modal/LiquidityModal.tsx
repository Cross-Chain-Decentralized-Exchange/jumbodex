"use client"

import { addLiquidityToPair } from '@/constants/writeFunctions';
import React, { useEffect, useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';


import { getUserTokenBalance } from '@/constants/readFunctions';
import { liquidityConfig } from '@/utils/config/liquidityConfig';
import { errorMsg, formatBalance, successMsg } from '@/utils/utilities/utilities';
import { ethers } from 'ethers';
import { useAccount, useBalance } from 'wagmi';
import Combobox from '../ui/combobox';
import { DEX_CONTRACT, FACTORY_CONTRACT } from '@/utils/config/addressesConfig';
import { ContractFunctionExecutionError } from 'viem';

const LiquidityModal = (): React.JSX.Element => {

    const { address } = useAccount();
    const { data: balance, refetch } = useBalance({ address });


    const [tokenA, setTokenA] = useState<{ label: string, value: string } | null>(null);
    const [tokenB, setTokenB] = useState<{ label: string, value: string } | null>(null);

    const [tokenABalance, setTokenABalance] = useState<string>("");
    const [tokenBBalance, setTokenBBalance] = useState<string>("");

    const [tokenAAmount, setTokenAAmount] = useState<string>("");
    const [tokenBAmount, setTokenBAmount] = useState<string>("");

    const [isAddingLiquidity, setIsAddingLiquidity] = useState<boolean>(false);

    const addLiquidity = async (): Promise<void> => {

        try {


            if (!tokenAAmount || !tokenBAmount) {

                errorMsg("Please Provide All Data");

                return;

            }

            if (tokenA?.value?.toLowerCase() === tokenB?.value?.toLocaleLowerCase()) {

                errorMsg("Both Tokens Should Not Be Same");
                return;

            }

            setIsAddingLiquidity(true);

            const amountADesired = ethers.parseUnits(tokenAAmount!.toString(), 18);
            const amountBDesired = ethers.parseUnits(tokenBAmount!.toString(), 18);

            const reciept = await addLiquidityToPair(`0x${tokenA?.value.slice(2)}`, `0x${tokenB?.value?.slice(2)}`, amountADesired, amountBDesired, BigInt(0), BigInt(0), FACTORY_CONTRACT, address!, Math.floor(Date.now() / 1000) + 1200, DEX_CONTRACT);

            if (reciept!) {

                successMsg("Liquidity Has Been Added Successfully");

            } else {

                errorMsg("Failed To Add Liquidity");


            }

        } catch (error) {

            console.log(error);

            if (error instanceof ContractFunctionExecutionError) {

                const details = error?.cause;
                console.log("The details of error is", details?.message);

                if (details?.message?.includes("User rejected the request")) {

                    errorMsg("Bhai Tune Hi Reject Kri Hai Transaction");
                    return;

                }
            }

        } finally {

            setTokenAAmount("");
            setTokenBAmount("");

            setTokenA(null);
            setTokenB(null);

            setIsAddingLiquidity(false);

        }


    }

    useEffect(() => {

        const updateData = async (): Promise<void> => {

            try {


                if (tokenA && address) {

                    const userTokenABalance = await getUserTokenBalance(address, tokenA?.value);
                    setTokenABalance(formatBalance(userTokenABalance!));


                }

                if (tokenB && address) {

                    const userTokenBBalance = await getUserTokenBalance(address, tokenB?.value);

                    if (userTokenBBalance) {

                        setTokenBBalance(formatBalance(userTokenBBalance));

                    }

                }



            } catch (error) {

                console.log(error);

            }

        }

        updateData();

        refetch();

    }, [address, tokenA, tokenB])

    return (

        <div className="relative min-h-[24rem] md:min-h-[42rem] max-w-[30rem] md:max-w-[40rem] xl:min-h-[48rem] xl:max-w-[45rem] w-full rounded-[2rem] outline outline-8 outline-newThemeColor outline-offset-[10px] flex items-center justify-center gap-5 mx-5 flex-col py-3 md:py-10 px-10  bg-newThemeColor2">


            <div className='flex items-center justify-center gap-3 flex-col w-full'>

                <div className='flex justify-start w-full'>

                    <span className='text-2xl md:text-3xl text-newThemeColor font-bold p-6 content-font'>
                        Deposit Amount
                    </span>
                </div>
                <div className='flex items-center justify-between w-full p-6 content-font'>

                    <Combobox className='text-newThemeColor border-newThemeColor font-semibold border-2' itemData={liquidityConfig} selectedItem={tokenA} setSelectedItem={setTokenA} placeholder='Token' />

                    <div>

                        <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor font-medium ml-1'>Balance: </span>

                        <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor font-medium ml-1'>{tokenA ? tokenA?.label === "JNFTC" ? formatBalance(balance ? balance?.value : BigInt("")) : tokenABalance : "No Token"}</span>

                    </div>

                </div>
                <div className='flex items-end justify-end w-full flex-col bg-newThemeColor p-5 rounded-xl gap-3'>

                    <Input

                        className='max-w-[15rem] w-full h-[3rem] ml-5 mr-2 text-2xl bg-transparent text-newThemeColor2 border-2 border-newThemeColor2'
                        type='number'
                        value={tokenAAmount ?? ""}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTokenAAmount(e?.target?.value)}
                    />
                    <span className='text-2xl md:text-3xl text-newThemeColor2 font-medium cursor-pointer content-font' onClick={() => setTokenAAmount(tokenA?.label === "JNFTC" ? formatBalance(balance ? balance?.value : BigInt("")) : tokenABalance)}>Max</span>

                </div>

            </div>

            <div className='flex items-center justify-center gap-4 flex-col w-full'>

                <div className='flex items-center justify-between w-full p-6 content-font'>

                    <Combobox className='text-newThemeColor border-newThemeColor border-2 font-semibold' itemData={liquidityConfig} selectedItem={tokenB} setSelectedItem={setTokenB} placeholder='Token' />

                    <div>

                        <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor font-medium ml-1'>Balance: </span>

                        <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor font-medium'>{tokenB ? tokenB?.label === "JNFTC" ? formatBalance(balance ? balance?.value : BigInt("")) : tokenBBalance : "No Token"}</span>

                    </div>


                </div>
                <div className='flex justify-end items-end w-full flex-col gap-3 bg-newThemeColor p-5 rounded-xl'>

                    <Input

                        className='max-w-[15rem] w-full h-[3rem] ml-5 mr-2 text-2xl bg-transparent text-newThemeColor2 border-2 border-newThemeColor2'
                        type='number'
                        value={tokenBAmount ?? ""}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTokenBAmount(e?.target?.value)}
                    />

                    <span className='text-2xl md:text-3xl text-newThemeColor2 font-medium cursor-pointer' onClick={() => setTokenBAmount(tokenB?.label === "JNFTC" ? formatBalance(balance ? balance?.value : BigInt("")) : tokenBBalance)}>Max</span>

                </div>

            </div>


            <div className='flex items-center justify-center w-full py-2 gap-3 flex-col rounded-xl'>

                <div className='flex items-center justify-between w-full px-5 content-font'>
                    <span className='text-xl md:text-2xl text-newThemeColor font-semibold'>Fees</span>

                    <div className='flex items-center justify-center gap-2'>
                        <span className='text-newThemeColor text-xl md:text-2xl font-semibold'>0.2%</span>

                    </div>

                </div>


            </div>

            <div className='flex items-center justify-center mb-2 mt-5'>

                <Button variant={"liquidity"} size={"liquidity"} onClick={addLiquidity} className='text-newThemeColor2 font-semibold' disabled={isAddingLiquidity}>Add Liquidity</Button>


            </div>


        </div>
    )
}

export default LiquidityModal