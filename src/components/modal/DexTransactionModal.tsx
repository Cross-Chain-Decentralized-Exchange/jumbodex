"use client"

import React, { useEffect, useState } from 'react'

import { STAKING_CONTRACT_ADDRESS, getAllNotifications, getLiquidityNotifications, getRewardsClaimedNotifications, getStakedNotifications, getSwapNotifications, getUnstakedNotifications } from '@/constants/readFunctions'
import { useAccount } from 'wagmi'
import { ethers, type EventLog, type Log } from 'ethers'

import { StakeABI } from '@/utils/config/ABIs/stake.abi';

import { DexTransactionModalProps, LiquidityTransactionDetailsProps, NotificationsProps, SwapTransactionDetailsProps, TransactionModalProps } from '@/types/types'
import { swapConfig } from '@/utils/config/swapConfig'
import { pairConfig } from '@/utils/config/pairConfig'


const SwapTransactionDetails: React.FC<SwapTransactionDetailsProps> = ({ tokenInAddress, tokenOutAddress, amountIn, amountOut, timestamp }): React.JSX.Element => {

  const fromToken = swapConfig?.find((config, index) => config?.value?.toString()?.toLocaleLowerCase() === tokenInAddress?.toString()?.toLocaleLowerCase());

  const toToken = swapConfig?.find((config, index) => config?.value?.toString()?.toLowerCase() === tokenOutAddress?.toString()?.toLowerCase());

  const tokenIn = fromToken?.label;
  const tokenOut = toToken?.label;

  const fromAmount = ethers.formatUnits(amountIn, 18);

  const toAmount = ethers.formatUnits(amountOut, 18);

  const type = toToken?.isNative ? "SameChain" : "CrossChain"

  console.log("The from token is", fromToken?.label);
  console.log("The to token is", toToken?.label);

  return (

    <div className='flex flex-col items-center mt-5 w-full'>


      <div className='flex items-center justify-between md:max-w-[50%] lg:max-w-full mt-2 border-b-2 w-full pb-2 border-gray-500'>

        <span className='text-newThemeColor2 text-sm md:text-lg md:content-font text-left w-full'>{`${fromAmount} ${tokenIn}`}</span>
        <span className='text-newThemeColor2 text-sm md:text-lg md:content-font text-left w-full'>{`${toAmount?.slice(0, 5)} ${tokenOut}`}</span>
        <span className='text-newThemeColor2 text-sm md:text-lg md:content-font text-center sm:w-full'>{type}</span>
        <span className='text-newThemeColor2 text-sm md:text-lg md:content-font text-right w-full'>{timestamp}</span>
        {/* <span className='text-newThemeColor text-lg md: content-font'>{amount?.slice(0, 9)} JNFTC</span>
      <span className='text-newThemeColor text-lg md: content-font'>{time}</span> */}
        {/* <span className='text-[#e7e1e1] text-lg content-font'>{amount?.slice(0, 9)} JNFTC</span>
      <span className='text-[#e7e1e1] text-lg content-font'>{time}</span> */}

      </div>
    </div>

  )
}


