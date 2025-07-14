"use client"

import React, { useEffect, useState } from 'react';

import { base_url, getTokenAmountOut, getTokenReserves, getUserTokenBalance } from '@/constants/readFunctions';
import Image from 'next/image';
import { FaAngleDown } from "react-icons/fa6";
import { useAccount, useBalance } from 'wagmi';
import { Input } from '../ui/input';
import SettingsModal from './SettingsModal';

import { getUserWJNFTCBalance } from '@/constants/readFunctions';
import { sendBackJNFTCToUser, swap } from '@/constants/writeFunctions';
import { SlippageConfig } from '@/utils/config/slippageConfig';
import { swapConfig } from '@/utils/config/swapConfig';
import wagmiConfig from '@/utils/config/wagmiConfig';
import { errorMsg, formatBalance, successMsg } from '@/utils/utilities/utilities';
import axios from 'axios';
import { ethers } from 'ethers';
import { CallExecutionError, ContractFunctionExecutionError, ExecutionRevertedError, type TransactionReceipt } from 'viem';
import { getTransaction } from "wagmi/actions";
import { Button } from '../ui/button';
import Combobox from '../ui/combobox';
import { WJNFTC_CONTRACT } from '@/utils/config/addressesConfig';






const SwapModal = (): React.JSX.Element => {

    const { address } = useAccount();
    const { data: balance, refetch } = useBalance({ address });
    const [showDetails, setShowDetails] = useState<boolean>(false);
    const [showSetings, setShowSettings] = useState<boolean>(false);

    const [amount, setAmount] = useState<string>("");
    const [amountOut, setAmountOut] = useState<string>("");

    const [tokenChange, setTokenChange] = useState<boolean>(false);

    const [tokenA, setTokenA] = useState<{ label: string, value: string } | null>(null);
    const [tokenB, setTokenB] = useState<{ label: string, value: string } | null>(null);

    const [tokenABalance, setTokenABalance] = useState<string>("");
    const [tokenBBalance, setTokenBBalance] = useState<string>("");

    const [showSlippage, setShowSlippage] = useState<boolean>(false);
    const [slippageValue, setSlippageValue] = useState<{ label: string, value: string } | null>({ label: "0.1%", value: "0.1" });

    const [isSwapping, setIsSwapping] = useState<boolean>(false);

    const [isNativeToken, setIsNativeToken] = useState<boolean>(false);
    const [receipt , setReceipt] = useState<object>();


    const addTransactionToDB = async (transactionHash: string, nonce: number): Promise<void> => {

        try {
            const url: string = `${base_url}/api/v1/jumbobridge/transactions`

            const body = {

                transactionHash: transactionHash,
                nonce: nonce,
                amount: amountOut,

            }

            const response = await axios.post(url, body);

            console.log("The repsonse getting ƒrom add transaction is", response?.data);


        } catch (error) {

            console.log(error);

        }

    }

    const updateTransactionStatusToDB = async (transactionHash: string, status: string): Promise<void> => {

        try {

            const url: string = `${base_url}/api/v1/jumbobridge/transactions/update`;

            const body = {

                transactionHash: transactionHash,
                status: status

            }
            const response = await axios.put(url, body);

            console.log("The response getting from update transaction is", response?.data);

        } catch (error) {

            console.log(error);

        }

    }

    const swapTokens = async (): Promise<void> => {

        try {

            if (!amount || !tokenA || !tokenB) {

                errorMsg("Please Provide All Information");

                return;

            }

            if (tokenA?.value?.toLowerCase() === tokenB?.value?.toLocaleLowerCase()) {

                errorMsg("Both Tokens Should Not Be Same");
                return;

            }

            setIsSwapping(true);

            const amountIn = ethers.parseUnits(amount!.toString(), 18);

            if (!tokenChange) {

                if (!address || !slippageValue?.value) {

                    return;

                }

                const reciept: TransactionReceipt = await swap(address, amountIn, slippageValue?.value, [tokenA?.value, tokenB?.value]) as TransactionReceipt;

                setReceipt(reciept);
                const txHash = reciept?.transactionHash;

                const transactionReciept = await getTransaction(wagmiConfig, { hash: txHash });

                await addTransactionToDB(txHash, transactionReciept?.nonce);


                if (reciept?.status === "success") {

                    await updateTransactionStatusToDB(txHash, reciept?.status);

                    successMsg("Tokens Swaped Successfully");

                } else {

                    await updateTransactionStatusToDB(txHash, "failed");

                    errorMsg("Failed To Swap Tokens");

                }

            } else {


                if (!address || !slippageValue?.value) {

                    return;

                }
                const reciept: TransactionReceipt = await swap(address!, amountIn, slippageValue?.value, [`${tokenB?.value}`, `${tokenA?.value}`]) as TransactionReceipt;

                const txHash = reciept?.transactionHash;

                const transactionReciept = await getTransaction(wagmiConfig, { hash: txHash });

                await addTransactionToDB(txHash, transactionReciept?.nonce);

                if (reciept?.status === "success") {

                    await updateTransactionStatusToDB(txHash, reciept?.status);

                    successMsg("Tokens Swaped Successfully");


                } else {

                    await updateTransactionStatusToDB(txHash, "failed");

                    errorMsg("Failed To Swap Tokens");

                }


            }


        } catch (error) {

            console.log(error);

            if(error instanceof ContractFunctionExecutionError){

                    const details = error?.cause;
                    console.log("The details of error is", details?.message);

                    if(details?.message?.includes("User rejected the request")){

                        errorMsg("Bhai Tune Hi Reject Kri Hai Transaction");
                        return;

                    }


            }else if (error instanceof CallExecutionError) {

                const cause = error?.cause;
                if (cause instanceof ExecutionRevertedError) {

                    const details = cause?.details;

                    // console.log("The details of error is", details);

                    if (details?.includes("DEX: INSUFFICIENT_OUTPUT_AMOUNT")) {

                        errorMsg("Trade Traffic Is High,Please Try Again By Increasing Slippage");

                        if (tokenA?.value === WJNFTC_CONTRACT || tokenB?.value === WJNFTC_CONTRACT) {

                            const userBalance = await getUserWJNFTCBalance(address!);

                            if(userBalance && Number(userBalance) > 0){

                                await sendBackJNFTCToUser(userBalance);
                                return;

                            }


                        }


                    }

                }

            }

        } finally {

            setIsSwapping(false);
            setAmount("");
            setTokenA(null);
            setTokenB(null);
            setSlippageValue({ label: "0.1%", value: "0.1" })

        }

    }

    useEffect(() => {

        const updateData = async () => {

            try {

                if (tokenA) {

                    const userTokenABalance = await getUserTokenBalance(address!, tokenA!.value);
                    setTokenABalance(formatBalance(userTokenABalance!));
                }

                if (tokenB) {

                    const userTokenBBalance = await getUserTokenBalance(address!, tokenB!.value);
                    setTokenBBalance(formatBalance(userTokenBBalance!));

                }


            } catch (error) {

                console.log(error);

            }

        }

            updateData();
            refetch();


    }, [address, tokenChange, balance?.value, tokenA, tokenB, receipt])

    useEffect(() => {

        const calculateAmountOut = async (): Promise<void> => {

            try {

                if (!amount || !tokenA || !tokenB) return;

                const amountIn = ethers.parseUnits(amount?.toString() ?? "0", 18);

                if (!tokenChange) {

                    const reserves = await getTokenReserves(`0x${tokenA?.value.slice(2)}`, `0x${tokenB?.value.slice(2)}`);

                    const amountOutMin = await getTokenAmountOut(amountIn, reserves[0], reserves[1]);

                    const slippageString = slippageValue?.value ?? "0";
                    const slippageScaled = Math.round(parseFloat(slippageString) * 100);
                    const slippageBigInt = BigInt(slippageScaled);

                    if (!amountOutMin) {

                        return;
                    }

                    const amountOut: bigint = (amountOutMin * (BigInt(10000) - slippageBigInt) / BigInt(10000)) as bigint;

                    console.log(amountOut);

                    const amountOutFormatted = ethers.formatUnits(amountOut?.toString() ?? "0", 18);

                    setAmountOut(amountOutFormatted!.toString());

                } else {


                    const reserves = await getTokenReserves(`0x${tokenB?.value.slice(2)}`, `0x${tokenA?.value.slice(2)}`);

                    const amountOutMin = await getTokenAmountOut(amountIn, reserves[0], reserves[1]);


                    const slippageString = slippageValue?.value ?? "0";
                    const slippageScaled = Math.round(parseFloat(slippageString) * 100);
                    const slippageBigInt = BigInt(slippageScaled);

                    if (!amountOutMin) {

                        return;

                    }

                    const amountOut: bigint = amountOutMin * (BigInt(10000) - slippageBigInt) / BigInt(10000);

                    console.log(amountOut);

                    const fomattedAmountOut = ethers.formatUnits(amountOut?.toString() ?? "0", 18);


                    setAmountOut(fomattedAmountOut!.toString());


                }

            } catch (error) {

                console.log(error);

            }



        }

        const checkIsNative = async (): Promise<void> => {

            try {

                if (tokenChange) {

                    const tokenObj = swapConfig?.find((token) => token?.value === tokenA?.value);

                    if (tokenObj) {

                        setIsNativeToken(tokenObj?.isNative!);

                    }


                } else {

                    const tokenObj = swapConfig?.find((token) => token?.value === tokenB?.value);

                    if (tokenObj) {

                        setIsNativeToken(tokenObj?.isNative!);

                    }


                }



            } catch (error) {

                console.log(error);

            }

        }

        calculateAmountOut();

        checkIsNative();


    }, [amount, tokenChange, tokenA, tokenB, slippageValue])



    return (

        <div className="relative min-h-[34rem] md:min-h-[42rem] max-w-[30rem] md:max-w-[40rem] xl:min-h-[48rem] xl:max-w-[45rem] w-full rounded-[2rem] outline outline-8 outline-newThemeColor outline-offset-[10px] flex items-center justify-center gap-5 mx-5 flex-col p-10  bg-newThemeColor2">

            {

                showSetings &&


                <div className='absolute z-10'>

                    <SettingsModal

                        setShowSettings={setShowSettings}

                    />

                </div>


            }

            <div className='flex items-center justify-center gap-7 flex-col w-full bg-newThemeColor p-5 rounded-xl content-font'>

                <div className='flex justify-start w-full'>
                    <span className='text-2xl text-newThemeColor2 font-semibold'>
                        From
                    </span>
                </div>
                <div className='flex items-center justify-between w-full'>

                    {

                        tokenChange ?

                            <Combobox itemData={swapConfig} selectedItem={tokenB} setSelectedItem={setTokenB} placeholder='Token' className='text-newThemeColor2 border-newThemeColor2 font-semibold border-2'/>
                            :
                            <Combobox itemData={swapConfig} selectedItem={tokenA} setSelectedItem={setTokenA} placeholder='Token' className='text-newThemeColor2 border-newThemeColor2 font-semibold border-2'/>
                    }

                    <Input
                        className='max-w-[15rem] w-full h-[3rem] ml-5 mr-2 text-2xl bg-transparent text-newThemeColor2 border-2 border-newThemeColor2'
                        value={amount ? amount : ""}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAmount(e.target.value)}
                        type='number'
                        required={true}
                    />


                </div>
                <div className='flex items-center justify-between w-full'>

                    <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor2 font-medium mx-1'>Balance</span>

                    {

                        tokenChange ?

                            <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor2 mx-1 font-medium'>{tokenB ? tokenB?.label === "JNFTC" ? `${formatBalance(balance ? balance?.value : BigInt(""))} ${balance?.symbol}` : `${tokenBBalance} ${tokenB?.label}` : "No Token"}</span>

                            :

                            <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor2 mx-1 font-medium'>{tokenA ? tokenA?.label === "JNFTC" ? `${formatBalance(balance ? balance?.value : BigInt(""))} ${balance?.symbol}` : `${tokenABalance} ${tokenA?.label}` : "No Token"}</span>

                    }

                </div>

            </div>

            <div className='absolute flex items-center justify-center top-[152px]'>


                <Image
                    src={"/assets/SwapPage/SwapIcon.png"}
                    height={33}
                    width={33}
                    alt='swap'
                    className='bg-white rounded-full p-1 cursor-pointer'
                    onClick={() => setTokenChange(!tokenChange)}

                />

            </div>


            <div className='flex items-center justify-center gap-7 flex-col w-full bg-newThemeColor p-5 rounded-xl content-font'>

                <div className='flex justify-start w-full'>
                    <span className='text-2xl text-newThemeColor2 font-semibold'>
                        To
                    </span>
                </div>
                <div className='flex items-center justify-between w-full'>

                    {
                        tokenChange ?

                            <Combobox itemData={swapConfig} selectedItem={tokenA} setSelectedItem={setTokenA} placeholder='Token' className='text-newThemeColor2 border-newThemeColor2 font-semibold border-2'/>

                            :

                            <Combobox itemData={swapConfig} selectedItem={tokenB} setSelectedItem={setTokenB} placeholder='Token' className='text-newThemeColor2 border-newThemeColor2 font-semibold border-2'/>

                    }
                    <Input
                        className='max-w-[15rem] w-full h-[3rem] ml-5 mr-2 text-2xl bg-transparent text-newThemeColor2 border-2 border-newThemeColor2'
                        readOnly={true}
                        value={amount ? amountOut : ""}
  
                    />

                </div>
                <div className='flex items-center justify-between w-full'>

                    <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor2 font-medium mx-1'>Balance</span>
                    {

                        tokenChange ?

                            <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor2 font-medium mx-1'>{tokenA ? tokenA?.label === "JNFTC" ? `${formatBalance(balance ? balance?.value : BigInt(""))} ${balance?.symbol}` : `${tokenABalance} ${tokenA?.label}` : "No Token"}</span>

                            :
                            <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor2 font-medium mx-1'>{tokenB ? tokenB?.label === "JNFTC" ? `${formatBalance(balance ? balance?.value : BigInt(""))} ${balance?.symbol}` : `${tokenBBalance} ${tokenB?.label}` : "No Token"}</span>

                    }


                </div>

            </div>

            <div className='flex items-center justify-center w-full px-5 py-2 gap-3 bg-newThemeColor flex-col rounded-xl'>

                <div className='flex items-center justify-between w-full content-font'>

                    <span className='text-lg md:text-xl text-newThemeColor2 font-medium'>Slippage Tolerance</span>

                    <div className='flex items-center justify-between gap-2'>

                        <span className='text-newThemeColor2 text-lg font-semibold'>{slippageValue?.label ?? "0.1%"}</span>
                        <span><FaAngleDown className={`text-newThemeColor2 cursor-pointer ${showSlippage ? "transition transform duration-150 ease-in rotate-180" : "transition transform ease-out duration-300 rotate-0"}`} size={20} onClick={() => setShowSlippage(!showSlippage)} /></span>

                    </div>

                </div>

                {

                    showSlippage &&


                    <div className='flex justify-start w-full'>

                        <Combobox selectedItem={slippageValue} setSelectedItem={setSlippageValue} placeholder='Slippage' itemData={SlippageConfig} className='text-newThemeColor2 border-newThemeColor2 font-semibold border-2'/>

                    </div>


                }


            </div>


            <div className='flex items-center justify-center w-full px-5 py-2 gap-3 bg-newThemeColor flex-col rounded-xl'>

                <div className='flex items-center justify-between w-full content-font'>

                    <span className='text-lg md:text-xl text-newThemeColor2 font-medium'>Swap Details</span>
                    <span><FaAngleDown className={`text-newThemeColor2 cursor-pointer ${showDetails ? "transition transform duration-150 ease-in rotate-180" : "transition transform ease-out duration-300 rotate-0"}`} size={20} onClick={() => setShowDetails(!showDetails)} /></span>

                </div>

                {

                    showDetails &&
                    (<div className='flex items-center justify-center w-full flex-col gap-2'>
                        <div className='flex items-center justify-between w-full content-font'>

                            <span className='text-newThemeColor2 text-base md:text-lg font-normal'>Minimum Receive</span>
                            <span className='text-newThemeColor2 text-base md:text-lg font-normal'>{amount && amountOut ? amountOut?.slice(0, (amountOut?.indexOf(".") + 8)) : "calculating..."} {amount && amountOut && (tokenChange ? tokenA?.label : tokenB?.label)}</span>

                        </div>

                    </div>)

                }


            </div>


            <div className='flex items-center justify-center my-2'>

                <Button variant={"swap"} size={"swap"} onClick={swapTokens} className='text-newThemeColor2 font-semibold' disabled={isSwapping}>{isNativeToken ? 'Swap' : "Cross Chain Swap"}</Button>

            </div>


        </div>
       
    )


}

export default SwapModal