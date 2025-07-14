"use client"

import TransactionsModal from '@/components/modal/TransactionModal'
import SubHeadingSection from '@/components/section/SubHeadingSection'
import TilesSection from '@/components/section/TilesSection'
import { NotificationsProps } from '@/types/types'
import { ProtoJumbo } from '@/utils/config/chain'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { useAccount, useChainId, useSwitchChain } from 'wagmi'

import DexTransactionsModal from '@/components/modal/DexTransactionModal'
import Header from '@/components/shared/Header'
import UserTokenBalanceModal from '@/components/modal/UserTokenBalanceModal'


const Page = (): React.JSX.Element => {

    const { address } = useAccount();
    const chainId = useChainId();
    const router = useRouter();
    const { switchChainAsync } = useSwitchChain();

    const [totalStakedAmount, setTotalStakedAmount] = useState<number>(0);
    const [lockedAmount, setLockedAmount] = useState<number>(0);

    const [stakedNotifications, setStakedNotifications] = useState<NotificationsProps[]>([]);

    useEffect(() => {

        if (!address) {

            router?.push("/");

        }

        if (chainId !== ProtoJumbo.id) {

            console.log("current chain id is", chainId);

            switchChainAsync({ chainId: ProtoJumbo.id })

        }

        console.log("current chain id is", chainId);


    }, [address, chainId])

    return (

        <div className='relative bg-cover bg-center bg-[url("/assets/Dashboard/DashboardBgNew.jpg")] min-h-screen'>


        <div className='flex items-center gap-5 flex-col md:mx-0'>

            <div className='relative w-full top-0'>

                <Header />

            </div>


            <div className='flex items-center justify-end  w-full max-w-[120rem] mx-auto px-5  relative mt-10'>

                {/* <SubHeadingSection

                    lockedAmount={lockedAmount}
                    totalStakedAmount={totalStakedAmount}

                /> */}


            </div>

            <div className='flex items-stretch justify-center flex-col-reverse max-w-[120rem] lg:flex-row w-full m-5 mx-auto px-5 relative mt-5'>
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


                </div>

            
                <div className='flex items-center justify-center flex-col lg:w-[42%] w-full h-[42%] lg:h-full'>

                     <div className='w-full h-full'>

                        <div className='lg:ml-5 mb-5 mx-6 sm:mx-40 lg:mx-0'>

                            <DexTransactionsModal

                            />

                        </div>

                    </div>

                             <div className='w-full h-full'>

                        <div className='lg:ml-5 mb-5 mx-6 sm:mx-40 lg:mx-0'>

                            <UserTokenBalanceModal

                            />

                        </div>
                

                    </div>

                  
                </div>
               

                     {/* <div className='lg:w-[42%] w-full h-[42%] lg:h-full'>

                        <div className='lg:ml-5 mb-5 mx-6 sm:mx-40 lg:mx-0'>

                            <DexTransactionsModal

                            />

                        </div>

                    </div> */}


            </div>

        </div>

        </div>





    )
}

export default Page