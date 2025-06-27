"use client"

import React, { useEffect, useState } from 'react'

import { X } from 'lucide-react';
import { Button } from '../ui/button';


import { unStake } from '@/constants/writeFunctions';

import { useAccount } from 'wagmi';
import { ethers } from 'ethers';
import Link from 'next/link';
import { STAKING_CONTRACT_ADDRESS } from '@/constants/readFunctions';
import { StakeABI } from '@/utils/config/ABIs/stake.abi';
import { SubHeadingProps } from '@/types/types';
import { errorMsg, successMsg } from '@/utils/utilities/utilities';



const SubHeadingSection: React.FC<SubHeadingProps> = ({ totalStakedAmount, lockedAmount }): React.JSX.Element => {

    const { address } = useAccount();

    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);


    const [tokenAmount, setTokenAmount] = useState<number>();

    const [availableTokenAmount, setAvailableTokenAmount] = useState<number>();

    const [isUnstaking, setIsUnstaking] = useState<boolean>();
    


    const unstakeTokens = async () => {

        try {

            if (!tokenAmount || tokenAmount! <= 0 || tokenAmount! > availableTokenAmount!) return errorMsg("Please Enter A Valid Amount");

            setIsUnstaking(true);

            const reciept = await unStake(ethers.parseUnits(tokenAmount!.toString()), address!, STAKING_CONTRACT_ADDRESS, StakeABI as []);

            if(reciept){

                successMsg(`${tokenAmount} JNFTC Unstaked Successfully`);


            }else{

                errorMsg("Failed to unstake the tokens");

            }

            console.log(reciept);

            setIsModalOpen(false);

        } catch (error) {

            console.log(error)

        }finally{

            setIsUnstaking(false);
            setIsModalOpen(false);
            setTokenAmount(Number(""));



        }


    }

    const caculateAvaiableTokens = async () => {

        const availableAmount = totalStakedAmount - lockedAmount;
        setAvailableTokenAmount(availableAmount);

    }

    useEffect(() => {

        caculateAvaiableTokens();

    })

    return (

        <div className='flex items-center justify-center mx-6 sm:mx-40 lg:mx-0'>

            <div className='flex items-center justify-end gap-10 py-5 lg:py-0'>

                {/* <button className='text-[16px] border-b-2 border-[#7C35C5] text-[#7C35C5] content-font' onClick={() => setIsModalOpen(true)}>Unstake</button> */}
                <Button variant={"unstake"} size={"unstake"} className='text-[16px] border-b-2 border-newThemeColor text-newThemeColor2 bg-white content-font' onClick={() => setIsModalOpen(true)}>Unstake</Button>

            </div>

            {isModalOpen &&
                (<>

                    <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-10'></div>
                    <div className='fixed z-20 inset-0 flex items-center justify-center flex-col mx-9 md:mx-0'>

                        {/* <span className='text-[#e7e1e1] max-w-[29rem] w-full flex items-center justify-end'> */}
                        <span className='text-newThemeColor2 max-w-[29rem] w-full flex items-center justify-end'>

                            <X size={30} onClick={() => setIsModalOpen(false)} className='cursor-pointer' />
                                
                        </span>

                        {/* <div className='max-w-[28rem] w-full p-6 mx-auto rounded-xl bg-white flex items-center justify-center flex-col shadow-lg'> */}
                        <div className='max-w-[28rem] w-full p-6 mx-auto rounded-xl bg-newThemeColor2 flex items-center justify-center flex-col shadow-lg'>

                            {

                                availableTokenAmount! > 0 ?

                                    <>

                                        <div>
                                            {/* <span className='text-black text-[12px] content-font'>Avaiable Tokens For Unstake {availableTokenAmount} JNFTC</span> */}
                                            <span className='text-newThemeColor text-[12px] content-font'>Avaiable Tokens For Unstake {availableTokenAmount} JNFTC</span>
                                        </div>

                                        <div>

                                            <input

                                                placeholder='Enter Token Amount'
                                                type='number'
                                                onChange={(e) => setTokenAmount(Number(e.target.value))}
                                                style={{
                                                    border: 'none',
                                                    borderBottom: '2px solid',
                                                    // borderImage: 'linear-gradient(to right, #7E97FF, #7C35C5) 1',
                                                    boxSizing: 'border-box',
                                                    padding: '0.75rem',
                                                    marginBottom: '1rem',
                                                    width: '100%',
                                                    color: 'black',
                                                    backgroundColor: 'transparent',

                                                }}

                                                className='border-none focus:outline-none focus:ring-0 placeholder:text-newThemeColor border-b-2 border-newThemeColor'

                                            />
                                            <div className='flex items-center justify-center'>

                                                <Button
                                                    // className=" bg-gradient-to-r from-[#7E97FF] to-[#7C35C5] md:w-[169px] w-[130px] rounded-[5px] font-semibold content-font"
                                                    // variant={"default"}
                                                    variant={"unstake"}
                                                    size={"unstake"}
                                                    onClick={unstakeTokens}
                                                    disabled={isUnstaking || !tokenAmount}
                                                >
                                                    Unstake Tokens
                                                </Button>

                                            </div>

                                        </div>


                                    </>

                                    :

                                    lockedAmount > 0 ?

                                        (<div className='text-center'>

                                            {/* <span className='text-2xl text-black content-font'>Staking Period Is Not Over Yet</span> */}
                                            <span className='text-2xl text-newThemeColor content-font'>Staking Period Is Not Over Yet</span>

                                        </div>)

                                        :

                                        (<div className='text-center'>

                                            {/* <span className='text-xl text-black content-font'>Bhai Phle Stake To Karle <br /><Link className='underline text-blue-600' href={"/stake"}>Ye Le Link</Link></span> */}
                                            <span className='text-xl text-newThemeColor content-font'>Bhai Phle Stake To Karle <br /><Link className='underline text-blue-600' href={"/stake"}>Ye Le Link</Link></span>

                                        </div>)

                            }

                        </div>


                    </div>

                </>)
            }

        </div>
    )
}

export default SubHeadingSection

