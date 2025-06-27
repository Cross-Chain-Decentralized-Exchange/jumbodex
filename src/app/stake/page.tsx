"use client"

import StakeModal from '@/components/modal/StakeModal';
import UnstakeModal from '@/components/modal/UnstakeModal';
import { STAKING_CONTRACT_ADDRESS, getRewardRatePerYear, getTotalLockedAmount, getTotalRewards, getTotalStakedAmount } from '@/constants/readFunctions';
import { StakeABI } from '@/utils/config/ABIs/stake.abi';
import { ProtoJumbo } from '@/utils/config/chain';
import { ethers } from 'ethers';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { useAccount, useChainId, useSwitchChain } from 'wagmi';

import Image from 'next/image';
import Header from '@/components/shared/Header';

const Page = (): React.JSX.Element => {

    const { address } = useAccount();
    // const chainId = getChainId(wagmiConfig);
    const chainId = useChainId();
    const router = useRouter();
    const { switchChainAsync } = useSwitchChain();

    const [activeTab, setActiveTab] = useState<number>(0);
    const [availableTokenAmount, setAvailableTokenAmount] = useState<number>(0);
    const [totalStakedAmount, setTotalStakedAmount] = useState<number>(0);
    const [lockedAmount, setLockedAmount] = useState<number>(0);
    const [rewardAmount, setRewardAmount] = useState<number>(0);
    const [rewardRate, setRewardRate] = useState<number>(0);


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

    const getTotalUserRewards = async () => {
        try {

            const amount = await getTotalRewards(address!, STAKING_CONTRACT_ADDRESS, StakeABI as []);
            const totalAmount = Number(ethers.formatEther(amount!));

            setRewardAmount(Number(totalAmount.toString().slice(0, totalAmount?.toString()?.indexOf(".") + 5)));

        } catch (error) {
            console.log("Error fetching total rewards:", error);
        }
    }

    const getRewardRate = async () => {

        try {

            const rewardRate = await getRewardRatePerYear();

            setRewardRate(Number(rewardRate) / 100);

        } catch (error) {

            console.log(error);

        }

    }

    const fetchData = async () => {

        try {

            await getStakedAmount();
            await getLockedAmount();
            await getTotalUserRewards();

        } catch (error) {

            console.log(error);

        }

    }

    useEffect(() => {

        const intervalId = setInterval(async () => {

            if (address) {
                await fetchData();
            }

        }, 5000);

        getRewardRate();

        return () => {

            clearInterval(intervalId);

        }


    }, [address, totalStakedAmount, lockedAmount, rewardRate, rewardRate])

    useEffect(() => {

        if (!address) {

            router?.push("/");

        }

        if (chainId !== ProtoJumbo.id) {

            console.log("current chain id is", chainId);

            // switchChain()

            switchChainAsync({ chainId: ProtoJumbo.id })

        }

        console.log("current chain id is", chainId);


    }, [address, chainId])

    return (
        <div className='flex items-center justify-center gap-10 flex-col'>

            <div className='flex items-center justify-center relative'>

                <Image
                
                    src={"/assets/StakePage/StakeBgNew.jpg"}
                    alt='Stake'
                    height={1000}
                    width={1000}
                    className='h-screen w-screen bg-cover'
                    loading='eager'

                />

            </div>
            {/* <div className='flex items-center justify-center relative xl:hidden'>

                <Image
                
                    src={"/assets/StakePage/StakeBgNew.jpg"}
                    alt='Stake'
                    height={1000}
                    width={1000}
                    className='h-screen w-screen bg-cover'
                    loading='eager'

                />

            </div> */}

            <div className='w-full absolute top-0'>

                    <Header/>

            </div>

            <div className='flex items-center justify-center flex-col gap-12 mt-20 md:gap-16 w-full absolute'>

                {/* <div className='flex items-center justify-center flex-row gap-10 xl:justify-start xl:items-start xl:max-w-[95rem] w-full'> */}
                <div className='flex items-center justify-center flex-row gap-10 w-full'>

                    <span className={`text-2xl sm:text-3xl md:text-5xl ${activeTab === 0 ? "text-[#FFFFFF] border-[#FFFFFF] border-b-2 font-semibold" : "text-[#e7e1e1]  font-normal"} pb-2 cursor-pointer content-font`} onClick={() => setActiveTab(0)}>Stake</span>
                    <span className={`text-2xl sm:text-3xl md:text-5xl ${activeTab === 1 ? "text-[#FFFFFF] border-[#FFFFFF] border-b-2 font-semibold" : "text-[#e7e1e1]  font-normal"}  pb-2 cursor-pointer content-font`} onClick={() => setActiveTab(1)}>Unstake</span>

                    {/* <div className={`${activeTab === 0 ? "text-[#7C35C5] border-[#7C35C5] font-semibold" : "text-[#e7e1e1] border-white font-normal"} text-3xl cursor-pointer border-b-2 pb-2 content-font`} onClick={() => setActiveTab(0)}>Stake</div>
                    <div className={`${activeTab === 1 ? "text-[#7C35C5] border-[#7C35C5] font-semibold" : "text-[#e7e1e1] border-white font-normal"} text-3xl cursor-pointer border-b-2 pb-2 content-font`} onClick={() => setActiveTab(1)}>Unstake</div> */}

                </div>

                {/* <div className='flex items-center justify-center w-full xl:justify-start xl:max-w-[115rem]'> */}
                <div className='flex items-center justify-center w-full'>

                    {
                        activeTab === 0 ?

                            <StakeModal
                                totalStakedAmount={totalStakedAmount}
                                rewardRate={rewardRate}
                            />
                            :
                            <UnstakeModal
                                availableTokenAmount={availableTokenAmount}
                                setAvailableTokenAmount={setAvailableTokenAmount}
                                totalStakedAmount={totalStakedAmount}
                                lockedAmount={lockedAmount}
                                rewardAmount={rewardAmount}
                            />

                    }

                </div>

            </div>


                {/* <div className='flex items-center justify-center absolute bottom-28 w-full'>

                    <h2 className='text-white text-3xl'>This is the sample disclaimer</h2>

                </div> */}



        </div>
    )
}

export default Page