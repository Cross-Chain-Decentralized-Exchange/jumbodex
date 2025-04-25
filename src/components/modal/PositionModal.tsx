"use client"

import React, { useEffect, useState } from 'react'
import CustomGradientButton from '../shared/CustomGradientButton'
import { removeLiquidityFromPair } from '@/constants/writeFunctions'

import { useAccount } from 'wagmi'
import { FACTORY_CONTRACT, getUserAddedReserves, getUserInvestments, getUserLPTokens, USDT_CONTRACT, WFT_CONTRACT, WJNFTC_CONTRACT } from '@/constants/readFunctions'
import { ethers } from 'ethers'
import { errorMsg, formatBalance, successMsg } from '@/utils/utilities/utilities'
import { X } from 'lucide-react'

const PositionModal = (): React.JSX.Element => {

  const { address } = useAccount();

  const [tokenAmount, setTokenAmount] = useState<string>("");
  const [lpTokenBalance, setLpTokenBalance] = useState<string>("");
  const [reciept, setReciept] = useState<{}>();
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [tokenAInvestment, setTokenAInvestment] = useState<string>("");
  const [tokenBInvestment, setTokenBInvestment] = useState<string>("");


  const removeLiquidity = async (): Promise<void> => {

    try {

      console.log("The Token Amount is", tokenAmount);

      console.log("The LP Token Balance is", lpTokenBalance);

      if (!tokenAmount || Number(tokenAmount) > Number(lpTokenBalance)) {

        errorMsg("Please Provide Valid LP Token Amount")

        return;

      }

      const liquidity: bigint = ethers.parseUnits(tokenAmount, 18);

      // const reciept = await removeLiquidityFromPair(WJNFTC_CONTRACT, USDT_CONTRACT, liquidity, BigInt(0), BigInt(0), FACTORY_CONTRACT, address!, Math.floor(Date.now() / 1000) + 1200);
      const reciept = await removeLiquidityFromPair(WJNFTC_CONTRACT, WFT_CONTRACT, liquidity, BigInt(0), BigInt(0), FACTORY_CONTRACT, address!, Math.floor(Date.now() / 1000) + 1200);

      if (reciept?.hash!) {

        setTokenAmount("");

        setIsModalOpen(false);

        setTimeout(() => {

          successMsg("Liquidity Removed Successfully");

          setReciept(reciept);


        }, 2000);



      } else {

        errorMsg("Failed To Remove The Liquidity");

        setTokenAmount("");

        setIsModalOpen(false);

      }

    } catch (error) {

      console.log(error);

    }

  }

  const getUserLPTokenBalance = async (): Promise<void> => {

    try {

      // const lpTokenBalance = await getUserLPTokens(address!, WJNFTC_CONTRACT, USDT_CONTRACT);
      const lpTokenBalance = await getUserLPTokens(address!, WJNFTC_CONTRACT, WFT_CONTRACT);

      console.log(lpTokenBalance);

      setLpTokenBalance(formatBalance(lpTokenBalance!));

    } catch (error) {

      console.log(error);

    }

  }

  const getUserInvestmentInPool = async(): Promise<void> => {

    try {
      
        const reserves = await getUserInvestments(address!);

        const [tokenA, tokenB] = reserves as [bigint , bigint];

       setTokenAInvestment(formatBalance(tokenA));
       setTokenBInvestment(formatBalance(tokenB));
      
    } catch (error) {

      console.log(error);
      
    }

  }


  useEffect(() => {

    getUserLPTokenBalance();
    getUserInvestmentInPool()

  }, [reciept, address])



  return (


    <div className='min-h-[18rem] max-w-[35rem] w-full rounded-2xl flex items-center justify-center gap-3 flex-col px-10 py-4 shadow-custom'>

      <div className='flex justify-between flex-row text-[#e7e1e1] w-full content-font'>

        <span>WJNFTC</span>
        <span>{tokenAInvestment ?? 0}</span>

      </div>

      <span className='h-[1px] w-full bg-gray-500'></span>
      <div className='flex items-center justify-between flex-row text-[#e7e1e1] w-full content-font'>

        <span>WFT</span>
        <span>{tokenBInvestment ?? 0}</span>

      </div>

      <span className='h-[1px] w-full bg-gray-500'></span>

      <div className='flex items-center justify-between flex-row text-[#e7e1e1] w-full content-font'>

        <span>LP Tokens</span>
        <span>{lpTokenBalance ?? "Fetching"}</span>

      </div>

      <div className='flex items-center justify-center mt-4'>

        <CustomGradientButton name='Remove Liquidity' className='h-[3.5rem] w-[12rem] hover:bg-transparent content-font' onClick={() => setIsModalOpen(true)} />

      </div>

      {

        isModalOpen &&

        (

          <>

            <div className='fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-20'></div>
            <div className='fixed inset-0 flex items-center justify-center flex-col z-40'>

              <span className='text-[#e7e1e1] max-w-[29rem] w-full flex items-center justify-end'>

                <X size={30} onClick={() => setIsModalOpen(false)} className='cursor-pointer' />

              </span>

              <div className='flex items-center justify-center flex-col bg-white max-w-[28rem] w-full rounded-xl p-5 gap-1'>

                <div className='flex items-center justify-center'>

                  <span className='text-black text-xl'>Enter LP Token Amount</span>

                </div>

                <div className='flex items-center justify-center'>


                  <input
                    placeholder='Enter Token Amount'
                    type='number'
                    onChange={(e) => setTokenAmount(e.target.value)}
                    style={{
                      border: 'none',
                      borderBottom: '2px solid',
                      borderImage: 'linear-gradient(to right, #7E97FF, #7C35C5) 1',
                      boxSizing: 'border-box',
                      padding: '0.75rem',
                      marginBottom: '1rem',
                      width: '100%',
                      color: 'black',
                      fontSize: "13px",
                      backgroundColor: 'transparent',

                    }}
                    className='border-none focus:outline-none focus:ring-0 '
                  />

                </div>

                <div className='flex items-center justify-center mx-5'>

                  <CustomGradientButton name='Remove Liquidity' size='lg' onClick={removeLiquidity}/>

                </div>


              </div>

            </div>

    </>

  )

}


    </div >

  )
}

export default PositionModal



{/* <span className='text-3xl text-[#e7e1e1] font-semibold content-font'>You Haven't Joined Any Pair Yet</span> */ }