"use client"

import SwapModal from '@/components/modal/SwapModal';
import React, { useEffect } from 'react';

import { ProtoJumbo } from '@/utils/config/chain';
import { useRouter } from 'next/navigation';
import { useAccount, useChainId, useSwitchChain } from 'wagmi';

import Header from '@/components/shared/Header';
import Image from 'next/image';


const Page = (): React.JSX.Element => {

  const { address } = useAccount();
  const chainId = useChainId();
  const router = useRouter();
  const { switchChainAsync } = useSwitchChain();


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

    <div className='flex items-center justify-center flex-col w-full'>

      <div className='w-full flex items-center justify-center relative'>

        <Image

          src={"/assets/SwapPage/SwapNewBg.jpg"}
          height={1000}
          width={1000}
          alt='SwapBG'
          className='w-screen h-screen bg-cover'
          loading='eager'

        />

      </div>

      <div className='absolute top-0 w-full'>

        <Header/>


      </div>

      <div className='flex items-center justify-center mt-20 gap-12 md:gap-16 flex-col mx-5 absolute w-full'>

        <div className='flex justify-center items-center  w-full flex-col gap-2 md:gap-4'>

          <span className="text-[#FFFFFF] text-3xl md:text-6xl font-semibold title-font">Swap</span>

          <span className='text-[#FFFFFF] text-2xl md:text-3xl font-normal content-font'>Fast, Fair And Flexible</span>

        </div>

        <div className='w-full flex justify-center xl:justify-center xl:max-w-[115rem]'>
          <SwapModal />

        </div>


      </div>

    </div>


  )
}

export default Page