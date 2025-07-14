"use client"

import { crossChainConfig } from '@/utils/config/crossChainConfig';
import React, { useEffect, useState } from 'react';
import Combobox from '../ui/combobox';
import { Input } from '../ui/input';

import { lockTokensIntoContract } from '@/constants/writeFunctions';
import { CrossChainConfigProps } from '@/types/types';
import { errorMsg, successMsg } from '@/utils/utilities/utilities';

import { getUserTokenBalance } from '@/constants/readFunctions';
import { cn } from '@/lib/utils';
import { ProtoJumbo } from '@/utils/config/chain';
import { ethers } from 'ethers';
import { useRouter } from 'next/navigation';
import { useAccount, useSwitchChain } from "wagmi";
import { Button } from '../ui/button';
import { ContractFunctionExecutionError } from 'viem';




const LockTokenModal = (): React.JSX.Element => {


    const { address } = useAccount();
    const { chains, switchChain } = useSwitchChain();
    const router = useRouter();


    const [selectedChain, setSelectedChain] = useState<{ label: string, value: string } | null>(null);
    const [selectedToken, setSelectedToken] = useState<{ label: string, value: string } | null>(null);
    const [selectedTokenDecimals, setSelectedTokenDecimals] = useState<string>("");
    const [tokenAmount, setTokenAmount] = useState<string>("");
    const [chainSpecificUserTokenBalance, setChainSpecificUserTokenBalance] = useState<string>("");

    const [selectedChainConfig, setSelectedChainConfig] = useState<{

        contractAddress: string,
        provider: string,
        chainId: string,
        tokenList: { label: string, value: string, decimals: number }[]

    } | null>(null);


    const lockTokens = async (): Promise<void> => {

        try {

            if (!selectedChainConfig || !tokenAmount || !address) {

                errorMsg("Please Select Chain And Provide User Address And Token Amount");
                return;

            }

            console.log("The selected token decimals are ", selectedTokenDecimals);

            console.log("the token amount we are getting is", tokenAmount);

            const amount = ethers.parseUnits(tokenAmount, BigInt(selectedTokenDecimals))

            console.log("the amount we are getting is", amount);

            console.log("")

            if (selectedToken?.value && address) {

                const reciept = await lockTokensIntoContract(selectedChainConfig?.contractAddress, selectedToken?.value, amount, address);

                if (reciept!) {

                    successMsg("Tokens Locked Successfully");

                    successMsg("You can now proceed with swap and adding liquidity");
                } else {

                    errorMsg("Failed To Lock Tokens");


                }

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

        }
        finally {

            setSelectedChainConfig(null);
            setSelectedToken(null);
            setTokenAmount("");
            switchChain({ chainId: ProtoJumbo.id });
            setSelectedChain(null);
            setChainSpecificUserTokenBalance("")

        }

    }

    const fetchUserTokenBalance = async (): Promise<void> => {

        try {

            if (address && selectedToken?.value) {


                const userTokenBalance = await getUserTokenBalance(address, selectedToken?.value);

                const selectedTokenObj = selectedChainConfig?.tokenList?.find((token) => token?.value?.toLocaleLowerCase() === selectedToken?.value?.toLocaleLowerCase());

                const decimals = selectedTokenObj?.decimals;

                console.log("The decimals we are getting are", decimals);

                setSelectedTokenDecimals(decimals!.toString());

                const userBalance = ethers?.formatUnits(userTokenBalance!, decimals);

                const balance = userBalance?.toString()?.slice(0, userBalance?.toString().indexOf(".") + 6)

                setChainSpecificUserTokenBalance(balance);

            }


        } catch (error) {

            console.log(error);

        }

    }


    useEffect(() => {

        if (selectedChain) {

            const chainWeGot: CrossChainConfigProps = crossChainConfig?.find((chain) => chain.label === selectedChain?.label) as CrossChainConfigProps;

            console.log("The Chain we got is", chainWeGot);

            setSelectedChainConfig({ contractAddress: chainWeGot?.contractAddress, provider: chainWeGot?.value, chainId: chainWeGot?.chainId, tokenList: chainWeGot?.tokens })

            const chain = chains?.find((chain) => chain.id === Number(chainWeGot?.chainId));

            if (chain) {

                switchChain({ chainId: chain?.id });

            }



        }

    }, [selectedChain])

    useEffect(() => {

        if (selectedChain && selectedToken) {

            fetchUserTokenBalance();

        }

        if (!address) {

            router?.push("/")

        }

    }, [selectedChain, selectedToken, address])

    return (

        <div className="relative min-h-[37rem] md:min-h-[42rem] max-w-[30rem] md:max-w-[40rem] xl:min-h-[48rem] xl:max-w-[45rem] w-full rounded-[2rem] outline outline-8 outline-newThemeColor outline-offset-[10px] flex items-center justify-center gap-5 mx-5 flex-col p-10  bg-newThemeColor2">


            <div className='flex justify-between items-center w-full px-1'>

                <span className={cn("text-newThemeColor text-xl md:text-2xl", chainSpecificUserTokenBalance ? "min-w-[13rem] sm:min-w-[20rem]" : "")}>{chainSpecificUserTokenBalance !== "" ? selectedToken?.label : "Token Balance"}: {chainSpecificUserTokenBalance ? chainSpecificUserTokenBalance : "No Token"}</span>

                <Combobox className='text-newThemeColor border-newThemeColor font-semibold  border-2' selectedItem={selectedChain} setSelectedItem={setSelectedChain} itemData={crossChainConfig} placeholder='Chain' />

            </div>

            <div className='flex items-center justify-center gap-7 flex-col w-full bg-newThemeColor p-5 rounded-xl content-font'>

                <div className='flex justify-start w-full'>
                    <span className='text-2xl text-newThemeColor2 font-semibold'>
                        Select Your Token
                    </span>
                </div>
                <div className='flex items-center justify-between w-full'>


                    <Combobox selectedItem={selectedToken} setSelectedItem={setSelectedToken} itemData={selectedChainConfig?.tokenList!} className='text-newThemeColor2 border-newThemeColor2 font-semibold border-2' placeholder='Token' />

                </div>

            </div>


            <div className='flex items-center justify-center gap-7 flex-col w-full bg-newThemeColor p-5 rounded-xl content-font'>

                <div className='flex justify-start w-full'>
                    <span className='text-2xl text-newThemeColor2 font-semibold'>
                        Enter Recipient Address
                    </span>
                </div>
                <div className='flex items-center justify-between w-full'>

                    <Input
                        className='max-w-[30rem] w-full h-[3rem] text-2xl bg-transparent text-newThemeColor2 border-2 border-newThemeColor2 placeholder:text-newThemeColor2'
                        defaultValue={address}
                        type='text'
                        required={true}
                        placeholder='Enter Address'

                    />

                </div>


            </div>

            <div className='flex items-center justify-center gap-7 flex-col w-full bg-newThemeColor p-5 rounded-xl content-font'>

                <div className='flex justify-start w-full'>
                    <span className='text-2xl text-newThemeColor2 font-semibold'>
                        Enter Token Amount
                    </span>
                </div>
                <div className='flex items-center justify-between w-full'>

                    <Input
                        className='max-w-[30rem] w-full h-[3rem] text-2xl bg-transparent text-newThemeColor2 border-2 border-newThemeColor2 placeholder:text-newThemeColor2'

                        value={tokenAmount}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTokenAmount(e.target.value)}
                        type='number'
                        required={true}
                        placeholder='Enter Amount'

                    />

                </div>


            </div>




            <div className='flex items-center justify-center mb-2 mt-5'>

                <Button variant={"lock"} size={"lock"} onClick={lockTokens} className='text-newThemeColor2 font-semibold'>Lock Tokens</Button>

            </div>


        </div>
    )
}

export default LockTokenModal