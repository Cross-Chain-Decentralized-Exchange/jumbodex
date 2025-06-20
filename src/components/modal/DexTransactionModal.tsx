"use client"

import React, { useEffect, useState } from 'react'

import { STAKING_CONTRACT_ADDRESS, getAllNotifications, getRewardsClaimedNotifications, getStakedNotifications, getUnstakedNotifications } from '@/constants/readFunctions'
import { useAccount } from 'wagmi'
import { ethers, type EventLog, type Log } from 'ethers'

import { StakeABI } from '@/utils/config/ABIs/stake.abi';

import { DexTransactionModalProps, NotificationsProps, TransactionDetailsProps, TransactionModalProps } from '@/types/types'


const TransactionDetails: React.FC<TransactionDetailsProps> = ({ amount, time }): React.JSX.Element => (

  <div className='flex flex-col items-center gap-5'>
    <div className='flex items-center justify-between md:max-w-[50%] lg:max-w-full mt-10 border-b-2 w-full pb-2 border-gray-500'>

      <span className='text-newThemeColor text-lg md: content-font'>{amount?.slice(0, 9)} JNFTC</span>
      <span className='text-newThemeColor text-lg md: content-font'>{time}</span>
      {/* <span className='text-[#e7e1e1] text-lg content-font'>{amount?.slice(0, 9)} JNFTC</span>
      <span className='text-[#e7e1e1] text-lg content-font'>{time}</span> */}

    </div>
  </div>

)

