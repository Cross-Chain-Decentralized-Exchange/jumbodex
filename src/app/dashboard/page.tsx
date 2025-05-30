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


const Page = (): React.JSX.Element => {

      const { address } = useAccount();
            // const chainId = getChainId(wagmiConfig);
            const chainId = useChainId();
            const router = useRouter();
            const {switchChainAsync} = useSwitchChain();

    const [totalStakedAmount , setTotalStakedAmount] = useState<number>(0);
    const [lockedAmount, setLockedAmount] = useState<number>(0);
    // const [stakedNotifications, setStakedNotifications] = useState<(Log | EventLog)[]>([]);
    const [stakedNotifications, setStakedNotifications] = useState<NotificationsProps[]>([]);
    
       useEffect(() => {
  
      if(!address){
  
        router?.push("/");
  
      }
  
      if(chainId !== ProtoJumbo.id){
  
        console.log("current chain id is", chainId);
  
        // switchChain()
  
        switchChainAsync({chainId: ProtoJumbo.id})
        
      }
  
      console.log("current chain id is", chainId);
  
      
    }, [address, chainId])

    return (

        <>

            <div className='flex items-center justify-end h-full w-full max-w-[120rem] mx-auto px-5'>

                    <SubHeadingSection 
                    
                        lockedAmount={lockedAmount}
                        totalStakedAmount={totalStakedAmount}

                    />


            </div>

            <div className='flex items-stretch justify-center flex-col-reverse max-w-[120rem] lg:flex-row w-full m-5 mx-auto px-5 mb-20'>

                <div className='lg:w-[58%] w-full h-[58%] lg:h-full xl:border-r-2 border-gray-500 border-opacity-40 flex items-center justify-center gap-8 flex-col'>

                    <div className='flex items-center justify-start w-full'>

                        <TilesSection 
                        
                            lockedAmount={lockedAmount!}
                            setLockedAmount={setLockedAmount!}
                            totalStakedAmount={totalStakedAmount}
                            setTotalStakedAmount={setTotalStakedAmount}
                            stakedNotifications={stakedNotifications}



                        />

                    </div>

                    <div className='flex items-center justify-start w-full'>

                        <RulesLayout />

                    </div>


                </div>

                <div className='lg:w-[42%] w-full h-[42%] lg:h-full '>

                    <div className='lg:ml-5 mb-5'>

                        <TransactionsModal 

                            stakedNotifications={stakedNotifications}
                            setStakedNotifications={setStakedNotifications}

                        
                        />

                    </div>

                </div>


            </div>


        </>




    )
}

export default Page