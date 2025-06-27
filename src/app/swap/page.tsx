"use client"

import SwapModal from '@/components/modal/SwapModal';
import { base_url } from '@/constants/readFunctions';
import wagmiConfig from '@/utils/config/wagmiConfig';
import React, { useEffect } from 'react';

import { useAccount } from 'wagmi';
import { getChainId } from 'wagmi/actions';
import { useRouter } from 'next/navigation';
import { ProtoJumbo } from '@/utils/config/chain';
import { useSwitchChain } from 'wagmi';
import { useChainId } from 'wagmi';

import Image from 'next/image';
import Header from '@/components/shared/Header';


const Page = (): React.JSX.Element => {

  const { address } = useAccount();
  // const chainId = getChainId(wagmiConfig);
  const chainId = useChainId();
  const router = useRouter();
  const { switchChainAsync } = useSwitchChain();

  // useEffect(() => {

  //   const run = async() => {

  //     try {

  //       console.log("The Address is", address);

  //       const amountIn = ethers.parseUnits('10', 18);

  //       await swap(address!,amountIn, DEX_CONTRACT, DexABI);

  //     } catch (error) {

  //       console.log(error);

  //     }

  //   }

  //   run();

  // }, [])

  const switchChain = async () => {

    try {

      await switchChainAsync({ chainId: ProtoJumbo.id })


    } catch (error) {

      console.log(error);

    }

  }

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

    <div className='flex items-center justify-center flex-col w-full'>

      <div className='w-full flex items-center justify-center relative'>

        <Image

          // src={"/assets/SwapPage/SwapBg.gif"}
          src={"/assets/SwapPage/SwapNewBg.jpg"}
          height={1000}
          width={1000}
          alt='SwapBG'
          className='w-screen h-screen bg-cover'
          loading='eager'

        />

      </div>
      {/* <div className='w-full flex items-center justify-center relative xl:hidden'>

        <Image

          src={"/assets/SwapPage/SwapBgNew.jpg"}
          height={1000}
          width={1000}
          alt='SwapBG'
          className='w-screen h-screen bg-cover'
          loading='eager'

        />

      </div> */}

      <div className='absolute top-0 w-full'>

        <Header/>


      </div>

      <div className='flex items-center justify-center mt-20 gap-12 md:gap-16 flex-col mx-5 absolute w-full'>



        {/* <div className='flex items-center justify-center flex-col gap-2'> */}
        {/* <div className='flex items-center justify-center flex-col gap-4'> */}
        {/* <div className='flex justify-center items-center xl:justify-start xl:items-start xl:max-w-[88rem] w-full flex-col gap-4'> */}
        <div className='flex justify-center items-center  w-full flex-col gap-2 md:gap-4'>

          {/* <span className='text-transparent bg-clip-text bg-gradient-to-r  from-[#7C35C5] to-[#00FEBDB2] text-3xl font-semibold'>Swap</span> */}
          {/* <span className="text-transparent bg-custom-gradient bg-clip-text text-3xl font-semibold title-font">Swap</span> */}
          {/* <span className="text-[#FFFFFF] text-6xl font-semibold title-font xl:w-1/5 xl:text-center">Swap</span> */}
          <span className="text-[#FFFFFF] text-3xl md:text-6xl font-semibold title-font">Swap</span>

          <span className='text-[#FFFFFF] text-2xl md:text-3xl font-normal content-font'>Fast, Fair And Flexible</span>

        </div>

        {/* <div className='w-full flex items-center justify-center'> */}
        <div className='w-full flex justify-center xl:justify-center xl:max-w-[115rem]'>
          <SwapModal />

        </div>


      </div>

    </div>


  )
}

export default Page