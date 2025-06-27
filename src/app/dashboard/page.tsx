"use client"

import React, { useEffect, useState } from 'react'
import SubHeadingSection from '@/components/section/SubHeadingSection'
import TilesSection from '@/components/section/TilesSection'
import RulesLayout from '@/components/layout/RulesLayout'
import TransactionsModal from '@/components/modal/TransactionModal'
import { EventLog, Log } from 'ethers'
import { NotificationsProps } from '@/types/types'
import { useAccount, useChainId, useSwitchChain } from 'wagmi'
import { useRouter } from 'next/navigation'
import { ProtoJumbo } from '@/utils/config/chain'

import Image from 'next/image'
import Header from '@/components/shared/Header'
import DexTransactionsModal from '@/components/modal/DexTransactionModal'


const Page = (): React.JSX.Element => {

    const { address } = useAccount();
    // const chainId = getChainId(wagmiConfig);
    const chainId = useChainId();
    const router = useRouter();
    const { switchChainAsync } = useSwitchChain();

    const [totalStakedAmount, setTotalStakedAmount] = useState<number>(0);
    const [lockedAmount, setLockedAmount] = useState<number>(0);
    // const [stakedNotifications, setStakedNotifications] = useState<(Log | EventLog)[]>([]);
    const [stakedNotifications, setStakedNotifications] = useState<NotificationsProps[]>([]);
    // const [swapAndLiquidityNotifications, setSwapAndLiquidityNotifications] = useState<(EventLog | Log)[]>([])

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

        <div className='relative bg-cover bg-center bg-[url("/assets/Dashboard/DashboardBgNew.jpg")] min-h-screen'>


        <div className='flex items-center gap-5 flex-col md:mx-0'>

{/* 
            <div className='flex items-center justify-center w-full h-screen relative'>

                <Image

                    src={"/assets/Dashboard/DashboardBgNew.jpg"}
                    alt='Dashboard'
                    height={1000}
                    width={1000}
                    priority
                    className='w-screen h-screen bg-cover'

                />

            </div> */}
           {/* <div className="relative w-full h-screen xl:hidden">
  <Image
    src="/assets/Dashboard/DashboardBgNew.jpg"
    alt="Dashboard"
    height={1000}
    width={1000}
    className="object-cover w-full h-full"
    priority
  />
</div> */}


            <div className='relative w-full top-0'>

                <Header />

            </div>


            <div className='flex items-center justify-end  w-full max-w-[120rem] mx-auto px-5  relative mt-10'>

                <SubHeadingSection

                    lockedAmount={lockedAmount}
                    totalStakedAmount={totalStakedAmount}

                />


            </div>

            <div className='flex items-stretch justify-center flex-col-reverse max-w-[120rem] lg:flex-row w-full m-5 mx-auto px-5 relative mt-5'>

                {/* <div className='lg:w-[58%] w-full h-[58%] lg:h-full xl:border-r-2 border-gray-500 border-opacity-40 flex items-center justify-center gap-8 flex-col'> */}
                <div className='lg:w-[58%] w-full h-[58%] lg:h-full flex items-center justify-center gap-8 flex-col'>

                    <div className='flex items-center justify-start w-full'>

                        <TilesSection

                            lockedAmount={lockedAmount!}
                            setLockedAmount={setLockedAmount!}
                            totalStakedAmount={totalStakedAmount}
                            setTotalStakedAmount={setTotalStakedAmount}
                            stakedNotifications={stakedNotifications}



                        />

                    </div>


                    <div className='w-full h-[42%] lg:h-full flex items-center justify-center'>

                        <div className='lg:mr-12 mb-5 w-full flex justify-start mx-6 sm:mx-40 lg:mx-0'>

                            <TransactionsModal

                                stakedNotifications={stakedNotifications}
                                setStakedNotifications={setStakedNotifications}


                            />

                        </div>

                    </div>

                    {/* <div className='flex items-center justify-start w-full'>

                    <RulesLayout />

                    </div> */}


                </div>


                <div className='lg:w-[42%] w-full h-[42%] lg:h-full'>

                        <div className='lg:ml-5 mb-5 mx-6 sm:mx-40 lg:mx-0'>

                            <DexTransactionsModal

                                // swapAndLiquidityNotifications={swapAndLiquidityNotifications}
                                // setSwapAndLiquidityNotifications={setSwapAndLiquidityNotifications}


                            />

                        </div>

                    </div>
                


            </div>

        </div>

        </div>





    )
}

export default Page