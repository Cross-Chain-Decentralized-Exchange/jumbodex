"use client"

import LiquidityModal from '@/components/modal/LiquidityModal';
import PositionModal from '@/components/modal/PositionModal';
import Header from '@/components/shared/Header';
import { ProtoJumbo } from '@/utils/config/chain';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { useAccount, useChainId, useSwitchChain } from 'wagmi';

import Image from 'next/image';

const Page = (): React.JSX.Element => {

  const { address } = useAccount();
  // const chainId = getChainId(wagmiConfig);
  const chainId = useChainId();
  const router = useRouter();
  const { switchChainAsync } = useSwitchChain();

  const [changePage, setChangePage] = useState<number>(0);

  // useEffect(() => {

  //   const run = async() => {

  //     try {

  //       const amountADesired: bigint = ethers.parseUnits("10", 18);
  //       const amountBDesired: bigint = ethers.parseUnits("10", 18);


  //       await addLiquidityToPair(WJNFTC_CONTRACT, USDT_CONTRACT, amountADesired, amountBDesired, BigInt(0) , BigInt(0) , FACTORY_CONTRACT, address!, Math.floor(Date.now() / 1000) + 120 , DEX_CONTRACT, DexABI);

  //     } catch (error) {

  //       console.log(error);

  //     }

  //   }

  //   run();

  // }, [])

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
    <div className='flex items-center justify-center flex-col gap-7'>

      <div className='w-full relative flex items-center justify-center flex-col'>

        <Image

          src={"/assets/LiquidityPage/LiquidityBgNew.jpg"}
          height={1000}
          width={1000}
          alt='Liquidity'
          className='h-screen w-screen bg-cover'
          loading='eager'

        />

      </div>
      {/* <div className='w-full relative flex items-center justify-center flex-col xl:hidden'>

        <Image

          src={"/assets/LiquidityPage/LiquidityBgNew.jpg"}
          height={1000}
          width={1000}
          alt='Liquidity'
          className='h-screen w-screen bg-cover'
          loading='eager'

        />

      </div> */}

      <div className='w-full absolute top-0'>

        <Header />

      </div>

      <div className='flex items-center justify-center mt-20 gap-12 md:gap-16 absolute flex-col w-full'>

        {/* <div className='flex items-center justify-center flex-row gap-14 xl:justify-start xl:items-start xl:max-w-[108rem] w-full'> */}
        <div className='flex items-center justify-center flex-row gap-14  w-full'>

          <span className={`text-2xl sm:text-3xl md:text-5xl ${changePage === 0 ? "text-[#FFFFFF] border-[#FFFFFF] border-b-2 font-semibold" : "text-[#e7e1e1]  font-normal"} pb-2 cursor-pointer content-font`} onClick={() => setChangePage(0)}>Liquidity</span>
          <span className={`text-2xl sm:text-3xl md:text-5xl ${changePage === 1 ? "text-[#FFFFFF] border-[#FFFFFF] border-b-2 font-semibold" : "text-[#e7e1e1]  font-normal"}  pb-2 cursor-pointer content-font`} onClick={() => setChangePage(1)}>Your Position</span>

          {/* <span className={`text-3xl ${changePage === 0 ? "text-[#7C35C5] border-[#7C35C5] font-semibold" : "text-[#e7e1e1] border-white font-normal"} border-b-2 pb-2 cursor-pointer content-font`} onClick={() => setChangePage(0)}>Liquidity</span>
        <span className={`text-3xl ${changePage === 1 ? "text-[#7C35C5] border-[#7C35C5] font-semibold" : "text-[#e7e1e1] border-white font-normal"}  border-b-2 pb-2 cursor-pointer content-font`} onClick={() => setChangePage(1)}>Your Position</span> */}
        </div>

        {/* <div className='w-full flex items-center justify-center xl:justify-start xl:max-w-[115rem]'> */}
        <div className='w-full flex items-center justify-center'>

          {

            changePage === 0 ?

              <LiquidityModal />

              :

              <PositionModal />

          }

        </div>




      </div>




    </div>
  )
}

export default Page