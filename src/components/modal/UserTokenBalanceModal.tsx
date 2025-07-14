"use client"

import React, { useEffect, useState } from 'react'

import { getAllNotifications, getUserTokensList } from '@/constants/readFunctions'
import { ethers } from 'ethers'
import { useAccount } from 'wagmi'

import { StakeABI } from '@/utils/config/ABIs/stake.abi'

import { NotificationsProps, TransactionDetailsProps, TransactionModalProps, UserTokenBalanceProps } from '@/types/types'
import { STAKING_CONTRACT_ADDRESS } from '@/utils/config/addressesConfig'
import { errorMsg } from '@/utils/utilities/utilities'
import { tokenConfig } from '@/utils/config/tokenConfig'


const UserTokensDetails: React.FC<UserTokenBalanceProps> = ({ address, balance }): React.JSX.Element => {

    const symbol = tokenConfig?.find((token) => token?.value?.toString()?.toLowerCase() === address?.toString()?.toLowerCase())?.label;

    return(

  <div className='flex flex-col items-center gap-5 w-full'>
    <div className='flex items-center justify-between md:max-w-[50%] lg:max-w-full mt-10 border-b-2 w-full pb-2 border-gray-500'>

      <span className='text-newThemeColor2 text-lg md:text-xl content-font'>{symbol}</span>
      <span className='text-newThemeColor2 text-lg md:text-xl content-font'>{balance}</span>

    </div>
  </div>

)

}

const UserTokenBalanceModal = (): React.JSX.Element => {

  const { address } = useAccount();

  const [tab, setTab] = useState<number>(0);

  const [stakedNotifications, setStakedNotifications] = useState([])


  const [allNotifications, setAllNotifications] = useState<NotificationsProps[]>([]);
  const [claimRewardsNotifications, setClaimRewardsNotifications] = useState<NotificationsProps[]>([]);
  const [unstakedNotifications, setUnstakedNotifications] = useState<NotificationsProps[]>([]);

  const [userTokenList, setUserTokenList] = useState<UserTokenBalanceProps[]>([]);
  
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

  const getAllUserTokensDetails = async() => {

    try {
        
        const userTokensDetails = await getUserTokensList(address!);

        if(userTokensDetails){

            setUserTokenList(userTokensDetails);

        }else{

            errorMsg("Failed To Get User Tokens Details");
            return;

        }


    } catch (error) {

        console.log(error);
        
    }

  }


  const fetchData = async () => {

    try {

    //   getStakeNotifications();
    //   getUnstakeNotifications();
    //   getClaimRewardsNotifications();
    //   getAllNotification();

        getAllUserTokensDetails();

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



  }, [])


  return (
    <div className=' w-full h-full lg:max-h-[600px]  bg-newThemeColor flex-col p-5 md:ml-auto lg:ml-auto gap-7'>

      <div className='flex items-center justify-between'>

        <span className='text-newThemeColor2 content-font text-xl sm:text-2xl md:text-3xl font-bold'>Your Tokens List</span>
        {/* <button className='text-xl md:text-2xl font-semibold text-newThemeColor2 border-b-2 border-newThemeColor2 content-font' onClick={() => setTab(3)}>View All</button> */}

      </div>

      <div className='flex items-center justify-center w-full mt-5 flex-col'>

        <div className='overflow-y-auto max-h-[150px] w-full'>
        {

            userTokenList?.length > 0 ? 

            userTokenList?.map((userToken: UserTokenBalanceProps, index) => {

                const {address, balance} = userToken;

                return(

                    <UserTokensDetails key={index} address={address} balance={balance}/>


                )

            })
        
            :

            <span className='font-semibold text-newThemeColor2 text-xl'>You Dont Have Any Token Balance</span> 

        }

        </div>



      </div>


    </div>
  )
}

export default UserTokenBalanceModal



{/* <div className='flex items-center lg:justify-start justify-center gap-5 w-full mt-5'>

        <span className={`${tab === 0 ? `border-b-2 border-newThemeColor2 text-newThemeColor2` : ``} text-xl md:text-2xl text-newThemeColor2 font-semibold cursor-pointer content-font`} onClick={() => setTab(0)}>Staked</span>
        <span className={`${tab === 1 ? `border-b-2 border-newThemeColor2 text-newThemeColor2` : ``} text-xl md:text-2xl text-newThemeColor2 font-semibold cursor-pointer content-font`} onClick={() => setTab(1)}>Unstaked</span>
        <span className={`${tab === 2 ? `border-b-2 border-newThemeColor2 text-newThemeColor2` : ``} text-xl md:text-2xl text-newThemeColor2 font-semibold cursor-pointer content-font`} onClick={() => setTab(2)}>Claimed</span>


    //       </div> */}
    //   {
    //     tab === 0 &&
    //     (<div>

    //       {

    //         stakedNotifications?.slice(0, 4).map((item, index) => {

    //           const formattedAmount = ethers.formatEther(item?.amount.toString());

    //           const formattedTime = new Date(Number(item?.timestamp) * 1000).toLocaleDateString("en-GB");

    //           return (

    //             <TransactionDetails key={index} amount={formattedAmount} time={formattedTime} />

    //           )
    //         })

    //       }

    //     </div>)

    //   }

    //   {

    //     tab === 1 &&
    //     (<div>

    //       {

    //         unstakedNotifications?.slice(0, 4).map((item, index) => {

    //           const formattedAmount = ethers.formatEther(item?.amount.toString());

    //           const formattedTime = new Date(Number(item?.timestamp) * 1000).toLocaleDateString("en-GB");




    //           return (

    //             <TransactionDetails key={index} amount={formattedAmount} time={formattedTime} />

    //           )
    //         })

    //       }

    //     </div>)

    //   }


    //   {

    //     tab === 2 &&

    //     (<div>

    //       {

    //         claimRewardsNotifications?.slice(0, 4).map((item, index) => {

    //           const formattedAmount = ethers.formatEther(item?.amount.toString());

    //           const formattedTime = new Date(Number(item?.timestamp) * 1000).toLocaleDateString("en-GB");


    //           return (

    //             <TransactionDetails key={index} amount={formattedAmount} time={formattedTime} />

    //           )
    //         })

    //       }

    //     </div>)

    //   }
    //   {

    //     tab === 3 &&

    //     (<div className='overflow-y-auto max-h-[250px]'>

    //       {

    //         allNotifications?.map((item, index) => {
                
            
    //             const formattedAmount = ethers.formatEther(item?.amount.toString());
    //             const formattedTimestamp = new Date(Number(item?.timestamp.toString()) * 1000).toLocaleDateString("en-GB");
            
    //             return (
    //               <TransactionDetails key={index} amount={formattedAmount} time={formattedTimestamp} />
    //             );
    //           // }
    //         }
    //       )

    //     }

    //       {
    //         allNotifications?.map((item, index) => {
    //           const formattedAmount = ethers.formatEther(item.amount.toString());
    //           const formattedTimestamp = new Date(Number(item.timestamp.toString()) * 1000).toLocaleDateString("en-GB");

    //           return (
    //             <TransactionDetails
    //               key={index}
    //               amount={formattedAmount}
    //               time={formattedTimestamp}
    //             />
    //           );
    //         })
    //       }

    //     </div>)

    //   }