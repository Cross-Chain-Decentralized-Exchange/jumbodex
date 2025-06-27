"use client"

import React, { useEffect, useState } from 'react'
import CustomGradientButton from '../shared/CustomGradientButton'
import { removeLiquidityFromPair } from '@/constants/writeFunctions'

import { useAccount } from 'wagmi'
import { FACTORY_CONTRACT, getUserAllPairs, getUserInvestments, getUserLPTokens, WFT_CONTRACT, WJNFTC_CONTRACT } from '@/constants/readFunctions'
import { ethers } from 'ethers'
import { errorMsg, formatBalance, successMsg } from '@/utils/utilities/utilities'
import { X } from 'lucide-react'
import Combobox from '../ui/combobox'
import { pairConfig } from '@/utils/config/pairConfig'
import { swapConfig } from '@/utils/config/swapConfig'
import { PairConfigProps } from '@/types/types'
import { Button } from '../ui/button'


const PositionModal = (): React.JSX.Element => {

  const { address } = useAccount();

  const [tokenAmount, setTokenAmount] = useState<string>("");
  const [lpTokenBalance, setLpTokenBalance] = useState<string>("");
  const [reciept, setReciept] = useState<object>();
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [tokenAInvestment, setTokenAInvestment] = useState<string>("");
  const [tokenBInvestment, setTokenBInvestment] = useState<string>("");

  const [selectedPair, setSelectedPair] = useState<{ label: string, value: string } | null>(null);
  const [tokenA, setTokenA] = useState<{ label: string, value: string } | null>(null);
  const [tokenB, setTokenB] = useState<{ label: string, value: string } | null>(null);
  const [userPairConfig, setUserPairConfig] = useState<PairConfigProps[]>();
  const [isRemovingLiquidity, setIsRemovingLiquidity] = useState<boolean>(false);

  const [isUserLiquidityProvider, setIsUserLiquidityProvider] = useState<boolean>(true);


  const removeLiquidity = async (): Promise<void> => {

    try {

      console.log("The Token Amount is", tokenAmount);

      console.log("The LP Token Balance is", lpTokenBalance);

      if (!tokenAmount || Number(tokenAmount) > Number(lpTokenBalance)) {

        errorMsg("Please Provide Valid LP Token Amount")

        return;

      }

      setIsRemovingLiquidity(true);

      const liquidity: bigint = ethers.parseUnits(tokenAmount, 18);

      console.log("The tokenA is", tokenA?.value);
      console.log("The tokenB is", tokenB?.value);

      // const reciept = await removeLiquidityFromPair(WJNFTC_CONTRACT, USDT_CONTRACT, liquidity, BigInt(0), BigInt(0), FACTORY_CONTRACT, address!, Math.floor(Date.now() / 1000) + 1200);
      const reciept = await removeLiquidityFromPair(`0x${tokenA?.value?.slice(2)}`, `0x${tokenB?.value?.slice(2)}`, liquidity, BigInt(0), BigInt(0), FACTORY_CONTRACT, address!, Math.floor(Date.now() / 1000) + 1200);

      if (reciept!) {

        // setTokenAmount("");

        // setIsModalOpen(false);

        setTimeout(() => {

          successMsg("Liquidity Removed Successfully");

          setReciept(reciept);


        }, 2000);



      } else {

        errorMsg("Failed To Remove The Liquidity");

        //     setTokenAmount("");

        // setIsModalOpen(false);

      }

    } catch (error) {

      console.log(error);

    } finally {

      setTokenAmount("");
      setIsModalOpen(false);
      setIsRemovingLiquidity(false);
      // setSelectedPair(null);
      // setTokenA(null);
      // setTokenB(null);
      // setTokenAInvestment("");
      // setTokenBInvestment("");
      // setLpTokenBalance("");

    }

  }

  const getUserLPTokenBalance = async (): Promise<void> => {

    try {

      // const lpTokenBalance = await getUserLPTokens(address!, WJNFTC_CONTRACT, USDT_CONTRACT);

      if (!address || !selectedPair?.value) {

        return;
      }

      const lpTokenBalance = await getUserLPTokens(address, selectedPair?.value);

      console.log(lpTokenBalance);

      if (lpTokenBalance) {

        setLpTokenBalance(ethers.formatUnits(lpTokenBalance, 18));

      }



    } catch (error) {

      console.log(error);

    }

  }

  const getUserInvestmentInPool = async (): Promise<void> => {

    try {

      if (!address || !selectedPair?.value) {

        return;

      }

      const reserves = await getUserInvestments(address, selectedPair?.value);

      console.log("Reserves getting from getUserInvestmentPool are", reserves);

      const [tokenA, tokenB] = reserves as [bigint, bigint];

      setTokenAInvestment(ethers.formatUnits(tokenA, 18));
      setTokenBInvestment(ethers.formatUnits(tokenB, 18));

    } catch (error) {

      console.log(error);

    }

  }


  const getTokenNamesAndAddresses = (pairName: string) => {

    try {

      console.log("The pair name we are getting is", pairName);

      const [tokenA, tokenB] = pairName?.split("/");

      const tokenAconfig = swapConfig?.find((token) => token?.label === tokenA);
      const tokenBConfig = swapConfig?.find((token) => token?.label === tokenB);

      console.log("The tokenA config is", tokenAconfig);
      console.log("The tokenB config is", tokenBConfig);


      if (tokenAconfig) {

        setTokenA({ label: tokenA, value: tokenAconfig?.value });

      }

      if (tokenBConfig) {

        setTokenB({ label: tokenB, value: tokenBConfig?.value });

      }


    } catch (error) {

      console.log(error);

    }

  }

  const getAllUserInvestedInPairs = async (): Promise<void> => {

    try {

      const [userPairs] = await getUserAllPairs(address!) as string[];

      const userAllPairs = Array?.from((userPairs))?.map(pair => pair?.toLowerCase());

      const filteredConfig = pairConfig?.filter((pair) => userAllPairs?.includes(pair?.value?.toLowerCase()));

      if (filteredConfig?.length > 0) {

        setIsUserLiquidityProvider(true);

      } else {

        setIsUserLiquidityProvider(false);

      }

      setUserPairConfig(filteredConfig);

    } catch (error) {

      console.log(error);

    }

  }


  useEffect(() => {


    getAllUserInvestedInPairs();

    if (selectedPair) {

      getUserLPTokenBalance();
      getUserInvestmentInPool();
      getTokenNamesAndAddresses(selectedPair?.label!);

    }
  }, [reciept, address, selectedPair?.value])



  return (


    // <div className='min-h-[18rem] max-w-[35rem] w-full rounded-2xl flex items-center justify-center gap-3 flex-col px-10 py-4 shadow-custom'>
    <div className="relative min-h-[8rem] max-w-[26rem] md:max-w-[35rem] h-full w-full rounded-[1rem] md:rounded-[2rem] outline outline-8 outline-newThemeColor outline-offset-[10px] flex items-center justify-center gap-5 mx-5 flex-col p-7  bg-newThemeColor2">

      {

        isUserLiquidityProvider ?

        <div className='w-full'>

          <div className='flex justify-start w-full mb-4'>

            <Combobox className='text-newThemeColor border-newThemeColor border-2 min-w-[11rem]' selectedItem={selectedPair} setSelectedItem={setSelectedPair} itemData={userPairConfig!} placeholder='Pair'/>

          </div>


          <div className='flex items-center justify-center flex-col gap-5 bg-newThemeColor w-full p-5 rounded-xl'>


            <div className='flex justify-between flex-row text-newThemeColor2 w-full content-font'>

              <span className='text-xl md:text-2xl text-newThemeColor2'>{tokenA ? tokenA?.label : "TokenA"}</span>
              <span className='text-xl md:text-2xl text-newThemeColor2'>{tokenAInvestment ? tokenAInvestment?.slice(0, tokenAInvestment?.indexOf(".") + 8) : 0}</span>

            </div>

            <span className='h-[1px] w-full bg-gray-500'></span>
            <div className='flex items-center justify-between flex-row text-newThemeColor2 w-full content-font'>

              <span className='text-xl md:text-2xl text-newThemeColor2'>{tokenB ? tokenB?.label : "TokenB"}</span>
              <span className='text-xl md:text-2xl text-newThemeColor2'>{tokenBInvestment ? tokenBInvestment?.slice(0, tokenBInvestment?.indexOf(".") + 8) : 0}</span>

            </div>

            <span className='h-[1px] w-full bg-gray-500'></span>

            <div className='flex items-center justify-between flex-row text-newThemeColor2 w-full content-font'>

              <span className='text-xl md:text-2xl text-newThemeColor2'>LP Tokens</span>
              <span className='text-xl md:text-2xl text-newThemeColor2'>{lpTokenBalance ? lpTokenBalance?.slice(0, lpTokenBalance?.indexOf(".") + 8) : 0}</span>

            </div>

          </div>



          <div className='flex items-center justify-center mt-4'>

            <Button variant={"liquidity"} size={"liquidity"} className='text-newThemeColor2 font-semibold' onClick={() => setIsModalOpen(true)} disabled={!selectedPair}>Remove Liquidity</Button>

            {/* <CustomGradientButton name='Remove Liquidity' disabled={!selectedPair} className='h-[3.5rem] w-[12rem] hover:bg-transparent content-font' onClick={() => setIsModalOpen(true)} /> */}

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

                      {/* <CustomGradientButton  name='Remove Liquidity' size='lg' disabled={isRemovingLiquidity} onClick={removeLiquidity}/> */}
                      <Button variant={"liquidity"} size={"liquidity"} onClick={removeLiquidity} className='text-newThemeColor2 font-semibold' disabled={isRemovingLiquidity}>Remove Liquidity</Button>


                    </div>


                  </div>

                </div>

              </>

            )

          }

        </div>
        :

        <div className='text-2xl md:text-3xl text-newThemeColor text-center'>You Haven&apos;t Joined Any Pool Yet</div>

      }



    </div >

  )
}

export default PositionModal



{/* <span className='text-3xl text-[#e7e1e1] font-semibold content-font'>You Haven't Joined Any Pair Yet</span> */ }




// function getAllUserPositions(address user) external view returns (
//         address[] memory pairs,
//         uint256[] memory tokenABalances,
//         uint256[] memory tokenBBalances
//     )