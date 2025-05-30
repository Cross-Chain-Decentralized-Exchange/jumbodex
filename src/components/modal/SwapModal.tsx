"use client"

import React, { useEffect, useState } from 'react'

import { FaAngleDown } from "react-icons/fa6";
import Image from 'next/image';
import { Input } from '../ui/input';
import SettingsModal from './SettingsModal';
import { useAccount, useBalance } from 'wagmi';
import { getTokenAmountOut, getTokenReserves, getUserTokenBalance, getUserWftBalance, WFT_CONTRACT, WJNFTC_CONTRACT } from '@/constants/readFunctions';

import { swap } from '@/constants/writeFunctions';
import { errorMsg, formatBalance, successMsg } from '@/utils/utilities/utilities';
import { ethers } from 'ethers';
import CustomGradientButton from '../shared/CustomGradientButton';
import Combobox from '../ui/combobox';
import { swapConfig } from '@/utils/config/swapConfig';
import { GiSettingsKnobs } from "react-icons/gi";
import { Button } from '../ui/button';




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
    const [slippageValue, setSlippageValue] = useState<string>("0.10%");

    const [isSwapping , setIsSwapping] = useState<boolean>(false);

    const swapTokens = async (): Promise<void> => {

        try {

            if (!amount || !tokenA || !tokenB) {

                errorMsg("Please Provide All Information");

                return;

            }

            if(tokenA?.value?.toLowerCase() === tokenB?.value?.toLocaleLowerCase()){

                errorMsg("Both Tokens Should Not Be Same");
                return;

            }

            setIsSwapping(true);

            const amountIn = ethers.parseUnits(amount!.toString(), 18);

            if (!tokenChange) {

                // const reciept = await swap(address!, amountIn!, [WJNFTC_CONTRACT, USDT_CONTRACT]);
                // const reciept = await swap(address!, amountIn!, [WJNFTC_CONTRACT, WFT_CONTRACT]);
                const reciept = await swap(address!, amountIn!, slippageValue, [tokenA?.value, tokenB?.value!]);

                if (reciept!) {

                    successMsg("Tokens Swaped Successfully");

                    setAmount("");

                    setTokenA(null);
                    setTokenB(null);
                    setSlippageValue("0.1%")

                } else {

                    errorMsg("Failed To Swap Tokens");
                    setAmount("");

                    setTokenA(null);
                    setTokenB(null);
                    setSlippageValue("0.1%");

                }

            } else {

                // const reciept = await swap(address!, amountIn!, [`${USDT_CONTRACT}`, `${WJNFTC_CONTRACT}`]);
                // const reciept = await swap(address!, amountIn!, [`${WFT_CONTRACT}`, `${WJNFTC_CONTRACT}`]);
                const reciept = await swap(address!, amountIn!, slippageValue, [`${tokenB?.value}`, `${tokenA?.value}`]);

                if (reciept!) {

                    successMsg("Tokens Swaped Successfully");
                    setAmount("");

                    setTokenA(null);
                    setTokenB(null);
                    setSlippageValue("0.1%");

                } else {

                    errorMsg("Failed To Swap Tokens");
                    setAmount("");

                    setTokenA(null);
                    setTokenB(null);
                    setSlippageValue("0.1%")

                }


            }


        } catch (error) {

            console.log(error);

        } finally{

            setIsSwapping(false);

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
                    const amountOut: bigint = BigInt((Number(amountOutMin) - (Number(amountOutMin) * Number(slippageValue?.replace("%",""))/100)));


                    console.log(amountOut);

                    const amountOutFormatted = ethers.formatUnits(amountOut?.toString() ?? "0", 18);

                    setAmountOut(amountOutFormatted!.toString());

                } else {


                    const reserves = await getTokenReserves(`0x${tokenB?.value.slice(2)}`, `0x${tokenA?.value.slice(2)}`);
                    // const reserves = await getTokenReserves(`0x${tokenB?.label === "JNFTC" ? WJNFTC_CONTRACT.slice(2) : `${tokenB?.value.slice(2)}`}`, `0x${tokenA?.label === "JNFTC" ? WJNFTC_CONTRACT?.slice(2) : tokenA?.value.slice(2)}`);

                    const amountOutMin = await getTokenAmountOut(amountIn, reserves[0], reserves[1]);

                    const amountOut: bigint = BigInt((Number(amountOutMin) - (Number(amountOutMin) * Number(slippageValue?.replace("%",""))/100)));

                    console.log(amountOut);

                    const fomattedAmountOut = ethers.formatUnits(amountOut?.toString() ?? "0", 18);


                    setAmountOut(fomattedAmountOut!.toString());


                }

            } catch (error) {

                console.log(error);

            }



        }

        calculateAmountOut();


    }, [amount, tokenChange, tokenA, tokenB, slippageValue])

    return (
        <div className="relative min-h-[37rem] max-w-[35rem] w-full rounded-2xl flex items-center justify-center gap-5 flex-col px-6 py-4 shadow-custom">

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

            <div className='flex items-center justify-center gap-7 flex-col w-full bg-[#0F0F0F] p-5 rounded-xl content-font'>

                <div className='flex justify-start w-full'>
                    <span className='text-2xl text-[#e7e1e1] font-semibold'>
                        From
                    </span>
                </div>
                <div className='flex items-center justify-between w-full'>

                    {/* <span className='text-2xl text-[#e7e1e1] font-semibold'>{tokenChange ? "WFT" : "JNFTC"}</span> */}

                    {

                        tokenChange ?

                            <Combobox tokenData={swapConfig} selectedToken={tokenB} setSelectedToken={setTokenB} />
                            :
                            <Combobox tokenData={swapConfig} selectedToken={tokenA} setSelectedToken={setTokenA} />
                    }

                    <Input
                        className='w-[5rem] h-[2rem] bg-transparent text-[#e7e1e1] border border-white'
                        value={amount ? amount : ""}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAmount(e.target.value)}
                        type='number'
                        required={true}
                    />


                </div>
                <div className='flex items-center justify-between w-full'>

                    <span className='text-2xl text-[#e7e1e1] font-medium'>Balance</span>
                    {/* <span className='text-2xl text-[#e7e1e1] font-medium'>{tokenChange ? isFetched && (`${usdtBalance} USDT`) : isFetched && `${(formatBalance(balance?.value!))} ${balance?.symbol}`}</span> */}
                    {/* <span className='text-2xl text-[#e7e1e1] font-medium'>{tokenChange ? isFetched && (`${wftBalance} WFT`) : isFetched && `${(formatBalance(balance?.value ?? BigInt(0)))} ${balance?.symbol}`}</span> */}
                    {/* <span className='text-2xl text-[#e7e1e1] font-medium'>{tokenA ? tokenA?.label === "JNFTC" ? `${formatBalance(balance?.value!)} ${balance?.symbol}` : `${tokenABalance} ${tokenA?.label}` : "No Token"}</span> */}

                    {

                        tokenChange ?

                            <span className='text-2xl text-[#e7e1e1] font-medium'>{tokenB ? tokenB?.label === "JNFTC" ? `${formatBalance(balance?.value!)} ${balance?.symbol}` : `${tokenBBalance} ${tokenB?.label}` : "No Token"}</span>

                            :
                            <span className='text-2xl text-[#e7e1e1] font-medium'>{tokenA ? tokenA?.label === "JNFTC" ? `${formatBalance(balance?.value!)} ${balance?.symbol}` : `${tokenABalance} ${tokenA?.label}` : "No Token"}</span>

                    }


                </div>

            </div>

            <div className='absolute flex items-center justify-center top-[123px]'>


                <Image

                    src={"/assets/SwapPage/SwapIcon.svg"}
                    height={25}
                    width={25}
                    alt='swap'
                    className='bg-white rounded-full p-1 cursor-pointer'
                    onClick={() => setTokenChange(!tokenChange)}

                />

            </div>


            <div className='flex items-center justify-center gap-7 flex-col w-full bg-[#0F0F0F] p-5 rounded-xl content-font'>

                <div className='flex justify-start w-full'>
                    <span className='text-2xl text-[#e7e1e1] font-semibold'>
                        To
                    </span>
                </div>
                <div className='flex items-center justify-between w-full'>

                    {/* <span className='text-2xl text-[#e7e1e1] font-semibold'>{tokenChange ? "JNFTC" : "USDT"}</span> */}
                    {/* <span className='text-2xl text-[#e7e1e1] font-semibold'>{tokenChange ? "JNFTC" : "WFT"}</span> */}
                    {
                        tokenChange ?

                            <Combobox tokenData={swapConfig} selectedToken={tokenA} setSelectedToken={setTokenA} />

                            :

                            <Combobox tokenData={swapConfig} selectedToken={tokenB} setSelectedToken={setTokenB} />

                    }
                    <Input
                        className='w-[5rem] h-[2rem] bg-transparent text-[#e7e1e1] border-none'
                        readOnly={true}
                        value={amount ? amountOut : ""}
                    // type='number'
                    // required={true}

                    />

                </div>
                <div className='flex items-center justify-between w-full'>

                    <span className='text-2xl text-[#e7e1e1] font-medium'>Balance</span>
                    {/* <span className='text-2xl text-[#e7e1e1] font-medium'>{tokenChange ? isFetched && `${formatBalance(balance?.value ?? BigInt(0))} ${balance?.symbol}` : isFetched && (`${wftBalance} WFT`)}</span> */}
                    {

                        tokenChange ?

                            <span className='text-2xl text-[#e7e1e1] font-medium'>{tokenA ? tokenA?.label === "JNFTC" ? `${formatBalance(balance?.value!)} ${balance?.symbol}` : `${tokenABalance} ${tokenA?.label}` : "No Token"}</span>

                            :
                            <span className='text-2xl text-[#e7e1e1] font-medium'>{tokenB ? tokenB?.label === "JNFTC" ? `${formatBalance(balance?.value!)} ${balance?.symbol}` : `${tokenBBalance} ${tokenB?.label}` : "No Token"}</span>

                    }


                </div>

            </div>

            <div className='flex items-center justify-center w-full px-5 py-2 gap-3 bg-[#0F0F0F] flex-col rounded-xl'>

                <div className='flex items-center justify-between w-full content-font'>


                    {/* <span className='text-xl text-[#e7e1e1] font-medium'>1JNFTC = $30 USDT</span> */}
                    <span className='text-xl text-[#e7e1e1] font-medium'>Slippage Tolerance</span>

                    <div className='flex items-center justify-between gap-2'>

                        <span className='text-[#e7e1e1] text-lg font-semibold'>{slippageValue ?? "0.1%"}</span>
                        <span><FaAngleDown className={`text-[#e7e1e1] cursor-pointer ${showSlippage ? "transition transform duration-150 ease-in rotate-180" : "transition transform ease-out duration-300 rotate-0"}`} size={20} onClick={() => setShowSlippage(!showSlippage)} /></span>

                    </div>

                </div>

                {

                    showSlippage &&

                    (<div className='flex justify-start flex-row gap-2 w-full'>


                        <Button variant={"custom2"} size={"custom2"} className='text-[#e7e1e1] font-bold' onClick={() => setSlippageValue("0.10%")}>0.10%</Button>
                        <Button variant={"custom2"} size={"custom2"} className='text-[#e7e1e1] font-bold' onClick={() => setSlippageValue("0.50%")}>0.50%</Button>
                        <Button variant={"custom2"} size={"custom2"} className='text-[#e7e1e1] font-bold' onClick={() => setSlippageValue("1.00%")}>1.00%</Button>

                    </div>)

                }


            </div>


            <div className='flex items-center justify-center w-full px-5 py-2 gap-3 bg-[#0F0F0F] flex-col rounded-xl'>

                <div className='flex items-center justify-between w-full content-font'>


                    {/* <span className='text-xl text-[#e7e1e1] font-medium'>1JNFTC = $30 USDT</span> */}
                    <span className='text-xl text-[#e7e1e1] font-medium'>Swap Details</span>
                    <span><FaAngleDown className={`text-[#e7e1e1] cursor-pointer ${showDetails ? "transition transform duration-150 ease-in rotate-180" : "transition transform ease-out duration-300 rotate-0"}`} size={20} onClick={() => setShowDetails(!showDetails)} /></span>

                </div>

                {

                    showDetails &&
                    (<div className='flex items-center justify-center w-full flex-col gap-2'>

                        {/* <div className='flex items-center justify-between w-full'>

                            <span className='text-[#e7e1e1] text-lg font-normal'>Slippage Tolerance</span>
                            <span className='text-[#e7e1e1] text-lg font-normal'>0.5%</span>

                        </div> */}
                        <div className='flex items-center justify-between w-full content-font'>

                            <span className='text-[#e7e1e1] text-lg font-normal'>Minimum Receive</span>
                            <span className='text-[#e7e1e1] text-lg font-normal'>{amount && amountOut ? amountOut : "calculating..."} {amount && amountOut && (tokenChange ? tokenA?.label : tokenB?.label)}</span>

                        </div>
                        {/* <div className='flex items-center justify-between w-full content-font'>

                            <span className='text-[#e7e1e1] text-lg font-normal'>Network Fee</span>
                            <span className='text-[#e7e1e1] text-lg font-normal'>0.7545JNFTC</span>

                        </div> */}


                    </div>)

                }


            </div>


            <div className='flex items-center justify-center mb-2 mt-5'>

                {/* <Button variant={"custom"} size={"custom"} className='bg-[#7C35C5] border-none' onClick={swapTokens}>Swap</Button> */}

                <CustomGradientButton name='Cross Chain Swap' size='lg' className='h-[3rem] w-[12rem] hover:bg-transparent content-font' onClick={swapTokens} disabled={isSwapping}/>

            </div>


        </div>
    )
}

export default SwapModal