const DexTransactionsModal: React.FC<DexTransactionModalProps> = ({ swapAndLiquidityNotifications, setSwapAndLiquidityNotifications }): React.JSX.Element => {

  const { address } = useAccount();

  const [tab, setTab] = useState<number>(0);

  // const [unstakedNotifications, setUnstakedNotifications] = useState<(Log | EventLog)[]>([]);
  // const [stakedNotifications, setStakedNotifications] = useState<(Log | EventLog)[]>([]);
  // const [claimRewardsNotifications, setClaimRewardsNotifications] = useState<(Log | EventLog)[]>([]);
  // const [allNotifications, setAllNotifications] = useState<(Log | EventLog | undefined | string)[]>([]);
  const [allNotifications, setAllNotifications] = useState<NotificationsProps[]>([]);
  const [claimRewardsNotifications, setClaimRewardsNotifications] = useState<NotificationsProps[]>([]);
  const [unstakedNotifications, setUnstakedNotifications] = useState<NotificationsProps[]>([]);
  
  const getStakeNotifications = async () => {

    try {

      // const stakedNotifications = await getStakedNotifications(address!, STAKING_CONTRACT_ADDRESS, StakeABI as []);

      // console.log(stakedNotifications![0].args);

      const allNotifications = await getAllNotification();

      const stakedNotifications = (allNotifications as [])?.filter((item: NotificationsProps) => item?.notification_type === "staked");



      setSwapAndLiquidityNotifications(stakedNotifications ?? []);

    } catch (error) {

      console.log(error);

    }

  }

  const getUnstakeNotifications = async () => {

    try {

      // const unstakedNotifications = await getUnstakedNotifications(address!, STAKING_CONTRACT_ADDRESS, StakeABI as []);

      const allNotifications = await getAllNotification();


      console.log("The unstaked allNotifications are from line 68 are", allNotifications);

      const unstakedNotifications = (allNotifications! as [])?.filter((item: NotificationsProps) => item?.notification_type === "Unstaked");

      console.log("The unstaked Notifications are ", unstakedNotifications);

      // console.log(unstakedNotifications![0].args);

      // setUnstakedNotifications(unstakedNotifications?.reverse() ?? []);
      setUnstakedNotifications(unstakedNotifications ?? []);

    } catch (error) {

      console.log(error);

    }

  }

  const getClaimRewardsNotifications = async () => {

    try {

      // const claimRewardsNotifications = await getRewardsClaimedNotifications(address!, STAKING_CONTRACT_ADDRESS, StakeABI as []);

      const allNotifications  = await getAllNotifications(address!, STAKING_CONTRACT_ADDRESS, StakeABI as []);

      const claimRewardNotifications = (allNotifications! as [])?.filter((item: NotificationsProps) => item?.notification_type === "ClaimedRewards");


      // console.log(claimRewardsNotifications![0].args);

      // setClaimRewardsNotifications(claimRewardsNotifications.reverse() ?? []);
      setClaimRewardsNotifications(claimRewardNotifications.reverse() ?? []);

    } catch (error) {

      console.log(error);

    }

  }

  const getAllNotification = async () => {

    try {

      // const allNotifications = await getAllNotifications(address! , STAKING_CONTRACT_ADDRESS , StakeABI as []);

      // console.log(allNotifications!.map((item: []) => console.log(item.map((item) => item.timestamp))));

      // console.log([...allNotifications!]?.reverse(), "All Notifications")

      // const notifications = [...allNotifications!]?.reverse()

      // setAllNotifications(notifications!);

      const allNotifications = await getAllNotifications(address!, STAKING_CONTRACT_ADDRESS, StakeABI as []);

      // const formatted:  = (allNotifications! as [])?.map((item: {notification_type: string, amount: string, timestamp: string}) => {
      //   return [item.notification_type, item.amount, item.timestamp] as string[];
      // });

      // setAllNotifications((formatted).reverse());

      const formatted: NotificationsProps[] = (allNotifications! as []).map((item: NotificationsProps) => ({
        notification_type: item.notification_type,
        amount: item.amount,
        timestamp: item.timestamp,
      }));

      setAllNotifications(formatted.reverse());

      return formatted;

    } catch (error) {

      console.log(error);

    }

  }

  // const connectWallet = async () => {

  //   try {

  //     const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });

  //     console.log("Connected Accounts", accounts[0]);

  //   } catch (error) {

  //     console.log(error);

  //   }

  // }

  const fetchData = async () => {

    try {

      getStakeNotifications();
      getUnstakeNotifications();
      getClaimRewardsNotifications();
      getAllNotification();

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
    <div className=' w-full h-full lg:max-h-[600px]  bg-newThemeColor2 flex-col p-5 md:ml-auto lg:ml-auto gap-7'>
    {/* <div className=' w-full h-full lg:max-h-[600px] lg:max-w-[450px] bg-[#9691911A] flex-col p-5 md:ml-auto lg:ml-auto gap-7'> */}

      <div className='flex items-center justify-between'>

        <span className='text-newThemeColor content-font text-xl sm:text-2xl md:text-3xl font-bold'>Transactions</span>
        <button className='text-xl md:text-2xl font-semibold text-newThemeColor border-b-2 border-newThemeColor content-font' onClick={() => setTab(3)}>View All</button>
        {/* <span className='text-[#e7e1e1] content-font'>Transactions</span>
        <button className='text-xl text-[#7C35C5] border-b-2 border-[#7C35C5] content-font' onClick={() => setTab(3)}>View All</button> */}

      </div>

      <div className='flex items-center lg:justify-start justify-center gap-5 w-full mt-5'>

        <span className={`${tab === 0 ? `border-b-2 border-newThemeColor text-newThemeColor` : ``} text-xl text-newThemeColor md:text-2xl font-semibold cursor-pointer content-font`} onClick={() => setTab(0)}>Swap</span>
        <span className={`${tab === 1 ? `border-b-2 border-newThemeColor text-newThemeColor` : ``} text-xl text-newThemeColor md:text-2xl font-semibold cursor-pointer content-font`} onClick={() => setTab(1)}>Liquidity</span>
        {/* <span className={`${tab === 2 ? `border-b-2 border-newThemeColor text-newThemeColor` : ``} text-lg cursor-pointer content-font`} onClick={() => setTab(2)}>Claimed</span> */}
        {/* <span className={`${tab === 0 ? `border-b-2 border-[#7C35C5] text-[#7C35C5]` : `text-[#e7e1e1]`} text-lg cursor-pointer content-font`} onClick={() => setTab(0)}>Staked</span>
        <span className={`${tab === 1 ? `border-b-2 border-[#7C35C5] text-[#7C35C5]` : `text-[#e7e1e1]`} text-lg cursor-pointer content-font`} onClick={() => setTab(1)}>Unstaked</span>
        <span className={`${tab === 2 ? `border-b-2 border-[#7C35C5] text-[#7C35C5]` : `text-[#e7e1e1]`} text-lg cursor-pointer content-font`} onClick={() => setTab(2)}>Claimed</span> */}

          </div>
      {
        tab === 0 &&
        (<div>

          {

            swapAndLiquidityNotifications?.slice(0, 4).map((item, index) => {

              // const event = item as ethers.EventLog;

              // const [address, amount, timestamp] = event.args;
              // console.log(address)

              const formattedAmount = ethers.formatEther(item?.amount.toString());

              const formattedTime = new Date(Number(item?.timestamp) * 1000).toLocaleDateString("en-GB");

              return (

                <TransactionDetails key={index} amount={formattedAmount} time={formattedTime} />

              )
            })

          }

        </div>)

      }

      {

        tab === 1 &&
        (<div>

          {

            unstakedNotifications?.slice(0, 4).map((item, index) => {

              // const event = item as ethers.EventLog;

              // const [address, amount, timestamp] = event.args;
              // console.log(address)


              const formattedAmount = ethers.formatEther(item?.amount.toString());

              const formattedTime = new Date(Number(item?.timestamp) * 1000).toLocaleDateString("en-GB");




              return (

                <TransactionDetails key={index} amount={formattedAmount} time={formattedTime} />

              )
            })

          }

        </div>)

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
      {

        tab === 3 &&

        (<div className='overflow-y-auto max-h-[485px]'>

          {

            allNotifications?.map((item, index) => {

              // if (Array.isArray(item) && item.length === 3) {
                // const [actionType, amount, timestamp] = item;
              // console.log(actionType)
                
            
                const formattedAmount = ethers.formatEther(item?.amount.toString());
                const formattedTimestamp = new Date(Number(item?.timestamp.toString()) * 1000).toLocaleDateString("en-GB");
            
                return (
                  <TransactionDetails key={index} amount={formattedAmount} time={formattedTimestamp} />
                );
              // }
            }
          )

        }

          {
            allNotifications?.map((item, index) => {
              const formattedAmount = ethers.formatEther(item.amount.toString());
              const formattedTimestamp = new Date(Number(item.timestamp.toString()) * 1000).toLocaleDateString("en-GB");

              return (
                <TransactionDetails
                  key={index}
                  amount={formattedAmount}
                  time={formattedTimestamp}
                />
              );
            })
          }

        </div>)

      }


    </div>
  )
}

export default DexTransactionsModal