const LiquidityTransactionDetails: React.FC<LiquidityTransactionDetailsProps> = ({ pairAddress, amountA, amountB, type, timestamp, lpTokens }): React.JSX.Element => {

  const pair = pairConfig?.find((pair) => pair?.value?.toString()?.toLowerCase() === pairAddress?.toString()?.toLowerCase());

  console.log("The pair address we are getting is", pairAddress);

  const pairLabel = pair?.label;
  const amountOne = ethers.formatUnits(amountA, 18);
  const amountTwo = ethers.formatUnits(amountB, 18);
  const lpTokenBalance = ethers.formatUnits(lpTokens, 18);

  console.log(pairLabel, amountOne, amountTwo, type, lpTokens, timestamp)

  return (

    <div className='flex flex-col items-center mt-5 w-full'>
      {/* 
    <div className='flex items-center justify-between md:max-w-[50%] lg:max-w-full w-full mt-10'>

      <h2 className='text-newThemeColor text-xl md:content-font font-semibold'>From</h2>
      <h2 className='text-newThemeColor text-xl md:content-font font-semibold'>To</h2>
      <h2 className='text-newThemeColor text-xl md:content-font font-semibold'>Type</h2>
      <h2 className='text-newThemeColor text-xl md:content-font font-semibold'>Timestamp</h2>

    </div> */}



      <div className='flex items-center justify-between md:max-w-[60%] lg:max-w-full border-b-2 w-full pb-2 mt-5 border-gray-500'>

        <span className='text-newThemeColor2 text-sm md:text-lg md:content-font text-left w-full mr-2 xl:mr-0'>{pairLabel}</span>
        <span className='text-newThemeColor2 text-sm md:text-lg md:content-font mr-10 lg:mr-0 text-center w-full'>{`${amountOne?.slice(0, 5)}/${amountTwo?.slice(0, 5)}`}</span>
        <span className='text-newThemeColor2 text-sm md:text-lg md:content-font text-right w-full'>{type}</span>
        <span className='text-newThemeColor2 text-sm md:text-lg md:content-font mr-5 lg:mr-0 text-right w-full'>{lpTokenBalance?.slice(0, 5)}</span>
        <span className='text-newThemeColor2 text-sm md:text-lg md:content-font text-right w-full'>{timestamp}</span>
        {/* <span className='text-newThemeColor text-lg md: content-font'>{amount?.slice(0, 9)} JNFTC</span>
      <span className='text-newThemeColor text-lg md: content-font'>{time}</span> */}
        {/* <span className='text-[#e7e1e1] text-lg content-font'>{amount?.slice(0, 9)} JNFTC</span>
      <span className='text-[#e7e1e1] text-lg content-font'>{time}</span> */}

      </div>
    </div>

  )
}

