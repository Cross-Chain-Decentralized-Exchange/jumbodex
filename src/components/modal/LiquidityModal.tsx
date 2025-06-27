"use client"

import React, { useEffect, useState } from 'react'
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { addLiquidityToPair } from '@/constants/writeFunctions';


import { DEX_CONTRACT, FACTORY_CONTRACT, getUserTokenBalance, getUserWftBalance, WFT_CONTRACT, WJNFTC_CONTRACT } from '@/constants/readFunctions';
import { useAccount, useBalance } from 'wagmi';
import { ethers } from 'ethers';
import { errorMsg, formatBalance, successMsg } from '@/utils/utilities/utilities';
import CustomGradientButton from '../shared/CustomGradientButton';
import Combobox from '../ui/combobox';
import { liquidityConfig } from '@/utils/config/liquidityConfig';

const LiquidityModal = (): React.JSX.Element => {

    const {address} = useAccount();
    const {data: balance , isFetched} = useBalance({address});

    const [showDetails, setShowDetails] = useState<boolean>(false);
    const [wjnftcAmount, setWjnftcAmount] = useState<string>();
    // const [usdtAmount, setUsdtAmount] = useState<string>();
    const [wftAmount, setWftAmount] = useState<string>();
    // const [usdtBalance , setUsdtBalance] = useState<string>("");
    const [wftBalance, setWftBalance] = useState<string>("");

    const [tokenA , setTokenA] = useState<{label: string , value: string} | null>(null);
    const [tokenB , setTokenB] = useState<{label: string , value: string} | null>(null);

    const [tokenABalance, setTokenABalance] = useState<string>("");
    const [tokenBBalance, setTokenBBalance] = useState<string>("");

    const [tokenAAmount, setTokenAAmount] = useState<string>("");
    const [tokenBAmount, setTokenBAmount] = useState<string>("");

    const [isAddingLiquidity , setIsAddingLiquidity] = useState<boolean>(false);

    const addLiquidity = async(): Promise<void> => {

        try {

            // if(!wjnftcAmount || !wftBalance){

            //     errorMsg("Please Provide All Data");
            //     return;

            // }

            if(!tokenAAmount || !tokenBAmount){

                errorMsg("Please Provide All Data");

                return;

            }

            if(tokenA?.value?.toLowerCase() === tokenB?.value?.toLocaleLowerCase()){

                errorMsg("Both Tokens Should Not Be Same");
                return;

            }

            setIsAddingLiquidity(true);

            const amountADesired = ethers.parseUnits(tokenAAmount!.toString(), 18);
            const amountBDesired = ethers.parseUnits(tokenBAmount!.toString(), 18);
            // const amountADesired = ethers.parseUnits(wjnftcAmount!.toString(), 18);
            // const amountBDesired = ethers.parseUnits(wftAmount!.toString(), 18);

            // console.log("The amountA destired is", amountADesired);
            // console.log("The amountB destired is", amountBDesired);

            // const reciept = await addLiquidityToPair(WJNFTC_CONTRACT, USDT_CONTRACT, amountADesired, amountBDesired, BigInt(0), BigInt(0), FACTORY_CONTRACT, address!, Math.floor(Date.now() / 1000) + 1200, DEX_CONTRACT);
            // const reciept = await addLiquidityToPair(WJNFTC_CONTRACT, WFT_CONTRACT, amountADesired, amountBDesired, BigInt(0), BigInt(0), FACTORY_CONTRACT, address!, Math.floor(Date.now() / 1000) + 1200, DEX_CONTRACT);
            const reciept = await addLiquidityToPair(`0x${tokenA?.value.slice(2)}`, `0x${tokenB?.value?.slice(2)}`, amountADesired, amountBDesired, BigInt(0), BigInt(0), FACTORY_CONTRACT, address!, Math.floor(Date.now() / 1000) + 1200, DEX_CONTRACT);

            if(reciept!){

                successMsg("Liquidity Has Been Added Successfully");

                // setWjnftcAmount("");
                // setUsdtAmount("");
                // setWftAmount("");

                // setTokenAAmount("");
                // setTokenBAmount("");

                // setTokenA(null);
                // setTokenB(null);

            }else{

                errorMsg("Failed To Add Liquidity");

                // setWjnftcAmount("");
                // setUsdtAmount("");
                // setWftAmount("");

                // setTokenAAmount("");
                // setTokenBAmount("");

                // setTokenA(null);
                // setTokenB(null);

            }
            
        } catch (error) {

            console.log(error);
            
        }finally{

            setTokenAAmount("");
            setTokenBAmount("");

            setTokenA(null);
            setTokenB(null);

            setIsAddingLiquidity(false);

        }


    }

    useEffect(() => {

        const updateData = async(): Promise<void> => {

            try {
                
                // const userUsdtBalance = await getUsdtBalance(address!);
                // const formattedUsdtBalance = formatBalance(userUsdtBalance!);
                // setUsdtBalance(formattedUsdtBalance);

                // const userWftBalance = await getUserWftBalance(address!);
                // const formattedWftBalance = formatBalance(userWftBalance!);
                // setWftBalance(formattedWftBalance);

                if(tokenA && address){
                    
                    const userTokenABalance = await getUserTokenBalance(address, tokenA?.value);
                    setTokenABalance(formatBalance(userTokenABalance!));


                }

                if(tokenB && address){

                    const userTokenBBalance = await getUserTokenBalance(address , tokenB?.value);

                    if(userTokenBBalance){

                        setTokenBBalance(formatBalance(userTokenBBalance));

                    }

                }



            } catch (error) {

                console.log(error);
                
            }

        }

        updateData();

    }, [address, tokenA, tokenB])

    return (
        // <div className="min-h-[37rem] max-w-[35rem] w-full rounded-2xl flex items-center justify-center gap-3 flex-col px-6 py-4 shadow-custom">
        // <div className="relative min-h-[40rem] md:min-h-[42rem] max-w-[38rem] md:max-w-[40rem] w-full rounded-[2rem] outline outline-2 outline-white outline-offset-[10px] flex items-center justify-center gap-5 mx-5 flex-col p-7  bg-[#B7C3FF]">
        // <div className="relative min-h-[37rem] md:min-h-[42rem] max-w-[32rem] md:max-w-[40rem] w-full rounded-[2rem] outline outline-2 outline-newThemeColor2 outline-offset-[10px] flex items-center justify-center gap-5 mx-5 flex-col p-10  bg-newThemeColor2">
        <div className="relative min-h-[24rem] md:min-h-[42rem] max-w-[30rem] md:max-w-[40rem] xl:min-h-[48rem] xl:max-w-[45rem] w-full rounded-[2rem] outline outline-8 outline-newThemeColor outline-offset-[10px] flex items-center justify-center gap-5 mx-5 flex-col py-3 md:py-10 px-10  bg-newThemeColor2">




            <div className='flex items-center justify-center gap-3 flex-col w-full'>

                <div className='flex justify-start w-full'>
                    {/* <span className='text-2xl text-[#e7e1e1] font-normal p-6 content-font'> */}
                    <span className='text-2xl md:text-3xl text-newThemeColor font-bold p-6 content-font'>
                        Deposit Amount
                    </span>
                </div>
                <div className='flex items-center justify-between w-full p-6 content-font'>

                    {/* <span className='text-2xl text-[#e7e1e1] font-semibold'>JNFTC</span> */}
                    <Combobox  className='text-newThemeColor border-newThemeColor' itemData={liquidityConfig} selectedItem={tokenA} setSelectedItem={setTokenA} placeholder='Token'/>

                    <div>
                        {/* <span className='text-2xl text-[#e7e1e1] font-medium'>Balance: </span> */}
                        <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor font-medium ml-1'>Balance: </span>
                        {/* <span className='text-2xl text-[#e7e1e1] font-medium'>{isFetched && `${formatBalance(balance?.value ?? BigInt(0))}`}</span> */}
                        {/* <span className='text-2xl text-[#e7e1e1] font-medium'>{tokenA ? tokenA?.label === "JNFTC" ? formatBalance(balance ? balance?.value : BigInt("")) : tokenABalance : "No Token"}</span> */}
                        <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor font-medium ml-1'>{tokenA ? tokenA?.label === "JNFTC" ? formatBalance(balance ? balance?.value : BigInt("")) : tokenABalance : "No Token"}</span>

                    </div>

                </div>
                <div className='flex items-end justify-end w-full flex-col bg-newThemeColor p-5 rounded-xl gap-3'>

                    <Input 
                    // className='w-[5rem] h-[2rem] bg-transparent text-[#e7e1e1] border border-white' 
                    // className='max-w-[15rem] w-full h-[3rem] ml-5 mr-2 text-2xl bg-transparent text-newThemeColor2 border border-white'
                    className='max-w-[15rem] w-full h-[3rem] ml-5 mr-2 text-2xl bg-transparent text-newThemeColor2 border-2 border-newThemeColor2'
                    type='number' 
                    // value={wjnftcAmount ?? ""}
                    value={tokenAAmount ?? ""}
                    // onChange={(e: React.ChangeEvent<HTMLInputElement>) => setWjnftcAmount(e?.target?.value)}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTokenAAmount(e?.target?.value)}
                    />
                    {/* <span className='text-2xl text-[#e7e1e1] font-medium cursor-pointer content-font' onClick={() => setWjnftcAmount(formatBalance(balance?.value ?? BigInt(0)))}>Max</span> */}
                    <span className='text-2xl md:text-3xl text-newThemeColor2 font-medium cursor-pointer content-font' onClick={() => setTokenAAmount(tokenA?.label === "JNFTC" ? formatBalance(balance ? balance?.value : BigInt("")): tokenABalance)}>Max</span>

                </div>

            </div>

            <div className='flex items-center justify-center gap-4 flex-col w-full'>

                <div className='flex items-center justify-between w-full p-6 content-font'>

                    {/* <span className='text-2xl text-[#e7e1e1] font-semibold'>USDT</span> */}
                    {/* <span className='text-2xl text-[#e7e1e1] font-semibold'>WFT</span> */}

                    <Combobox className='text-newThemeColor border-newThemeColor border-2' itemData={liquidityConfig} selectedItem={tokenB} setSelectedItem={setTokenB} placeholder='Token'/>

                    <div>

                        {/* <span className='text-2xl text-[#e7e1e1] font-medium'>Balance: </span> */}
                        <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor font-medium ml-1'>Balance: </span>
                        {/* <span className='text-2xl text-[#e7e1e1] font-medium'>{isFetched && `${usdtBalance}`}</span> */}
                        {/* <span className='text-2xl text-[#e7e1e1] font-medium'>{isFetched && `${wftBalance}`}</span> */}
                        {/* <span className='text-2xl text-[#e7e1e1] font-medium'>{tokenB ? tokenB?.label === "JNFTC" ? formatBalance(balance ? balance?.value : BigInt("")) : tokenBBalance : "No Token"}</span> */}
                        <span className='text-lg sm:text-xl md:text-2xl text-newThemeColor font-medium'>{tokenB ? tokenB?.label === "JNFTC" ? formatBalance(balance ? balance?.value : BigInt("")) : tokenBBalance : "No Token"}</span>

                    </div>


                </div>
                <div className='flex justify-end items-end w-full flex-col gap-3 bg-newThemeColor p-5 rounded-xl'>

                    <Input 
                    // className='w-[5rem] h-[2rem] bg-transparent text-[#e7e1e1] border border-white' 
                    // className='max-w-[15rem] w-full h-[3rem] ml-5 mr-2 text-2xl bg-transparent text-[#e7e1e1] border border-white'
                    className='max-w-[15rem] w-full h-[3rem] ml-5 mr-2 text-2xl bg-transparent text-newThemeColor2 border-2 border-newThemeColor2'

                    type='number' 
                    // value={wftAmount ?? ""}
                    value={tokenBAmount ?? ""}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTokenBAmount(e?.target?.value)}
                    />
                    {/* <span className='text-2xl text-[#e7e1e1] font-medium cursor-pointer' onClick={() => setWftAmount(wftBalance)}>Max</span> */}
                    <span className='text-2xl md:text-3xl text-newThemeColor2 font-medium cursor-pointer' onClick={() => setTokenBAmount(tokenB?.label === "JNFTC" ? formatBalance(balance ? balance?.value : BigInt("")) : tokenBBalance)}>Max</span>

                </div>

            </div>


            <div className='flex items-center justify-center w-full py-2 gap-3 flex-col rounded-xl'>

                <div className='flex items-center justify-between w-full px-5 content-font'>


                    {/* <span className='text-xl text-[#e7e1e1] font-semibold'>Fees</span> */}
                    <span className='text-xl md:text-2xl text-newThemeColor font-semibold'>Fees</span>

                    <div className='flex items-center justify-center gap-2'>
                        {/* <span className='text-[#e7e1e1] text-lg'>0.2%</span> */}
                        <span className='text-newThemeColor text-xl md:text-2xl font-semibold'>0.2%</span>
                        {/* <FaAngleDown className={`text-[#e7e1e1] cursor-pointer ${showDetails ? "transition transform duration-150 ease-in rotate-180" : "transition transform ease-out duration-300 rotate-0"}`} size={20} onClick={() => setShowDetails(!showDetails)} /> */}

                    </div>

                </div>

                {

                    showDetails &&

                    (

                        // <div className='flex justify-start w-full bg-[#0F0F0F] flex-row gap-3 my-5 p-3'>
                        <div className='flex justify-start w-full  flex-row gap-3 my-5 p-3'>

                            <Button variant={"custom2"} size={"custom2"}>0.1%</Button>
                            <Button variant={"custom2"} size={"custom2"}>0.5%</Button>
                            <Button variant={"custom2"} size={"custom2"}>1%</Button>

                        </div>

                    )
                   

                }

                {/* <div className='flex items-center justify-center w-full flex-col gap-2 bg-[#0F0F0F] m-5 px-5 py-2 rounded-xl'>

                    <div className='flex justify-start w-full mb-5'>

                        <span className='text-[#e7e1e1] text-lg font-medium'>Prices And Pool Share</span>

                    </div>
                    <div className='flex items-center justify-between w-full mb-1'>

                        <span className='text-[#e7e1e1] text-lg font-normal'>JNFTC per USDT</span>
                        <span className='text-[#e7e1e1] text-lg font-normal'>0.001JNFTC</span>

                    </div>

                    <div className='h-[1px] w-full bg-slate-700'></div>

                    <div className='flex items-center justify-between w-full mb-1'>

                        <span className='text-[#e7e1e1] text-lg font-normal'>USDT per JNFTC</span>
                        <span className='text-[#e7e1e1] text-lg font-normal'>25.77USDT</span>

                    </div>

                    <div className='h-[1px] w-full bg-slate-700'></div>
                    <div className='flex items-center justify-between w-full mt-1'>

                        <span className='text-[#e7e1e1] text-lg font-normal'>No. Of LP Tokens</span>
                        <span className='text-[#e7e1e1] text-lg font-normal'>92LP</span>

                    </div>


                </div> */}


            </div>

            <div className='flex items-center justify-center mb-2 mt-5'>

                <Button variant={"liquidity"} size={"liquidity"} onClick={addLiquidity} className='text-newThemeColor2 font-semibold' disabled={isAddingLiquidity}>Add Liquidity</Button>

                {/* <CustomGradientButton name='Add Liquidity' size='lg' disabled={isAddingLiquidity} className='h-[3rem] w-[10rem] hover:bg-transparent content-font' onClick={addLiquidity}/> */}

            </div>


        </div>
    )
}

export default LiquidityModal