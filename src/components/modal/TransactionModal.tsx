"use client"

import React, { useEffect, useState } from 'react'

import { STAKING_CONTRACT_ADDRESS, getAllNotifications, getRewardsClaimedNotifications, getStakedNotifications, getUnstakedNotifications } from '@/constants/readFunctions'
import { useAccount } from 'wagmi'
import { ethers, type EventLog, type Log } from 'ethers'

import { StakeABI } from '@/utils/config/ABIs/stake.abi';

import { TransactionDetailsProps, TransactionModalProps } from '@/types/types'


const TransactionDetails: React.FC<TransactionDetailsProps> = ({ amount, time }): React.JSX.Element => (

  <div className='flex flex-col items-center gap-5'>
    <div className='flex items-center justify-between md:max-w-[50%] lg:max-w-full mt-10 border-b-2 w-full pb-2 border-gray-500'>

      <span className='text-[#e7e1e1] text-lg content-font'>{amount?.slice(0, 9)} JNFTC</span>
      <span className='text-[#e7e1e1] text-lg content-font'>{time}</span>

    </div>
  </div>

)

const TransactionsModal: React.FC<TransactionModalProps> = ({stakedNotifications, setStakedNotifications}): React.JSX.Element => {

  const { address } = useAccount();

  const [tab, setTab] = useState<number>(0);

  // const [stakedNotifications, setStakedNotifications] = useState<(Log | EventLog)[]>([]);
  const [unstakedNotifications, setUnstakedNotifications] = useState<(Log | EventLog)[]>([]);
  const [claimRewardsNotifications, setClaimRewardsNotifications] = useState<(Log | EventLog)[]>([]);
  const [allNotifications, setAllNotifications] = useState<(Log | EventLog | undefined)[]>([]);

  const getStakeNotifications = async () => {

    try {

      const stakedNotifications = await getStakedNotifications(address!, STAKING_CONTRACT_ADDRESS, StakeABI as []);

      // console.log(stakedNotifications![0].args);

      setStakedNotifications(stakedNotifications?.reverse() ?? []);

    } catch (error) {

      console.log(error);

    }

  }

  const getUnstakeNotifications = async () => {

    try {

      const unstakedNotifications = await getUnstakedNotifications(address!, STAKING_CONTRACT_ADDRESS , StakeABI as []);

      // console.log(unstakedNotifications![0].args);

      setUnstakedNotifications(unstakedNotifications?.reverse() ?? []);

    } catch (error) {

      console.log(error);

    }

  }

  const getClaimRewardsNotifications = async () => {

    try {

      const claimRewardsNotifications = await getRewardsClaimedNotifications(address!, STAKING_CONTRACT_ADDRESS , StakeABI as []);

      // console.log(claimRewardsNotifications![0].args);

      setClaimRewardsNotifications(claimRewardsNotifications?.reverse() ?? []);

    } catch (error) {

      console.log(error);

    }

  }

  const getAllNotification = async () => {

    try {

      const allNotifications = await getAllNotifications(address! , STAKING_CONTRACT_ADDRESS , StakeABI as []);

      // console.log(allNotifications!.map((item: []) => console.log(item.map((item) => item.timestamp))));

      const notifications = [...allNotifications].reverse();

      setAllNotifications(notifications!);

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

  const fetchData = async() => {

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

        if(address){

          fetchData();

        }


      }, 5000);

      fetchData();

    return() => {

      clearInterval(intervalId);

    }



  }, [address])


  return (
    <div className=' w-full h-full lg:max-h-[600px] lg:max-w-[450px] bg-[#9691911A] flex-col p-5 md:ml-auto lg:ml-auto gap-7'>

      <div className='flex items-center justify-between'>

        <span className='text-[#e7e1e1] content-font'>Transactions</span>
        <button className='text-xl text-[#7C35C5] border-b-2 border-[#7C35C5] content-font' onClick={() => setTab(3)}>View All</button>

      </div>

      <div className='flex items-center lg:justify-start justify-center gap-5 w-full mt-5'>

        <span className={`${tab === 0 ? `border-b-2 border-[#7C35C5] text-[#7C35C5]` : `text-[#e7e1e1]`} text-lg cursor-pointer content-font`} onClick={() => setTab(0)}>Staked</span>
        <span className={`${tab === 1 ? `border-b-2 border-[#7C35C5] text-[#7C35C5]` : `text-[#e7e1e1]`} text-lg cursor-pointer content-font`} onClick={() => setTab(1)}>Unstaked</span>
        <span className={`${tab === 2 ? `border-b-2 border-[#7C35C5] text-[#7C35C5]` : `text-[#e7e1e1]`} text-lg cursor-pointer content-font`} onClick={() => setTab(2)}>Claimed</span>

      </div>

      {
        tab === 0 &&
        (<div>

          {

            stakedNotifications?.slice(0, 4).map((item, index) => {

              const event = item as ethers.EventLog;

              const [address, amount, timestamp] = event.args;
              console.log(address)

              const formattedAmount = ethers.formatEther(amount.toString());

              const formattedTime = new Date(Number(timestamp) * 1000).toLocaleDateString("en-GB");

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

              const event = item as ethers.EventLog;

              const [address, amount, timestamp] = event.args;
              console.log(address)


              const formattedAmount = ethers.formatEther(amount.toString());

              const formattedTime = new Date(Number(timestamp) * 1000).toLocaleDateString("en-GB");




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

              const event = item as ethers.EventLog;

              const [address, amount, timestamp] = event.args;
              console.log(address)


              const formattedAmount = ethers.formatEther(amount.toString());

              const formattedTime = new Date(Number(timestamp) * 1000).toLocaleDateString("en-GB");


              return (

                // <TransactionDetails amount={item.amount} time={item.timestamp} />
                <TransactionDetails key={index} amount={formattedAmount} time={formattedTime} />

              )
            })

          }

        </div>)

      }
      {

        tab === 3 &&

        (<div className='overflow-y-auto max-h-[500px]'>

          {

            allNotifications.map((item, index) => {

              if (Array.isArray(item) && item.length === 3) {
                const [actionType, amount, timestamp] = item;
              console.log(actionType)
                
            
                const formattedAmount = ethers.formatEther(amount.toString());
                const formattedTimestamp = new Date(Number(timestamp.toString()) * 1000).toLocaleDateString("en-GB");
            
                return (
                  <TransactionDetails key={index} amount={formattedAmount} time={formattedTimestamp} />
                );
              }
            })

        }

        </div>)

      }


    </div>
  )
}

export default TransactionsModal