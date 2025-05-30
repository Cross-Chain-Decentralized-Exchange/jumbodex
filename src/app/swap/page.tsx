"use client"

import SwapModal from '@/components/modal/SwapModal';
import { base_url } from '@/constants/readFunctions';
import React, { useEffect } from 'react';


const Page = (): React.JSX.Element => {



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