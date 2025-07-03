"use client"

import React, { useEffect, useState } from 'react'

import { getAllNotifications } from '@/constants/readFunctions'
import { ethers } from 'ethers'
import { useAccount } from 'wagmi'

import { StakeABI } from '@/utils/config/ABIs/stake.abi'

import { NotificationsProps, TransactionDetailsProps, TransactionModalProps } from '@/types/types'
import { STAKING_CONTRACT_ADDRESS } from '@/utils/config/addressesConfig'


const TransactionDetails: React.FC<TransactionDetailsProps> = ({ amount, time }): React.JSX.Element => (

  <div className='flex flex-col items-center gap-5'>
    <div className='flex items-center justify-between md:max-w-[50%] lg:max-w-full mt-10 border-b-2 w-full pb-2 border-gray-500'>

      <span className='text-newThemeColor2 text-lg md:text-xl content-font'>{amount?.slice(0, 9)} JNFTC</span>
      <span className='text-newThemeColor2 text-lg md:text-xl content-font'>{time}</span>

    </div>
  </div>

)

const TransactionsModal: React.FC<TransactionModalProps> = ({ stakedNotifications, setStakedNotifications }): React.JSX.Element => {

  const { address } = useAccount();

  const [tab, setTab] = useState<number>(0);

  const [allNotifications, setAllNotifications] = useState<NotificationsProps[]>([]);
  const [claimRewardsNotifications, setClaimRewardsNotifications] = useState<NotificationsProps[]>([]);
  const [unstakedNotifications, setUnstakedNotifications] = useState<NotificationsProps[]>([]);
  
  const getStakeNotifications = async () => {

    try {


      const allNotifications = await getAllNotification();

      const stakedNotifications = (allNotifications as [])?.filter((item: NotificationsProps) => item?.notification_type === "staked");



      setStakedNotifications(stakedNotifications ?? []);

    } catch (error) {

      console.log(error);

    }

  }

  const getUnstakeNotifications = async () => {

    try {

      const allNotifications = await getAllNotification();


      console.log("The unstaked allNotifications are from line 68 are", allNotifications);

      const unstakedNotifications = (allNotifications! as [])?.filter((item: NotificationsProps) => item?.notification_type === "Unstaked");

      console.log("The unstaked Notifications are ", unstakedNotifications);


      setUnstakedNotifications(unstakedNotifications ?? []);

    } catch (error) {

      console.log(error);

    }

  }

  const getClaimRewardsNotifications = async () => {

    try {


      const allNotifications  = await getAllNotifications(address!, STAKING_CONTRACT_ADDRESS, StakeABI as []);

      const claimRewardNotifications = (allNotifications! as [])?.filter((item: NotificationsProps) => item?.notification_type === "ClaimedRewards");

      setClaimRewardsNotifications(claimRewardNotifications.reverse() ?? []);

    } catch (error) {

      console.log(error);

    }

  }

  const getAllNotification = async () => {

    try {


      const allNotifications = await getAllNotifications(address!, STAKING_CONTRACT_ADDRESS, StakeABI as []);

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
    <div className=' w-full h-full lg:max-h-[600px]  bg-newThemeColor flex-col p-5 md:ml-auto lg:ml-auto gap-7'>

      <div className='flex items-center justify-between'>

        <span className='text-newThemeColor2 content-font text-xl sm:text-2xl md:text-3xl font-bold'>Transactions</span>
        <button className='text-xl md:text-2xl font-semibold text-newThemeColor2 border-b-2 border-newThemeColor2 content-font' onClick={() => setTab(3)}>View All</button>


      </div>

      <div className='flex items-center lg:justify-start justify-center gap-5 w-full mt-5'>

        <span className={`${tab === 0 ? `border-b-2 border-newThemeColor2 text-newThemeColor2` : ``} text-xl md:text-2xl text-newThemeColor2 font-semibold cursor-pointer content-font`} onClick={() => setTab(0)}>Staked</span>
        <span className={`${tab === 1 ? `border-b-2 border-newThemeColor2 text-newThemeColor2` : ``} text-xl md:text-2xl text-newThemeColor2 font-semibold cursor-pointer content-font`} onClick={() => setTab(1)}>Unstaked</span>
        <span className={`${tab === 2 ? `border-b-2 border-newThemeColor2 text-newThemeColor2` : ``} text-xl md:text-2xl text-newThemeColor2 font-semibold cursor-pointer content-font`} onClick={() => setTab(2)}>Claimed</span>


          </div>
      {
        tab === 0 &&
        (<div>

          {

            stakedNotifications?.slice(0, 4).map((item, index) => {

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

        tab === 2 &&

        (<div>

          {

            claimRewardsNotifications?.slice(0, 4).map((item, index) => {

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

        tab === 3 &&

        (<div className='overflow-y-auto max-h-[250px]'>

          {

            allNotifications?.map((item, index) => {
                
            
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

export default TransactionsModal