"use client"

import React, { useEffect, useState } from 'react'

import { FaAngleDown } from "react-icons/fa6";
import Image from 'next/image';
import { Input } from '../ui/input';
import SettingsModal from './SettingsModal';
import { useAccount, useBalance } from 'wagmi';
import { base_url, base_url_transaction, DEX_CONTRACT, FACTORY_CONTRACT, getTokenAmountOut, getTokenReserves, getUserTokenBalance, getUserWftBalance, WFT_CONTRACT, WJNFTC_CONTRACT } from '@/constants/readFunctions';

import { sendBackJNFTCToUser, swap } from '@/constants/writeFunctions';
import { getUserWJNFTCBalance } from '@/constants/readFunctions';
import { errorMsg, formatBalance, successMsg, warnMsg } from '@/utils/utilities/utilities';
import { ethers } from 'ethers';
import CustomGradientButton from '../shared/CustomGradientButton';
import Combobox from '../ui/combobox';
import { swapConfig } from '@/utils/config/swapConfig';
import { GiSettingsKnobs } from "react-icons/gi";
import { Button } from '../ui/button';
import { estimateGas } from 'wagmi/actions';
import wagmiConfig from '@/utils/config/wagmiConfig';
import { CallExecutionError, encodeFunctionData, ExecutionRevertedError } from 'viem';
import { DexABI } from '@/utils/config/ABIs/dex.abi';
import { SlippageConfig } from '@/utils/config/slippageConfig';
import { getWriteContractInstance } from '@/utils/utilities/getWriteContractInstance';
import { Erc20Abi } from '@/utils/config/ABIs/erc20.abi';
import axios from 'axios';
import { type TransactionReceipt } from 'viem';
import { getTransaction } from "wagmi/actions";






