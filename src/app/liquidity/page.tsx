"use client"

import LiquidityModal from '@/components/modal/LiquidityModal';
import PositionModal from '@/components/modal/PositionModal';
import { ProtoJumbo } from '@/utils/config/chain';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { useAccount, useChainId, useSwitchChain } from 'wagmi';


const Page = (): React.JSX.Element => {

    const {address} = useAccount();
    // const chainId = getChainId(wagmiConfig);
    const chainId = useChainId();
    const router = useRouter();
    const {switchChainAsync} = useSwitchChain();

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
    <div className='flex items-center justify-center mt-20 flex-col gap-7 mx-5 mb-40'>

      <div className='flex items-center justify-center gap-20'>

        <span className={`text-3xl ${changePage === 0 ? "text-[#7C35C5] border-[#7C35C5] font-semibold" : "text-[#e7e1e1] border-white font-normal"} border-b-2 pb-2 cursor-pointer content-font`} onClick={() => setChangePage(0)}>Liquidity</span>
        <span className={`text-3xl ${changePage === 1 ? "text-[#7C35C5] border-[#7C35C5] font-semibold" : "text-[#e7e1e1] border-white font-normal"}  border-b-2 pb-2 cursor-pointer content-font`} onClick={() => setChangePage(1)}>Your Position</span>

      </div>

      {

        changePage === 0 ?

          <LiquidityModal />

          :

          <PositionModal />

      }


    </div>
  )
}

export default Page