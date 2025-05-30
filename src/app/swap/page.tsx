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


const Page = (): React.JSX.Element => {

  const {address} = useAccount();
  // const chainId = getChainId(wagmiConfig);
  const chainId = useChainId();
  const router = useRouter();
  const {switchChainAsync} = useSwitchChain();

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

  const switchChain = async() => {

    try {
      
      await switchChainAsync({chainId: ProtoJumbo.id})


    } catch (error) {

      console.log(error);
      
    }

  }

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
    <div className='flex items-center justify-center mt-20 gap-8 flex-col mx-5 mb-40'>

      <div className='flex items-center justify-center flex-col gap-2'>

          {/* <span className='text-transparent bg-clip-text bg-gradient-to-r  from-[#7C35C5] to-[#00FEBDB2] text-3xl font-semibold'>Swap</span> */}
          <span className="text-transparent bg-custom-gradient bg-clip-text text-3xl font-semibold title-font">Swap</span>

          <span className='text-[#e7e1e1] text-xl font-normal content-font'>Fast,Fair And Flexible</span>

      </div>

      <SwapModal/>

    </div>
  )
}

export default Page