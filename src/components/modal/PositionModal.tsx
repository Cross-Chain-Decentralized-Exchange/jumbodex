"use client"

import { removeLiquidityFromPair } from '@/constants/writeFunctions'
import React, { useEffect, useState } from 'react'

import { getUserAllPairs, getUserInvestments, getUserLPTokens } from '@/constants/readFunctions'
import { FACTORY_CONTRACT } from '@/utils/config/addressesConfig'
import { PairConfigProps } from '@/types/types'
import { pairConfig } from '@/utils/config/pairConfig'
import { swapConfig } from '@/utils/config/swapConfig'
import { errorMsg, successMsg } from '@/utils/utilities/utilities'
import { ethers } from 'ethers'
import { X } from 'lucide-react'
import { useAccount } from 'wagmi'
import { Button } from '../ui/button'
import Combobox from '../ui/combobox'
import { ContractFunctionExecutionError } from 'viem'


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

      const reciept = await removeLiquidityFromPair(`0x${tokenA?.value?.slice(2)}`, `0x${tokenB?.value?.slice(2)}`, liquidity, BigInt(0), BigInt(0), FACTORY_CONTRACT, address!, Math.floor(Date.now() / 1000) + 1200);

      if (reciept!) {

        setTimeout(() => {

          successMsg("Liquidity Removed Successfully");

          setReciept(reciept);


        }, 2000);



      } else {

        errorMsg("Failed To Remove The Liquidity");


      }

    } catch (error) {

      console.log(error);

      if (error instanceof ContractFunctionExecutionError) {

        const details = error?.cause;
        console.log("The details of error is", details?.message);

        if (details?.message?.includes("User rejected the request")) {

          errorMsg("Bhai Tune Hi Reject Kri Hai Transaction");
          return;

        }
      }

    } finally {

      setTokenAmount("");
      setIsModalOpen(false);
      setIsRemovingLiquidity(false);
      setSelectedPair(null);


    }

  }

  const getUserLPTokenBalance = async (): Promise<void> => {

    try {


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

    <div className="relative min-h-[8rem] max-w-[26rem] md:max-w-[35rem] h-full w-full rounded-[1rem] md:rounded-[2rem] outline outline-8 outline-newThemeColor outline-offset-[10px] flex items-center justify-center gap-5 mx-5 flex-col p-7  bg-newThemeColor2">

      {

        isUserLiquidityProvider ?

          <div className='w-full'>

            <div className='flex justify-start w-full mb-4'>

              <Combobox className='text-newThemeColor border-newThemeColor font-semibold border-2 min-w-[11rem]' selectedItem={selectedPair} setSelectedItem={setSelectedPair} itemData={userPairConfig!} placeholder='Pair' />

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