const SwapModal = (): React.JSX.Element => {

    const { address } = useAccount();
    const { data: balance, isFetched } = useBalance({ address });
    const [showDetails, setShowDetails] = useState<boolean>(false);
    const [showSetings, setShowSettings] = useState<boolean>(false);

    const [amount, setAmount] = useState<string>("");
    const [amountOut, setAmountOut] = useState<string>("");
    // const [usdtBalance , setUsdtBalance] = useState<string>();
    // const [wftBalance, setWftBalance] = useState<string>();
    const [tokenChange, setTokenChange] = useState<boolean>(false);

    const [tokenA, setTokenA] = useState<{ label: string, value: string } | null>(null);
    const [tokenB, setTokenB] = useState<{ label: string, value: string } | null>(null);

    const [tokenABalance, setTokenABalance] = useState<string>("");
    const [tokenBBalance, setTokenBBalance] = useState<string>("");

    const [showSlippage, setShowSlippage] = useState<boolean>(false);
    const [slippageValue, setSlippageValue] = useState<{ label: string, value: string } | null>({ label: "0.1%", value: "0.1" });

    const [isSwapping, setIsSwapping] = useState<boolean>(false);
    const [estimatedGas, setEstimatedGas] = useState<string>("");
    const [isNativeToken, setIsNativeToken] = useState<boolean>(false);


    const addTransactionToDB = async (transactionHash: string, nonce: number): Promise<void> => {

        try {

            // let url: string = `${base_url_transaction}/transactions`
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

            // let url: string =  `${base_url_transaction}/transactions/update`;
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

                // const reciept = await swap(address!, amountIn!, [WJNFTC_CONTRACT, USDT_CONTRACT]);
                // const reciept = await swap(address!, amountIn!, [WJNFTC_CONTRACT, WFT_CONTRACT]);

                if (!address || !slippageValue?.value) {

                    return;

                }

                const reciept: TransactionReceipt = await swap(address, amountIn, slippageValue?.value, [tokenA?.value, tokenB?.value]) as TransactionReceipt;

                const txHash = reciept?.transactionHash;

                const transactionReciept = await getTransaction(wagmiConfig, { hash: txHash });

                await addTransactionToDB(txHash, transactionReciept?.nonce);


                if (reciept?.status === "success") {

                    await updateTransactionStatusToDB(txHash, reciept?.status);

                    successMsg("Tokens Swaped Successfully");


                    // setAmount("");

                    // setTokenA(null);
                    // setTokenB(null);
                    // setSlippageValue("0.1%")

                } else {

                    await updateTransactionStatusToDB(txHash, "failed");

                    errorMsg("Failed To Swap Tokens");




                    // setAmount("");

                    // setTokenA(null);
                    // setTokenB(null);
                    // setSlippageValue("0.1%");

                }

            } else {

                // const reciept = await swap(address!, amountIn!, [`${USDT_CONTRACT}`, `${WJNFTC_CONTRACT}`]);
                // const reciept = await swap(address!, amountIn!, [`${WFT_CONTRACT}`, `${WJNFTC_CONTRACT}`]);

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


                    // setAmount("");

                    // setTokenA(null);
                    // setTokenB(null);
                    // setSlippageValue("0.1%");

                } else {

                    await updateTransactionStatusToDB(txHash, "failed");

                    errorMsg("Failed To Swap Tokens");


                    // setAmount("");

                    // setTokenA(null);
                    // setTokenB(null);
                    // setSlippageValue("0.1%")

                }


            }


        } catch (error) {

            console.log(error);

            if (error instanceof CallExecutionError) {

                const cause = error?.cause;
                if (cause instanceof ExecutionRevertedError) {

                    const details = cause?.details;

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

    }, [address, tokenChange, balance?.value, tokenA, tokenB])

    useEffect(() => {

        const calculateAmountOut = async (): Promise<void> => {

            try {

                if (!amount || !tokenA || !tokenB) return;

                const amountIn = ethers.parseUnits(amount?.toString() ?? "0", 18);

                if (!tokenChange) {

                    const reserves = await getTokenReserves(`0x${tokenA?.value.slice(2)}`, `0x${tokenB?.value.slice(2)}`);
                    // const reserves = await getTokenReserves(`0x${tokenA?.label === "JNFTC" ? WJNFTC_CONTRACT.slice(2) : `${tokenA?.value.slice(2)}`}`, `0x${tokenB?.label === "JNFTC" ? WJNFTC_CONTRACT?.slice(2) : tokenB?.value.slice(2)}`);

                    const amountOutMin = await getTokenAmountOut(amountIn, reserves[0], reserves[1]);
                    // const amountOut: bigint = BigInt((Number(amountOutMin) - (Number(amountOutMin) * Number(slippageValue?.replace("%",""))/100)));

                    const slippageString = slippageValue?.value ?? "0";
                    const slippageScaled = Math.round(parseFloat(slippageString) * 100);
                    const slippageBigInt = BigInt(slippageScaled);

                    if (!amountOutMin) {

                        return;
                    }

                    const amountOut: bigint = (amountOutMin * (BigInt(10000) - slippageBigInt) / BigInt(10000)) as bigint;


                    // const amountOut: bigint = BigInt((Number(amountOutMin) - (Number(amountOutMin) * Number(slippageValue?.value) / 100)));


                    console.log(amountOut);

                    const amountOutFormatted = ethers.formatUnits(amountOut?.toString() ?? "0", 18);

                    setAmountOut(amountOutFormatted!.toString());

                } else {


                    const reserves = await getTokenReserves(`0x${tokenB?.value.slice(2)}`, `0x${tokenA?.value.slice(2)}`);
                    // const reserves = await getTokenReserves(`0x${tokenB?.label === "JNFTC" ? WJNFTC_CONTRACT.slice(2) : `${tokenB?.value.slice(2)}`}`, `0x${tokenA?.label === "JNFTC" ? WJNFTC_CONTRACT?.slice(2) : tokenA?.value.slice(2)}`);

                    const amountOutMin = await getTokenAmountOut(amountIn, reserves[0], reserves[1]);

                    // const amountOut: bigint = BigInt((Number(amountOutMin) - (Number(amountOutMin) * Number(slippageValue?.replace("%",""))/100)));

                    const slippageString = slippageValue?.value ?? "0";
                    const slippageScaled = Math.round(parseFloat(slippageString) * 100);
                    const slippageBigInt = BigInt(slippageScaled);

                    if (!amountOutMin) {

                        return;

                    }

                    const amountOut: bigint = amountOutMin * (BigInt(10000) - slippageBigInt) / BigInt(10000);

                    // const amountOut: bigint = BigInt((Number(amountOutMin) - (Number(amountOutMin) * Number(slippageValue?.value) / 100)));

                    console.log(amountOut);

                    const fomattedAmountOut = ethers.formatUnits(amountOut?.toString() ?? "0", 18);


                    setAmountOut(fomattedAmountOut!.toString());


                }

            } catch (error) {

                console.log(error);

            }



        }

        // const calculateEstimateGas = async(): Promise<void> => {

        //     try {

        //         const amountIn = ethers.parseUnits(amount?.toString(), 18);

        //         // const tokenApproval = await getWriteContractInstance(`0x${tokenA?.value.slice(2)}` , "approve", Erc20Abi as [], [DEX_CONTRACT, amountIn]);

        //         const estimatedGas =  await estimateGas(wagmiConfig, {

        //             to: DEX_CONTRACT,
        //             data: encodeFunctionData({abi: DexABI , functionName: "swapExactTokensForTokens", args:[amountIn, amountOut, [tokenA?.value, tokenB?.value], address, Math.floor(Date.now() / 1000) + 180 , FACTORY_CONTRACT]})

        //         })

        //         console.log("The estimated gas we are getting is", estimatedGas);

        //         setEstimatedGas(estimatedGas?.toString());

        //     } catch (error) {

        //         console.log(error);

        //     }

        // }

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

        // calculateEstimateGas();

        checkIsNative();


    }, [amount, tokenChange, tokenA, tokenB, slippageValue])



    return (

        // <div className="relative min-h-[42rem] max-w-[40rem] w-full rounded-[2rem] border-2 shadow-[0_0_0_4px_white] flex items-center justify-center gap-5 mx-5 flex-col p-10  bg-[#B7C3FF]">
        <div className="relative min-h-[34rem] md:min-h-[42rem] max-w-[30rem] md:max-w-[40rem] xl:min-h-[48rem] xl:max-w-[45rem] w-full rounded-[2rem] outline outline-8 outline-newThemeColor outline-offset-[10px] flex items-center justify-center gap-5 mx-5 flex-col p-10  bg-newThemeColor2">

            {

                showSetings &&


                <div className='absolute z-10'>

                    <SettingsModal

                        setShowSettings={setShowSettings}

                    />

                </div>


            }


            {/* <div className='flex justify-end w-full px-1'>
                <GiSettingsKnobs className='rotate-90 cursor-pointer text-white' size={20} onClick={() => setShowSettings(true)} />
            </div> */}

            {/* <div className='flex items-center justify-center gap-7 flex-col w-full bg-[#0F0F0F] p-5 rounded-xl content-font'> */}
            <div className='flex items-center justify-center gap-7 flex-col w-full bg-newThemeColor p-5 rounded-xl content-font'>

                <div className='flex justify-start w-full'>
                    <span className='text-2xl text-newThemeColor2 font-semibold'>
                        From
                    </span>
                </div>
                <div className='flex items-center justify-between w-full'>

                    {/* <span className='text-2xl text-newThemeColor2 font-semibold'>{tokenChange ? "WFT" : "JNFTC"}</span> */}

                    {

                        tokenChange ?

                            <Combobox itemData={swapConfig} selectedItem={tokenB} setSelectedItem={setTokenB} placeholder='Token' className='text-newThemeColor2 border-newThemeColor2'/>
                            :
                            <Combobox itemData={swapConfig} selectedItem={tokenA} setSelectedItem={setTokenA} placeholder='Token' className='text-newThemeColor2 border-newThemeColor2'/>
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
                    {/* <span className='text-2xl text-newThemeColor2 font-medium'>{tokenChange ? isFetched && (`${usdtBalance} USDT`) : isFetched && `${(formatBalance(balance?.value!))} ${balance?.symbol}`}</span> */}
                    {/* <span className='text-2xl text-newThemeColor2 font-medium'>{tokenChange ? isFetched && (`${wftBalance} WFT`) : isFetched && `${(formatBalance(balance?.value ?? BigInt(0)))} ${balance?.symbol}`}</span> */}
                    {/* <span className='text-2xl text-newThemeColor2 font-medium'>{tokenA ? tokenA?.label === "JNFTC" ? `${formatBalance(balance?.value!)} ${balance?.symbol}` : `${tokenABalance} ${tokenA?.label}` : "No Token"}</span> */}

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

                    // src={"/assets/SwapPage/SwapIcon.svg"}
                    src={"/assets/SwapPage/SwapIcon.png"}
                    height={33}
                    width={33}
                    alt='swap'
                    className='bg-white rounded-full p-1 cursor-pointer'
                    onClick={() => setTokenChange(!tokenChange)}

                />

            </div>


            {/* <div className='flex items-center justify-center gap-7 flex-col w-full bg-[#0F0F0F] p-5 rounded-xl content-font'> */}
            <div className='flex items-center justify-center gap-7 flex-col w-full bg-newThemeColor p-5 rounded-xl content-font'>

                <div className='flex justify-start w-full'>
                    <span className='text-2xl text-newThemeColor2 font-semibold'>
                        To
                    </span>
                </div>
                <div className='flex items-center justify-between w-full'>

                    {/* <span className='text-2xl text-newThemeColor2 font-semibold'>{tokenChange ? "JNFTC" : "USDT"}</span> */}
                    {/* <span className='text-2xl text-newThemeColor2 font-semibold'>{tokenChange ? "JNFTC" : "WFT"}</span> */}
                    {
                        tokenChange ?

                            <Combobox itemData={swapConfig} selectedItem={tokenA} setSelectedItem={setTokenA} placeholder='Token' className='text-newThemeColor2 border-newThemeColor2'/>

                            :

                            <Combobox itemData={swapConfig} selectedItem={tokenB} setSelectedItem={setTokenB} placeholder='Token' className='text-newThemeColor2 border-newThemeColor2'/>

                    }
                    <Input
                        className='max-w-[15rem] w-full h-[3rem] ml-5 mr-2 text-2xl bg-transparent text-newThemeColor2 border-2 border-newThemeColor2'
                        readOnly={true}
                        value={amount ? amountOut : ""}
                    // type='number'
                    // required={true}

                    />

                </div>
                <div className='flex items-center justify-between w-full'>

                    <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor2 font-medium mx-1'>Balance</span>
                    {/* <span className='text-2xl text-newThemeColor2 font-medium'>{tokenChange ? isFetched && `${formatBalance(balance?.value ?? BigInt(0))} ${balance?.symbol}` : isFetched && (`${wftBalance} WFT`)}</span> */}
                    {

                        tokenChange ?

                            <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor2 font-medium mx-1'>{tokenA ? tokenA?.label === "JNFTC" ? `${formatBalance(balance ? balance?.value : BigInt(""))} ${balance?.symbol}` : `${tokenABalance} ${tokenA?.label}` : "No Token"}</span>

                            :
                            <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor2 font-medium mx-1'>{tokenB ? tokenB?.label === "JNFTC" ? `${formatBalance(balance ? balance?.value : BigInt(""))} ${balance?.symbol}` : `${tokenBBalance} ${tokenB?.label}` : "No Token"}</span>

                    }


                </div>

            </div>

            {/* <div className='flex items-center justify-center w-full px-5 py-2 gap-3 bg-[#0F0F0F] flex-col rounded-xl'> */}
            <div className='flex items-center justify-center w-full px-5 py-2 gap-3 bg-newThemeColor flex-col rounded-xl'>

                <div className='flex items-center justify-between w-full content-font'>


                    {/* <span className='text-xl text-newThemeColor2 font-medium'>1JNFTC = $30 USDT</span> */}
                    <span className='text-lg md:text-xl text-newThemeColor2 font-medium'>Slippage Tolerance</span>

                    <div className='flex items-center justify-between gap-2'>

                        <span className='text-newThemeColor2 text-lg font-semibold'>{slippageValue?.label ?? "0.1%"}</span>
                        <span><FaAngleDown className={`text-newThemeColor2 cursor-pointer ${showSlippage ? "transition transform duration-150 ease-in rotate-180" : "transition transform ease-out duration-300 rotate-0"}`} size={20} onClick={() => setShowSlippage(!showSlippage)} /></span>

                    </div>

                </div>

                {

                    showSlippage &&

                    // (<div className='flex justify-start flex-row gap-2 w-full'>


                    //     <Button variant={"custom2"} size={"custom2"} className='text-newThemeColor2 font-bold' onClick={() => setSlippageValue("0.10%")}>0.10%</Button>
                    //     <Button variant={"custom2"} size={"custom2"} className='text-newThemeColor2 font-bold' onClick={() => setSlippageValue("0.50%")}>0.50%</Button>
                    //     <Button variant={"custom2"} size={"custom2"} className='text-newThemeColor2 font-bold' onClick={() => setSlippageValue("1.00%")}>1.00%</Button>

                    // </div>)

                    <div className='flex justify-start w-full'>

                        <Combobox selectedItem={slippageValue} setSelectedItem={setSlippageValue} placeholder='Slippage' itemData={SlippageConfig} className='text-newThemeColor2 border-newThemeColor2'/>

                    </div>


                }


            </div>


            {/* <div className='flex items-center justify-center w-full px-5 py-2 gap-3 bg-[#0F0F0F] flex-col rounded-xl'> */}
            <div className='flex items-center justify-center w-full px-5 py-2 gap-3 bg-newThemeColor flex-col rounded-xl'>

                <div className='flex items-center justify-between w-full content-font'>


                    {/* <span className='text-xl text-newThemeColor2 font-medium'>1JNFTC = $30 USDT</span> */}
                    <span className='text-lg md:text-xl text-newThemeColor2 font-medium'>Swap Details</span>
                    <span><FaAngleDown className={`text-newThemeColor2 cursor-pointer ${showDetails ? "transition transform duration-150 ease-in rotate-180" : "transition transform ease-out duration-300 rotate-0"}`} size={20} onClick={() => setShowDetails(!showDetails)} /></span>

                </div>

                {

                    showDetails &&
                    (<div className='flex items-center justify-center w-full flex-col gap-2'>

                        {/* <div className='flex items-center justify-between w-full'>

                            <span className='text-newThemeColor2 text-lg font-normal'>Slippage Tolerance</span>
                            <span className='text-newThemeColor2 text-lg font-normal'>0.5%</span>

                        </div> */}
                        <div className='flex items-center justify-between w-full content-font'>

                            <span className='text-newThemeColor2 text-base md:text-lg font-normal'>Minimum Receive</span>
                            <span className='text-newThemeColor2 text-base md:text-lg font-normal'>{amount && amountOut ? amountOut?.slice(0, (amountOut?.indexOf(".") + 8)) : "calculating..."} {amount && amountOut && (tokenChange ? tokenA?.label : tokenB?.label)}</span>

                        </div>
                        {/* 
                        <div className='flex items-center justify-between w-full content-font'>

                            <span className='text-newThemeColor2 text-lg font-normal'>Estimated Gas</span>
                            <span className='text-newThemeColor2 text-lg font-normal'>{amount && amountOut ? estimatedGas : "0"}</span>

                        </div> */}
                        {/* <div className='flex items-center justify-between w-full content-font'>

                            <span className='text-newThemeColor2 text-lg font-normal'>Network Fee</span>
                            <span className='text-newThemeColor2 text-lg font-normal'>0.7545JNFTC</span>

                        </div> */}


                    </div>)

                }


            </div>


            <div className='flex items-center justify-center my-2'>

                <Button variant={"swap"} size={"swap"} onClick={swapTokens} className='text-newThemeColor2 font-semibold' disabled={isSwapping}>{isNativeToken ? 'Swap' : "Cross Chain Swap"}</Button>

                {/* <CustomGradientButton name={isNativeToken ? 'Swap' : "Cross Chain Swap"} size='lg' className='h-[3rem] w-[12rem] hover:bg-transparent content-font' onClick={swapTokens} disabled={isSwapping} /> */}

            </div>


        </div>



       
    )


    // return (
    //     <div className="relative min-h-[37rem] max-w-[35rem] w-full rounded-2xl flex items-center justify-center gap-5 flex-col px-6 py-4 shadow-custom">

    //         {

    //             showSetings &&


    //             <div className='absolute z-10'>

    //                 <SettingsModal

    //                     setShowSettings={setShowSettings}

    //                 />

    //             </div>


    //         }


    //         {/* <div className='flex justify-end w-full px-1'>
    //             <GiSettingsKnobs className='rotate-90 cursor-pointer text-white' size={20} onClick={() => setShowSettings(true)} />
    //         </div> */}

    //         <div className='flex items-center justify-center gap-7 flex-col w-full bg-[#0F0F0F] p-5 rounded-xl content-font'>

    //             <div className='flex justify-start w-full'>
    //                 <span className='text-2xl text-newThemeColor2 font-semibold'>
    //                     From
    //                 </span>
    //             </div>
    //             <div className='flex items-center justify-between w-full'>

    //                 {/* <span className='text-2xl text-newThemeColor2 font-semibold'>{tokenChange ? "WFT" : "JNFTC"}</span> */}

    //                 {

    //                     tokenChange ?

    //                         <Combobox itemData={swapConfig} selectedItem={tokenB} setSelectedItem={setTokenB} placeholder='Token' />
    //                         :
    //                         <Combobox itemData={swapConfig} selectedItem={tokenA} setSelectedItem={setTokenA} placeholder='Token' />
    //                 }

    //                 <Input
    //                     className='w-[5rem] h-[2rem] bg-transparent text-newThemeColor2 border border-white'
    //                     value={amount ? amount : ""}
    //                     onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAmount(e.target.value)}
    //                     type='number'
    //                     required={true}
    //                 />


    //             </div>
    //             <div className='flex items-center justify-between w-full'>

    //                 <span className='text-2xl text-newThemeColor2 font-medium'>Balance</span>
    //                 {/* <span className='text-2xl text-newThemeColor2 font-medium'>{tokenChange ? isFetched && (`${usdtBalance} USDT`) : isFetched && `${(formatBalance(balance?.value!))} ${balance?.symbol}`}</span> */}
    //                 {/* <span className='text-2xl text-newThemeColor2 font-medium'>{tokenChange ? isFetched && (`${wftBalance} WFT`) : isFetched && `${(formatBalance(balance?.value ?? BigInt(0)))} ${balance?.symbol}`}</span> */}
    //                 {/* <span className='text-2xl text-newThemeColor2 font-medium'>{tokenA ? tokenA?.label === "JNFTC" ? `${formatBalance(balance?.value!)} ${balance?.symbol}` : `${tokenABalance} ${tokenA?.label}` : "No Token"}</span> */}

    //                 {

    //                     tokenChange ?

    //                         <span className='text-2xl text-newThemeColor2 font-medium'>{tokenB ? tokenB?.label === "JNFTC" ? `${formatBalance(balance ? balance?.value : BigInt(""))} ${balance?.symbol}` : `${tokenBBalance} ${tokenB?.label}` : "No Token"}</span>

    //                         :
    //                         <span className='text-2xl text-newThemeColor2 font-medium'>{tokenA ? tokenA?.label === "JNFTC" ? `${formatBalance(balance ? balance?.value : BigInt(""))} ${balance?.symbol}` : `${tokenABalance} ${tokenA?.label}` : "No Token"}</span>

    //                 }


    //             </div>

    //         </div>

    //         <div className='absolute flex items-center justify-center top-[123px]'>


    //             <Image

    //                 src={"/assets/SwapPage/SwapIcon.svg"}
    //                 height={25}
    //                 width={25}
    //                 alt='swap'
    //                 className='bg-white rounded-full p-1 cursor-pointer'
    //                 onClick={() => setTokenChange(!tokenChange)}

    //             />

    //         </div>


    //         <div className='flex items-center justify-center gap-7 flex-col w-full bg-[#0F0F0F] p-5 rounded-xl content-font'>

    //             <div className='flex justify-start w-full'>
    //                 <span className='text-2xl text-newThemeColor2 font-semibold'>
    //                     To
    //                 </span>
    //             </div>
    //             <div className='flex items-center justify-between w-full'>

    //                 {/* <span className='text-2xl text-newThemeColor2 font-semibold'>{tokenChange ? "JNFTC" : "USDT"}</span> */}
    //                 {/* <span className='text-2xl text-newThemeColor2 font-semibold'>{tokenChange ? "JNFTC" : "WFT"}</span> */}
    //                 {
    //                     tokenChange ?

    //                         <Combobox itemData={swapConfig} selectedItem={tokenA} setSelectedItem={setTokenA} placeholder='Token' />

    //                         :

    //                         <Combobox itemData={swapConfig} selectedItem={tokenB} setSelectedItem={setTokenB} placeholder='Token' />

    //                 }
    //                 <Input
    //                     className='w-[5rem] h-[2rem] bg-transparent text-newThemeColor2 border-none'
    //                     readOnly={true}
    //                     value={amount ? amountOut : ""}
    //                 // type='number'
    //                 // required={true}

    //                 />

    //             </div>
    //             <div className='flex items-center justify-between w-full'>

    //                 <span className='text-2xl text-newThemeColor2 font-medium'>Balance</span>
    //                 {/* <span className='text-2xl text-newThemeColor2 font-medium'>{tokenChange ? isFetched && `${formatBalance(balance?.value ?? BigInt(0))} ${balance?.symbol}` : isFetched && (`${wftBalance} WFT`)}</span> */}
    //                 {

    //                     tokenChange ?

    //                         <span className='text-2xl text-newThemeColor2 font-medium'>{tokenA ? tokenA?.label === "JNFTC" ? `${formatBalance(balance ? balance?.value : BigInt(""))} ${balance?.symbol}` : `${tokenABalance} ${tokenA?.label}` : "No Token"}</span>

    //                         :
    //                         <span className='text-2xl text-newThemeColor2 font-medium'>{tokenB ? tokenB?.label === "JNFTC" ? `${formatBalance(balance ? balance?.value : BigInt(""))} ${balance?.symbol}` : `${tokenBBalance} ${tokenB?.label}` : "No Token"}</span>

    //                 }


    //             </div>

    //         </div>

    //         <div className='flex items-center justify-center w-full px-5 py-2 gap-3 bg-[#0F0F0F] flex-col rounded-xl'>

    //             <div className='flex items-center justify-between w-full content-font'>


    //                 {/* <span className='text-xl text-newThemeColor2 font-medium'>1JNFTC = $30 USDT</span> */}
    //                 <span className='text-xl text-newThemeColor2 font-medium'>Slippage Tolerance</span>

    //                 <div className='flex items-center justify-between gap-2'>

    //                     <span className='text-newThemeColor2 text-lg font-semibold'>{slippageValue?.label ?? "0.1%"}</span>
    //                     <span><FaAngleDown className={`text-newThemeColor2 cursor-pointer ${showSlippage ? "transition transform duration-150 ease-in rotate-180" : "transition transform ease-out duration-300 rotate-0"}`} size={20} onClick={() => setShowSlippage(!showSlippage)} /></span>

    //                 </div>

    //             </div>

    //             {

    //                 showSlippage &&

    //                 // (<div className='flex justify-start flex-row gap-2 w-full'>


    //                 //     <Button variant={"custom2"} size={"custom2"} className='text-newThemeColor2 font-bold' onClick={() => setSlippageValue("0.10%")}>0.10%</Button>
    //                 //     <Button variant={"custom2"} size={"custom2"} className='text-newThemeColor2 font-bold' onClick={() => setSlippageValue("0.50%")}>0.50%</Button>
    //                 //     <Button variant={"custom2"} size={"custom2"} className='text-newThemeColor2 font-bold' onClick={() => setSlippageValue("1.00%")}>1.00%</Button>

    //                 // </div>)

    //                 <div className='flex justify-start w-full'>

    //                     <Combobox selectedItem={slippageValue} setSelectedItem={setSlippageValue} placeholder='Slippage' itemData={SlippageConfig} />

    //                 </div>


    //             }


    //         </div>


    //         <div className='flex items-center justify-center w-full px-5 py-2 gap-3 bg-[#0F0F0F] flex-col rounded-xl'>

    //             <div className='flex items-center justify-between w-full content-font'>


    //                 {/* <span className='text-xl text-newThemeColor2 font-medium'>1JNFTC = $30 USDT</span> */}
    //                 <span className='text-xl text-newThemeColor2 font-medium'>Swap Details</span>
    //                 <span><FaAngleDown className={`text-newThemeColor2 cursor-pointer ${showDetails ? "transition transform duration-150 ease-in rotate-180" : "transition transform ease-out duration-300 rotate-0"}`} size={20} onClick={() => setShowDetails(!showDetails)} /></span>

    //             </div>

    //             {

    //                 showDetails &&
    //                 (<div className='flex items-center justify-center w-full flex-col gap-2'>

    //                     {/* <div className='flex items-center justify-between w-full'>

    //                         <span className='text-newThemeColor2 text-lg font-normal'>Slippage Tolerance</span>
    //                         <span className='text-newThemeColor2 text-lg font-normal'>0.5%</span>

    //                     </div> */}
    //                     <div className='flex items-center justify-between w-full content-font'>

    //                         <span className='text-newThemeColor2 text-lg font-normal'>Minimum Receive</span>
    //                         <span className='text-newThemeColor2 text-lg font-normal'>{amount && amountOut ? amountOut : "calculating..."} {amount && amountOut && (tokenChange ? tokenA?.label : tokenB?.label)}</span>

    //                     </div>
    //                     {/* 
    //                     <div className='flex items-center justify-between w-full content-font'>

    //                         <span className='text-newThemeColor2 text-lg font-normal'>Estimated Gas</span>
    //                         <span className='text-newThemeColor2 text-lg font-normal'>{amount && amountOut ? estimatedGas : "0"}</span>

    //                     </div> */}
    //                     {/* <div className='flex items-center justify-between w-full content-font'>

    //                         <span className='text-newThemeColor2 text-lg font-normal'>Network Fee</span>
    //                         <span className='text-newThemeColor2 text-lg font-normal'>0.7545JNFTC</span>

    //                     </div> */}


    //                 </div>)

    //             }


    //         </div>


    //         <div className='flex items-center justify-center mb-2 mt-5'>

    //             {/* <Button variant={"custom"} size={"custom"} className='bg-[#7C35C5] border-none' onClick={swapTokens}>Swap</Button> */}

    //             <CustomGradientButton name={isNativeToken ? 'Swap' : "Cross Chain Swap"} size='lg' className='h-[3rem] w-[12rem] hover:bg-transparent content-font' onClick={swapTokens} disabled={isSwapping} />

    //         </div>


    //     </div>
    // )


}

export default SwapModal