// const DexTransactionsModal: React.FC<DexTransactionModalProps> = ({ swapAndLiquidityNotifications, setSwapAndLiquidityNotifications }): React.JSX.Element => {
const DexTransactionsModal = (): React.JSX.Element => {

  const { address } = useAccount();

  const [tab, setTab] = useState<number>(0);

  const [swapNotifications, setSwapNotifications] = useState<(EventLog | Log)[]>([])

  const [liquidityNotifications, setLiquidityNotifications] = useState<(EventLog | Log)[]>([]);

  const [showAllSwapNotifications , setShowAllSwapNotifications] = useState<boolean>(false);

  const [showAllLiquidityNotifications, setShowAllLiquidityNotifications] = useState<boolean>(false);


  const getUserSwapNotifications = async (): Promise<void> => {

    try {

      const notifications: (EventLog | Log)[] = await getSwapNotifications(address!) as (EventLog | Log)[];

      console.log("The swap notifications are", notifications);

      setSwapNotifications(notifications?.reverse() ?? []);

    } catch (error) {

      console.log(error);

    }

  }

  const getUserLiquidityNotifications = async (): Promise<void> => {

    try {

      const liquidityNotifications = await getLiquidityNotifications(address!) as (EventLog | Log)[];

      console.log("The Liquidity notifications are", liquidityNotifications);

      setLiquidityNotifications(liquidityNotifications?.reverse() ?? []);

    } catch (error) {

      console.log(error);

    }

  }

  const fetchData = async () => {

    try {

      getUserSwapNotifications();
      getUserLiquidityNotifications();

    } catch (error) {

      console.log(error);

    }

  }

  useEffect(() => {

    const intervalId = setInterval(() => {

      if (address) {

        fetchData();

      }


    }, 5000);

    fetchData();

    return () => {

      clearInterval(intervalId);

    }



  }, [address])


  return (
    <div className=' w-full h-full lg:max-h-[600px]  bg-newThemeColor flex-col p-5 md:ml-auto lg:ml-auto gap-7'>
      {/* <div className=' w-full h-full lg:max-h-[600px] lg:max-w-[450px] bg-[#9691911A] flex-col p-5 md:ml-auto lg:ml-auto gap-7'> */}

      <div className='flex items-center justify-between'>

        <span className='text-newThemeColor2 content-font text-xl sm:text-2xl md:text-3xl font-bold'>Transactions</span>
        {/* <button className='text-xl md:text-2xl font-semibold text-newThemeColor border-b-2 border-newThemeColor content-font' onClick={() => setTab(3)}>View All</button> */}
        {/* <span className='text-[#e7e1e1] content-font'>Transactions</span>
        <button className='text-xl text-[#7C35C5] border-b-2 border-[#7C35C5] content-font' onClick={() => setTab(3)}>View All</button> */}

      </div>

      <div className='flex items-center lg:justify-start justify-center gap-5 w-full mt-5'>

        <span className={`${tab === 0 ? `border-b-2 border-newThemeColor2 text-newThemeColor2` : ``} text-xl text-newThemeColor2 md:text-2xl font-semibold cursor-pointer content-font`} onClick={() => setTab(0)}>Swap</span>
        <span className={`${tab === 1 ? `border-b-2 border-newThemeColor2 text-newThemeColor2` : ``} text-xl text-newThemeColor2 md:text-2xl font-semibold cursor-pointer content-font`} onClick={() => setTab(1)}>Liquidity</span>
        {/* <span className={`${tab === 2 ? `border-b-2 border-newThemeColor text-newThemeColor` : ``} text-lg cursor-pointer content-font`} onClick={() => setTab(2)}>Claimed</span> */}
        {/* <span className={`${tab === 0 ? `border-b-2 border-[#7C35C5] text-[#7C35C5]` : `text-[#e7e1e1]`} text-lg cursor-pointer content-font`} onClick={() => setTab(0)}>Staked</span>
        <span className={`${tab === 1 ? `border-b-2 border-[#7C35C5] text-[#7C35C5]` : `text-[#e7e1e1]`} text-lg cursor-pointer content-font`} onClick={() => setTab(1)}>Unstaked</span>
        <span className={`${tab === 2 ? `border-b-2 border-[#7C35C5] text-[#7C35C5]` : `text-[#e7e1e1]`} text-lg cursor-pointer content-font`} onClick={() => setTab(2)}>Claimed</span> */}

      </div>
      {
        tab === 0 &&

        <div>


          <div className='flex items-center justify-center flex-col w-full '>
            <div className='flex items-center justify-between md:max-w-[50%] lg:max-w-full w-full mt-10 mb-5'>

              <h2 className='text-newThemeColor2 text-xl md:content-font font-semibold'>From</h2>
              <h2 className='text-newThemeColor2 text-xl md:content-font font-semibold'>To</h2>
              <h2 className='text-newThemeColor2 text-xl md:content-font font-semibold'>Type</h2>
              <h2 className='text-newThemeColor2 text-xl md:content-font font-semibold'>Date</h2>

            </div>

            <div className='overflow-y-auto max-h-[350px] w-full'>



            {

              (showAllSwapNotifications ? swapNotifications : swapNotifications?.slice(0, 4)).map((item, index) => {
              // swapNotifications?.map((item, index) => {

                const event = item as ethers.EventLog;

                console.log("the events args are", event?.args);

                const [address, tokenInAddress, tokenOutAddress, amountIn, amountOut, timestamp] = event.args;
                // console.log(address)

                // const formattedAmount = ethers.formatEther(item?.amount.toString());
                // const formattedTime = new Date(Number(item?.timestamp) * 1000).toLocaleDateString("en-GB");

                // const formattedAmount = ethers.formatEther(amount.toString());

                const formattedTime = new Date(Number(timestamp) * 1000).toLocaleDateString("en-GB");

                return (

                  <SwapTransactionDetails key={index} tokenInAddress={tokenInAddress} tokenOutAddress={tokenOutAddress} amountIn={amountIn} amountOut={amountOut} timestamp={formattedTime} />


                )
              })

            }

            </div>


          </div>

          {
            swapNotifications?.length > 4 &&

            (
          <div className='flex justify-end mt-5'>

            <button className='text-xl md:text-2xl font-semibold text-newThemeColor2  border-b-2  border-newThemeColor2 content-font' onClick={() => setShowAllSwapNotifications(!showAllSwapNotifications)}>{showAllSwapNotifications ? "Show Less" : "View All"}</button>

          </div>)

          }


        </div>

      }

      {

        tab === 1 &&

        <div>
          <div className='flex items-center justify-center w-full flex-col'>

            <div className='flex items-center justify-between md:max-w-[60%] lg:max-w-full w-full mt-10 mb-5'>

              <h2 className='text-newThemeColor text-xl md:content-font font-semibold'>Pair</h2>
              <h2 className='text-newThemeColor text-xl md:content-font font-semibold'>Amount</h2>
              <h2 className='text-newThemeColor text-xl md:content-font font-semibold'>Type</h2>
              <h2 className='text-newThemeColor text-xl md:content-font font-semibold'>LP</h2>
              <h2 className='text-newThemeColor text-xl md:content-font font-semibold'>Date</h2>

            </div>
            
            <div className='overflow-y-auto max-h-[350px] w-full'>


            {

              (showAllLiquidityNotifications ? liquidityNotifications : liquidityNotifications?.slice(0, 4)).map((item, index) => {

                const event = item as ethers.EventLog;

                const [address, pairAddress, amountA, amountB, type, timestamp, lpTokens] = event.args;
                // console.log(address)

                console.log("The liquidity events args are", event.args);


                // const formattedAmount = ethers.formatEther(amount.toString());

                const formattedTime = new Date(Number(timestamp) * 1000).toLocaleDateString("en-GB");
                // const formattedAmount = ethers.formatEther(item?.amount.toString());

                // const formattedTime = new Date(Number(item?.timestamp) * 1000).toLocaleDateString("en-GB");




                return (

                  <LiquidityTransactionDetails key={index} pairAddress={pairAddress} amountA={amountA} amountB={amountB} type={type} timestamp={formattedTime} lpTokens={lpTokens} />

                )
              })

            }
            </div>

          </div>

          {

            liquidityNotifications?.length > 4 &&

            (<div className='flex justify-end mt-5'>

            <button className='text-xl md:text-2xl font-semibold text-newThemeColor2  border-b-2  border-newThemeColor2 content-font' onClick={() => setShowAllLiquidityNotifications(!showAllLiquidityNotifications)}>{showAllLiquidityNotifications ? "Show Less" : "View All"}</button>

          </div>)

          }

      


        </div>

      }


      {/* {

        tab === 2 &&

        (<div>

          {

            claimRewardsNotifications?.slice(0, 4).map((item, index) => {

              // const event = item as ethers.EventLog;

              // const [address, amount, timestamp] = event.args;
              // console.log(address)


              const formattedAmount = ethers.formatEther(item?.amount.toString());

              const formattedTime = new Date(Number(item?.timestamp) * 1000).toLocaleDateString("en-GB");


              return (

                // <TransactionDetails amount={item.amount} time={item.timestamp} />
                <TransactionDetails key={index} amount={formattedAmount} time={formattedTime} />

              )
            })

          }

        </div>)

      } */}
      {/* {

        tab === 3 &&

        (<div className='overflow-y-auto max-h-[485px]'>

          {

            swapAndLiquidityNotifications?.map((item, index) => {

                   const event = item as ethers.EventLog;

                  const [address, amount, timestamp] = event.args;
                
            
                const formattedAmount = ethers.formatEther(amount.toString());
                const formattedTimestamp = new Date(Number(timestamp.toString()) * 1000).toLocaleDateString("en-GB");
                // const formattedAmount = ethers.formatEther(item?.amount.toString());
                // const formattedTimestamp = new Date(Number(item?.timestamp.toString()) * 1000).toLocaleDateString("en-GB");
            
                return (
                  // <TransactionDetails key={index} amount={formattedAmount} time={formattedTimestamp} />
                  <SwapTransactionDetails key={index} amount={formattedAmount} time={formattedTimestamp} />
                );
              // }
            }
          )

        }

          {
            swapAndLiquidityNotifications?.map((item, index) => {

              const event = item as ethers.EventLog;

              const [address, amount, timestamp] = event.args;

              const formattedAmount = ethers.formatEther(amount.toString());
              const formattedTimestamp = new Date(Number(timestamp.toString()) * 1000).toLocaleDateString("en-GB");

              // const formattedAmount = ethers.formatEther(item.amount.toString());
              // const formattedTimestamp = new Date(Number(item.timestamp.toString()) * 1000).toLocaleDateString("en-GB");

              return (
                <SwapTransactionDetails
                  key={index}
                  amount={formattedAmount}
                  time={formattedTimestamp}
                />
              );
            })
          }

        </div>)

      } */}


    </div>
  )
}

export default DexTransactionsModal