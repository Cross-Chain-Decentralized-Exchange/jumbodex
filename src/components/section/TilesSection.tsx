"use client"

import React, { useEffect, useState } from 'react'
import { getTotalStakedAmount, getTotalLockedAmount, getLastClaimedAt, getNextRewardAt, getTotalRewards, STAKING_CONTRACT_ADDRESS} from '@/constants/readFunctions'
import { claimRewards } from '@/constants/writeFunctions'
import { useAccount } from 'wagmi'
import { ethers } from 'ethers'
import { StakeABI } from '@/utils/config/ABIs/stake.abi'
import { TilesSectionProps } from '@/types/types'
import { errorMsg, successMsg } from '@/utils/utilities/utilities'
import CustomGradientButton from '../shared/CustomGradientButton'
import { Button } from '../ui/button'



const TilesSection: React.FC<TilesSectionProps> = ({ lockedAmount, setLockedAmount, totalStakedAmount, setTotalStakedAmount , stakedNotifications}) => {
    const { address } = useAccount();

    const [lastClaimDate, setLastClaimDate] = useState<string>();
    const [nextRewardAt, setNextRewardAt] = useState<string>();
    const [rewardAmount, setRewardAmount] = useState<number>();
    const [isClaimingRewards , setIsClaimingRewards] = useState<boolean>(false);

    useEffect(() => {
        const intervalId = setInterval(() => {
            if (address) {
                fetchData();
            }
        }, 10000); 

        fetchData();

        return () => {
            clearInterval(intervalId);
        }
    }, [address]);

    const fetchData = async () => {
        try {
            await getStakedAmount();
            await getLockedAmount();
            await getLastClaimDate();
            await getNextRewardDate();
            await getTotalUserRewards();
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }

    const getStakedAmount = async () => {
        try {
            
            const stakedAmount = await getTotalStakedAmount(address!, STAKING_CONTRACT_ADDRESS, StakeABI as []);
            setTotalStakedAmount(Number(ethers.formatEther(stakedAmount!)));

        } catch (error) {
            console.log("Error fetching staked amount:", error);
        }
    }

    const getLockedAmount = async () => {
        try {
            
            const lockedAmount = await getTotalLockedAmount(address!, STAKING_CONTRACT_ADDRESS, StakeABI as []);

            setLockedAmount(Number(ethers.formatEther(lockedAmount!)));

        } catch (error) {
            console.log("Error fetching locked amount:", error);
        }
    }

    const getLastClaimDate = async () => {
        try {
            const lastClaimedDate = await getLastClaimedAt(address!, STAKING_CONTRACT_ADDRESS , StakeABI as []);
            const date = new Date(Number(lastClaimedDate) * 1000).toLocaleDateString("en-GB");

            setLastClaimDate(date);
        } catch (error) {
            console.log("Error fetching last claim date:", error);
        }
    }

    const getNextRewardDate = async () => {
        try {
            const nextRewardDate = await getNextRewardAt(address!, STAKING_CONTRACT_ADDRESS, StakeABI as []);
            const date = new Date(Number(nextRewardDate) * 1000).toLocaleDateString("en-GB");
            setNextRewardAt(date);
        } catch (error) {
            console.log("Error fetching next reward date:", error);
        }
    }

    const getTotalUserRewards = async () => {
        try {
            
            const amount = await getTotalRewards(address!, STAKING_CONTRACT_ADDRESS , StakeABI as []);
            const totalAmount = Number(ethers.formatEther(amount!));

            setRewardAmount(Number(totalAmount.toString().slice(0,6)));

        } catch (error) {
            console.log("Error fetching total rewards:", error);
        }
    }

    const claimUserRewards = async () => {
        try {

            setIsClaimingRewards(true);

            const receipt = await claimRewards(address!, STAKING_CONTRACT_ADDRESS, StakeABI as []);

            if (receipt!) {
                successMsg("Rewards has been claimed successfully");
                console.log(receipt);

            } else {
                errorMsg("Failed to claim the rewards");
            }
        } catch (error) {
            console.log("Error claiming rewards:", error);
        }finally{

            setIsClaimingRewards(false);

        }
    }

    return (
        <div className='flex items-center justify-center flex-col w-full h-full lg:max-h-[900px] gap-10 lg:mr-11 mx-6 sm:mx-40 lg:mx-0'>
        {/* <div className='flex items-center justify-center flex-col w-full h-full lg:max-h-[900px] gap-10 lg:mr-11 '> */}
            {/* <div className='flex items-center justify-around h-[150px] w-full bg-[#9691911A] px-5 gap-5 md:gap-0'> */}
            <div className='flex items-center justify-around h-[120px] w-full bg-newThemeColor px-5 gap-5 md:gap-0'>
                <div className='flex items-center justify-center flex-col'>
                    {/* <span className='text-[16px] font-light text-center text-[#e7e1e1] title-font'>Total Staked Amount:</span> */}
                    {/* <span className='text-[20px] font-bold text-center text-[#7C35C5] w-full content-font'>{`${totalStakedAmount?.toString().slice(0, 10) ?? 0} JNFTC`}</span> */}
                    <span className='text-[16px] font-light text-center text-newThemeColor2 title-font'>Total Staked Amount:</span>
                    <span className='text-[20px] font-bold text-center text-newThemeColor2 w-full content-font'>{`${totalStakedAmount?.toString().slice(0, 10) ?? 0} JNFTC`}</span>
                </div>

                <div className='h-full w-[2px] opacity-40 bg-slate-600'></div>

                <div className='flex items-center justify-center flex-col'>
                    <span className='text-[16px] font-light text-center text-newThemeColor2 content-font'>Total Locked Amount:</span>
                    <span className='text-[20px] font-bold text-center text-newThemeColor2 w-full content-font'>{`${lockedAmount?.toString() ?? 0} JNFTC`}</span>
                    {/* <span className='text-[16px] font-light text-center text-[#e7e1e1] content-font'>Total Locked Amount:</span>
                    <span className='text-[20px] font-bold text-center text-[#7C35C5] w-full content-font'>{`${lockedAmount?.toString() ?? 0} JNFTC`}</span> */}
                </div>
            </div>

            {/* <div className='flex items-center justify-center flex-row flex-wrap sm:flex-nowrap sm:gap-8 gap-12 min-h-[220px] h-full md:h-[220px] w-full lg:max-w-[648px]'>
                <div className='flex items-center justify-center flex-col bg-newThemeColor2 min-h-[150px] h-full w-[43%] max-w-[50%] px-5'> */}
            <div className='flex items-center justify-center flex-row flex-wrap sm:flex-nowrap sm:gap-8 gap-7 lg:gap-12 min-h-[120px] h-full md:h-[120px] w-full lg:max-w-[648px]'>
                <div className='flex items-center justify-center flex-col bg-newThemeColor min-h-[100px] h-full w-[43%] max-w-[50%] px-5'>
                    <span className='md:text-[16px] text-[14px]  font-light w-full text-center text-newThemeColor2 content-font'>Last Claimed At:</span>
                {/* <div className='flex items-center justify-center flex-col bg-[#9691911A] min-h-[150px] h-full w-[43%] max-w-[50%] px-5'> */}
                    {/* <span className='md:text-[16px] text-[14px]  font-light w-full text-center text-[#e7e1e1] content-font'>Last Claimed At:</span> */}

                    {
                        stakedNotifications?.length > 0 ?

                        // <span className='md:text-[20px] text-[14px] font-semibold  md:font-bold text-center w-full text-[#e7e1e1] content-font'>{lastClaimDate ?? "Fetching..."}</span>
                        <span className='md:text-[20px] text-[14px] font-semibold  md:font-bold text-center w-full text-newThemeColor2 content-font'>{lastClaimDate ?? "Fetching..."}</span>
                        :
                        // <span className='md:text-[20px] text-[14px] font-semibold  md:font-bold text-center w-full text-[#e7e1e1] content-font'>{"Stake First"}</span>
                        <span className='md:text-[20px] text-[14px] font-semibold  md:font-bold text-center w-full text-newThemeColor2 content-font'>{"Stake First"}</span>

                    }
                </div>

                {/* <div className='flex items-center justify-center flex-col bg-newThemeColor2 min-h-[150px] h-full w-[43%] max-w-[50%] px-5'> */}
                <div className='flex items-center justify-center flex-col bg-newThemeColor min-h-[100px] h-full w-[43%] max-w-[50%] px-5'>
                    <span className='md:text-[16px] text-[14px] font-light w-full text-center text-newThemeColor2 content-font'>Next Reward At:</span>
                {/* <div className='flex items-center justify-center flex-col bg-[#9691911A] min-h-[150px] h-full w-[43%] max-w-[50%] px-5'>
                    <span className='md:text-[16px] text-[14px] font-light w-full text-center text-[#e7e1e1] content-font'>Next Reward At:</span> */}

                    {
                        totalStakedAmount > 0 ? 
                        // <span className='md:text-[20px] text-[14px] font-bold  text-center w-full text-[#e7e1e1] content-font'>{nextRewardAt ?? "Fetching..."}</span>
                        <span className='md:text-[20px] text-[14px] font-bold  text-center w-full text-newThemeColor2 content-font'>{nextRewardAt ?? "Fetching..."}</span>
                        :
                        <span className='md:text-[20px] text-[14px] font-bold  text-center w-full text-newThemeColor2 content-font'>{"Stake First"}</span>


                    }
                </div>

                {/* <div className='flex items-center justify-center flex-col bg-[#9691911A] min-h-[150px] h-full w-[43%] max-w-[50%] gap-5 px-2'> */}
                {/* <div className='flex items-center justify-center flex-col bg-newThemeColor2 min-h-[150px] h-full w-[43%] max-w-[50%] gap-5 px-2'> */}
                <div className='flex items-center justify-center flex-col bg-newThemeColor min-h-[100px] h-full w-[43%] max-w-[50%] gap-5 px-2'>
                    <div className='flex items-center justify-start flex-col w-full'>
                        <span className='md:text-[16px] text-[14px] font-light w-full text-center text-newThemeColor2 content-font'>Available Rewards:</span>
                        <span className='md:text-[20px] text-[14px] font-bold text-center w-full text-newThemeColor2 content-font'>{`${rewardAmount! ?? 0} JNFTC`}</span>
                        {/* <span className='md:text-[16px] text-[14px] font-light w-full text-center text-[#e7e1e1] content-font'>Available Rewards:</span>
                        <span className='md:text-[20px] text-[14px] font-bold text-center w-full text-[#7C35C5] content-font'>{`${rewardAmount! ?? 0} JNFTC`}</span> */}
                    </div>

                    <div className='flex items-center justify-center w-full'>
                        <Button variant={"claimRewards"} size={"claimRewards"} className='text-newThemeColor font-semibold border-newThemeColor2' onClick={claimUserRewards} disabled={!rewardAmount || isClaimingRewards}>Claim Rewards</Button>
                        {/* <CustomGradientButton name='Claim Rewards' size='lg' className='h-[3rem] w-[10rem] hover:bg-transparent content-font disabled:opacity-50 hover:text-[#e7e1e1]' disabled={!rewardAmount || isClaimingRewards} onClick={claimUserRewards}/> */}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TilesSection;
