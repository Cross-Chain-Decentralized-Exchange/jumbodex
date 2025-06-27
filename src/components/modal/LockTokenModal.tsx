"use client"

import React, { useEffect, useState } from 'react'
import Combobox from '../ui/combobox';
import { crossChainConfig } from '@/utils/config/crossChainConfig';
import { Input } from '../ui/input';

import CustomGradientButton from '../shared/CustomGradientButton';
import { CrossChainConfigProps } from '@/types/types';
import { errorMsg, formatBalance, successMsg } from '@/utils/utilities/utilities';
import { lockTokensIntoContract } from '@/constants/writeFunctions';

import { useSwitchChain, useAccount } from "wagmi";
import { ethers } from 'ethers';
import { getUserTokenBalance } from '@/constants/readFunctions';
import { useRouter } from 'next/navigation';
import { ProtoJumbo } from '@/utils/config/chain';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';




const LockTokenModal = (): React.JSX.Element => {


    const { address } = useAccount();
    const { chains, switchChain } = useSwitchChain();
    const router = useRouter();


    // const [selectedContractAddress, setSelectedContractAddress] = useState<string>("");
    // const [selectedProvider, setSelectedProvider] = useState<string>("");
    // const [tokenList, setTokenList] = useState<[{label: string, value: string}] | null>(null);

    const [selectedChain, setSelectedChain] = useState<{ label: string, value: string } | null>(null);
    const [selectedToken, setSelectedToken] = useState<{ label: string, value: string } | null>(null);
    const [selectedTokenDecimals, setSelectedTokenDecimals] = useState<string>("");
    const [tokenAmount, setTokenAmount] = useState<string>("");
    // const [selectedAddress, setSelectedAddress] = useState<string>("");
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

            if(selectedToken?.value && address){

            const reciept = await lockTokensIntoContract(selectedChainConfig?.contractAddress, selectedToken?.value, amount, address);

            if (reciept!) {

                successMsg("Tokens Locked Successfully");

                successMsg("You can now proceed with swap and adding liquidity");
                // setSelectedChainConfig(null);
                // setSelectedToken(null);
                // switchChain({chainId: 234});

            } else {

                errorMsg("Failed To Lock Tokens");
                // setSelectedChainConfig(null);
                // setSelectedToken(null);
                // switchChain({chainId: 234});

            }

        }

        } catch (error) {

            console.log(error);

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

            if(address && selectedToken?.value){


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

            // setSelectedContractAddress(chainWeGot?.contractAddress);

            // console.log("The selected contract address is", chainWeGot?.contractAddress);

            // setTokenList(chainWeGot?.tokens);
            // setSelectedProvider(chainWeGot?.value);

            console.log("The Chain we got is", chainWeGot);

            setSelectedChainConfig({ contractAddress: chainWeGot?.contractAddress, provider: chainWeGot?.value, chainId: chainWeGot?.chainId, tokenList: chainWeGot?.tokens })

            const chain = chains?.find((chain) => chain.id === Number(chainWeGot?.chainId));

            if(chain){

                switchChain({ chainId: chain?.id });

            }



        }

    }, [selectedChain])

    useEffect(() => {

        if (selectedChain && selectedToken) {

            fetchUserTokenBalance();

        }

        if(!address){

            router?.push("/")

        }

    }, [selectedChain, selectedToken, address])

    return (
        // <div className="relative min-h-[37rem] max-w-[35rem] w-full rounded-2xl flex items-center justify-center gap-5 flex-col px-6 py-4 shadow-custom">

        // <div className="relative min-h-[40rem] md:min-h-[42rem] max-w-[38rem] md:max-w-[40rem] w-full rounded-[2rem] outline outline-2 outline-newThemeColor2 outline-offset-[10px] flex items-center justify-center gap-5 mx-5 flex-col p-7  bg-newThemeColor2">
        <div className="relative min-h-[37rem] md:min-h-[42rem] max-w-[30rem] md:max-w-[40rem] xl:min-h-[48rem] xl:max-w-[45rem] w-full rounded-[2rem] outline outline-8 outline-newThemeColor outline-offset-[10px] flex items-center justify-center gap-5 mx-5 flex-col p-10  bg-newThemeColor2">


            <div className='flex justify-between items-center w-full px-1'>

                {/* <span className='text-newThemeColor2 text-2xl'>{chainSpecificUserTokenBalance !== "" ? selectedToken?.label : "Token Balance"}: {chainSpecificUserTokenBalance ? chainSpecificUserTokenBalance : "No Token"}</span> */}
                <span className={cn("text-newThemeColor text-xl md:text-2xl", chainSpecificUserTokenBalance ? "min-w-[13rem] sm:min-w-[20rem]" : "")}>{chainSpecificUserTokenBalance !== "" ? selectedToken?.label : "Token Balance"}: {chainSpecificUserTokenBalance ? chainSpecificUserTokenBalance : "No Token"}</span>

                <Combobox className='text-newThemeColor border-newThemeColor  border-2' selectedItem={selectedChain} setSelectedItem={setSelectedChain} itemData={crossChainConfig} placeholder='Chain'/>

            </div>

            {/* <div className='flex items-center justify-center gap-7 flex-col w-full bg-[#0F0F0F] p-5 rounded-xl content-font'> */}
            <div className='flex items-center justify-center gap-7 flex-col w-full bg-newThemeColor p-5 rounded-xl content-font'>

                <div className='flex justify-start w-full'>
                    <span className='text-2xl text-newThemeColor2 font-semibold'>
                        Select Your Token
                    </span>
                </div>
                <div className='flex items-center justify-between w-full'>


                    <Combobox selectedItem={selectedToken} setSelectedItem={setSelectedToken} itemData={selectedChainConfig?.tokenList!} className='text-newThemeColor2 border-newThemeColor2' placeholder='Token'/>

                </div>

            </div>




            {/* <div className='flex items-center justify-center gap-7 flex-col w-full bg-[#0F0F0F] p-5 rounded-xl content-font'> */}
            <div className='flex items-center justify-center gap-7 flex-col w-full bg-newThemeColor p-5 rounded-xl content-font'>

                <div className='flex justify-start w-full'>
                    <span className='text-2xl text-newThemeColor2 font-semibold'>
                        Enter Recipient Address
                    </span>
                </div>
                <div className='flex items-center justify-between w-full'>

                    <Input
                        // className='max-w-[25rem] w-full h-[2.7rem] bg-transparent text-newThemeColor2 border-newThemeColor2 text-xl md:text-2xl'
                        className='max-w-[30rem] w-full h-[3rem] text-2xl bg-transparent text-newThemeColor2 border-2 border-newThemeColor2 placeholder:text-newThemeColor2'

                        // value={selectedAddress}
                        defaultValue={address}
                        // onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSelectedAddress(e.target.value)}
                        type='text'
                        required={true}
                        placeholder='Enter Address'

                    />

                </div>


            </div>


            {/* <div className='flex items-center justify-center gap-7 flex-col w-full bg-[#0F0F0F] p-5 rounded-xl content-font'> */}
            <div className='flex items-center justify-center gap-7 flex-col w-full bg-newThemeColor p-5 rounded-xl content-font'>

                <div className='flex justify-start w-full'>
                    <span className='text-2xl text-newThemeColor2 font-semibold'>
                        Enter Token Amount
                    </span>
                </div>
                <div className='flex items-center justify-between w-full'>

                    <Input
                        // className='max-w-[25rem] w-full h-[2.7rem] bg-transparent text-newThemeColor2 border-newThemeColor2 text-xl md:text-2xl'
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

                {/* <CustomGradientButton name='Lock Tokens' size='lg' className='h-[3rem] w-[12rem] hover:bg-transparent content-font' onClick={lockTokens} /> */}

            </div>


        </div>
    )
}

export default LockTokenModal