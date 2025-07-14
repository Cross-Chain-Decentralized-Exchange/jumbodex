import { DexABI } from "@/utils/config/ABIs/dex.abi";
import { FactoryABI } from "@/utils/config/ABIs/factory.abi";
import { UsdtABI } from "@/utils/config/ABIs/usdt.abi";
import { WjnftcABI } from "@/utils/config/ABIs/wnjftc.abi";
import { errorMsg, successMsg, warnMsg } from "@/utils/utilities/utilities";
import { Contract, ethers } from "ethers";
import { base_url, getContractInstance, getUserLPTokens, getUserWJNFTCBalance } from "./readFunctions";

import { SwapConfigProps } from "@/types/types";
import { BridgevaultAbi } from "@/utils/config/ABIs/bridgevault.abi";
import { Erc20Abi } from "@/utils/config/ABIs/erc20.abi";
import { WftAbi } from "@/utils/config/ABIs/wft.abi";
import { swapConfig } from "@/utils/config/swapConfig";
import wagmiConfig from "@/utils/config/wagmiConfig";
import { getReadContractInstance } from "@/utils/utilities/getReadContractInstance";
import { getWriteContractInstance } from "@/utils/utilities/getWriteContractInstance";
import axios from "axios";
import { Abi, encodeFunctionData } from "viem";
import { estimateGas } from 'wagmi/actions';
import { DEX_CONTRACT, FACTORY_CONTRACT, USDT_CONTRACT, WFT_CONTRACT, WJNFTC_CONTRACT } from "@/utils/config/addressesConfig";




const _addLiquidityToPair = async (tokenA: `0x${string}`, tokenB: `0x${string}`, amountADesired: bigint, amountBDesired: bigint, amountAMin: bigint, amountBMin: bigint, factoryAddress: `0x${string}`, to: `0x${string}`, deadline: number, contractAddress: `0x${string}`, dexContract: Contract, wjnftc: Contract, usdt: Contract, wft: Contract): Promise<object | void> => {

    try {

        const tokenAAllowance = await getReadContractInstance(tokenA, 'allowance', Erc20Abi as [], [to, DEX_CONTRACT]);

        if (Number(amountADesired) > Number(tokenAAllowance)) {

            const tokenAApproval = await getWriteContractInstance(tokenA, "approve", Erc20Abi as [], [DEX_CONTRACT, Number(amountADesired)]);

            if (!tokenAApproval) {

                errorMsg("Please Provide Allowance And Try Again");
                return;

            }

        }

        const tokenBAllowance = await getReadContractInstance(tokenB, 'allowance', Erc20Abi as [], [to, DEX_CONTRACT]);

        if (Number(amountBDesired) > Number(tokenBAllowance)) {

            const tokenBApproval = await getWriteContractInstance(tokenB, "approve", Erc20Abi as [], [DEX_CONTRACT, Number(amountBDesired)]);

            if (!tokenBApproval) {

                errorMsg("Please Provide Allowance And Try Again");
                return;

            }

        }


        const reciept = await getWriteContractInstance(DEX_CONTRACT, "addLiquidity", DexABI as [], [tokenA, tokenB, amountADesired, amountBDesired, amountAMin, amountBMin, factoryAddress, to, deadline]);

        console.log(reciept);

        return reciept;

    } catch (error) {

        console.log("The error we are getting from add liquidity is", error);

        const userBalance = await getUserWJNFTCBalance(to);

        if (userBalance && Number(userBalance) > 0) {

            await sendBackJNFTCToUser(userBalance);

            return;

        }

        throw error;

    }

}


//mine
const _swap = async (address: `0x${string}`, amountIn: bigint, slippage: string, path: string[], dexContract: Contract, wjnftcOrUsdt: Contract): Promise<object | void> => {

    try {

        const reserves = await getReadContractInstance(DEX_CONTRACT, "getMyReserve", DexABI as [], [FACTORY_CONTRACT, path[0], path[1]]);

        console.log(reserves)

        const amountOutMin = await getReadContractInstance(DEX_CONTRACT, "getAmountOut", DexABI as [], [amountIn, reserves![0], reserves![1]]);

        const slippageScaled = Math.round(parseFloat(slippage) * 100);
        const slippageBigInt = BigInt(slippageScaled);

        const amountOut: bigint = amountOutMin! * (BigInt(10000) - slippageBigInt) / BigInt(10000);

        console.log("The amountOut in number is", Number(amountOutMin));
        console.log("The Normal Slippage we are getting is", slippage)
        console.log("The slippage in number is", Number(slippage?.replace("%", "")));


        console.log("The amount we are getting with slippage is", amountOut);

        const userAllowance = await getReadContractInstance(`0x${path[0].slice(2)}`, 'allowance', Erc20Abi as [], [address, DEX_CONTRACT]);


        if (Number(amountIn) > Number(userAllowance)) {

            const tokenApproval = await getWriteContractInstance(`0x${path[0].slice(2)}`, "approve", Erc20Abi as [], [DEX_CONTRACT, Number(amountIn)]);

            if (!tokenApproval) {

                errorMsg("Please Provide Approval And Then Try Again");
                return;

            }

        }

        const reciept = await getWriteContractInstance(DEX_CONTRACT, "swapExactTokensForTokens", DexABI as [], [amountIn, amountOut, path, address, Math.floor(Date.now() / 1000) + 120, FACTORY_CONTRACT]);

        if (reciept) {

            if (path[1] === WJNFTC_CONTRACT) {

                const receipt = await _convertWjnftcAndSend(address);

                return receipt!;

            }
            else {

                const targetObject: SwapConfigProps[] = swapConfig?.filter((object) => object.value === path[1]) as SwapConfigProps[];

                if (targetObject[0]?.isNative === true) {

                    return reciept;

                }
                else {

                    const url: string = `${base_url}/api/v1/jumbobridge/burn`;

                    const body = {
                        wrappedToken: path[1],
                        amount: amountOut?.toString(),
                        destination: address,
                        targetChainId: targetObject[0]?.chainId
                    }

                    console.log(body);

                    const response = await axios?.post(url, body);

                    console.log(response);
                    console.log(response?.data?.success);

                    return reciept;

                }
            }

        }

    } catch (error) {

        console.log("The error we are getting from _swap function is", error);

        const userBalance = await getUserWJNFTCBalance(address);

        console.log("User wjnftc balance is", userBalance);

        if (userBalance && Number(userBalance) > 0) {

            await sendBackJNFTCToUser(userBalance);
            return;

        }

        throw error;

    }

}



const _convertWjnftcAndSend = async (address: `0x${string}`): Promise<void | null | object> => {

    try {

        return new Promise(async (resolve, reject) => {

            setTimeout(async () => {

                try {

                    const userBalance = await getReadContractInstance(WJNFTC_CONTRACT, "balanceOf", WjnftcABI as [], [address]);

                    console.log("The User Balance Is", Number(userBalance));

                    if (Number(userBalance) > 0) {

                        const reciept = await getWriteContractInstance(WJNFTC_CONTRACT, "withdraw", WjnftcABI as [], [userBalance]);

                        resolve(reciept);

                    } else {

                        resolve(null);

                    }

                } catch (error) {

                    console.log(error);

                    reject(error);

                }


            }, 4000)

        })

    } catch (error) {

        console.log(error);

    }

}


export const claimRewards = async (userAddress: `0x${string}`, contractAddress: `0x${string}`, abi: []): Promise<object | void> => {


    try {

        const estimatedGas = await estimateGas(wagmiConfig, {

            to: contractAddress,
            data: encodeFunctionData({ abi: abi as Abi, functionName: "claimRewards" })


        })

        const receiept = await getWriteContractInstance(contractAddress, "claimRewards", abi as [], [], BigInt(0), estimatedGas);

        if (receiept) {

            return receiept;

        }


    } catch (error) {

        console.log(error);

        errorMsg("Failed To Claim Rewards");

        throw error;

    }

}

export const unStake = async (amount: bigint, userAddress: `0x${string}`, contractAddress: `0x${string}`, Abi: []): Promise<object | void> => {

    try {

        const estimatedGas = await estimateGas(wagmiConfig, {

            to: contractAddress,
            data: encodeFunctionData({ abi: Abi as Abi, functionName: "unstake", args: [amount] })

        })

        console.log("The estimated gas is", estimatedGas)

        const receipt = await getWriteContractInstance(contractAddress, "unstake", Abi as [], [amount], BigInt(0), estimatedGas);

        console.log(receipt);

        if (receipt) {

            return receipt;

        }


    } catch (error) {

        console.log(error);

        errorMsg("Failed To Unstake Tokens");

        throw error;

    }

}

export const stake = async (amount: string, contractAddress: `0x${string}`, Abi: object) => {

    try {

        const receipt = await getWriteContractInstance(contractAddress, "stake", Abi as [], [], ethers?.parseUnits(amount?.toString()));

        if (receipt) {

            return receipt;

        }


    } catch (error) {

        console.log(error);

        errorMsg('Failed To Stake Tokens');

        throw error;

    }

}

export const addLiquidityToPair = async (tokenA: `0x${string}`, tokenB: `0x${string}`, amountADesired: bigint, amountBDesired: bigint, amountAMin: bigint, amountBMin: bigint, factoryAddress: `0x${string}`, to: `0x${string}`, deadline: number, contractAddress: `0x${string}`): Promise<object | void> => {

    try {

        const dexContract = await getContractInstance(DEX_CONTRACT, DexABI as []);
        const wjnftc = await getContractInstance(WJNFTC_CONTRACT, WjnftcABI as []);
        const usdt = await getContractInstance(USDT_CONTRACT, UsdtABI as []);
        const wft = await getContractInstance(WFT_CONTRACT, WftAbi as []);



        if (tokenA === WJNFTC_CONTRACT || tokenB === WJNFTC_CONTRACT) {
            const userWjnftcBalance = await getReadContractInstance(WJNFTC_CONTRACT, "balanceOf", WjnftcABI as [], [to]);
    
            const customTokenBalance = await getReadContractInstance(tokenB, "balanceOf", Erc20Abi as [], [to]);

            if (userWjnftcBalance! >= amountADesired && customTokenBalance! >= amountBDesired) {

                const receipt = await _addLiquidityToPair(tokenA, tokenB, amountADesired, amountBDesired, amountAMin, amountBMin, factoryAddress, to, deadline, contractAddress, dexContract!, wjnftc!, usdt!, wft!);

                return receipt;

            } else {

                const wrappedAmountNeeded = amountADesired - userWjnftcBalance!;

                console.log("The wrapped amount we needed is", wrappedAmountNeeded);

                const addWjnftcTokens = await getWriteContractInstance(WJNFTC_CONTRACT, "deposit", WjnftcABI as [], [], wrappedAmountNeeded);

                console.log("WJNFTC Minted", addWjnftcTokens?.transactionHash);

                const amountToDeposit = wrappedAmountNeeded + userWjnftcBalance!;

                const reciept = await _addLiquidityToPair(tokenA, tokenB, amountToDeposit, amountBDesired, amountAMin, amountBMin, factoryAddress, to, deadline, contractAddress, dexContract!, wjnftc!, usdt!, wft!);

                return reciept;

            }

        } else {

            const receiept = await _addLiquidityToPair(tokenA, tokenB, amountADesired, amountBDesired, amountAMin, amountBMin, factoryAddress, to, deadline, contractAddress, dexContract!, wjnftc!, usdt!, wft!);

            return receiept;

        }



    } catch (error) {

        console.log(error);

        errorMsg("Failed To Add Liquidity");

        throw error;

    }

}

export const swap = async (address: `0x${string}`, amountIn: bigint, slippage: string, path: string[]): Promise<object | void> => {

    try {

        const dexContract = await getContractInstance(DEX_CONTRACT, DexABI as []);

        const wjnftc = await getContractInstance(WJNFTC_CONTRACT, WjnftcABI as []);

        const usdt = await getContractInstance(USDT_CONTRACT, UsdtABI as []);


        console.log(path)

        if (path[0] === WJNFTC_CONTRACT) {

            const userBalance = await getReadContractInstance(WJNFTC_CONTRACT, 'balanceOf', WjnftcABI as [], [address]);

            if (userBalance! >= amountIn) {

                const reciept = await _swap(address, amountIn, slippage, path, dexContract!, wjnftc!);

                return reciept

            } else {

                const wrappedAmountNeeded = amountIn - userBalance!;

                const addWjnftcTokens = await getWriteContractInstance(WJNFTC_CONTRACT, "deposit", WjnftcABI as [], [], wrappedAmountNeeded);

                if (!addWjnftcTokens) {

                    errorMsg("Failed To Swap Tokens");
                    return;

                }


                console.log("WJNFTC MINTED", addWjnftcTokens?.transactionHash);

                const amountToAdd = wrappedAmountNeeded + userBalance!;

                const reciept = await _swap(address, amountToAdd, slippage, path, dexContract!, wjnftc!);

                return reciept;

            }

        } else {

            const userBalance = await getReadContractInstance(`0x${path[0].slice(2)}`, 'balanceOf', Erc20Abi as [], [address]);

            if (userBalance! < amountIn) {

                errorMsg("You Dont Have Enough Tokens");

                return;

            } else {

                const receiept = await _swap(address!, amountIn, slippage, path, dexContract!, usdt!);

                console.log(receiept);

                return receiept;

            }

        }

    } catch (error) {

        console.log(error);

        errorMsg("Failed To Swap Tokens");

        throw error;

    }

}

export const removeLiquidityFromPair = async (tokenA: `0x${string}`, tokenB: `0x${string}`, liquidity: bigint, amountAMin: bigint, amountBMin: bigint, factoryAddress: `0x${string}`, to: `0x${string}`, deadline: number): Promise<object | void> => {

    try {

        const pairAddress = await getReadContractInstance(FACTORY_CONTRACT, "getPair", FactoryABI as [], [tokenA, tokenB]);

        console.log("The pair address is", pairAddress);

        if (String(pairAddress)?.startsWith("0x000") || pairAddress === undefined) {

            errorMsg("Pair Doesnt Exist");
            return;

        }

        const userLPTokenBalance = await getUserLPTokens(to, pairAddress!);

        console.log("The User LP Token Balance is", userLPTokenBalance);

        if (userLPTokenBalance! == BigInt(0) || userLPTokenBalance! < liquidity) {

            errorMsg("You Dont Have Enough LP Tokens");

            return;

        }

        const lpTokenAllowance = await getReadContractInstance(pairAddress!, "allowance", Erc20Abi as [], [to, DEX_CONTRACT]);

        console.log("The liquidity is", liquidity)

        console.log("The lp token allowance is", lpTokenAllowance);

        console.log("The subtraction of liquidity - lptokenbalance is", (Number(liquidity) - Number(lpTokenAllowance)));

        if (Number(liquidity) > Number(lpTokenAllowance)) {

            const lpTokenApproval = await getWriteContractInstance(pairAddress!, "approve", Erc20Abi as [], [DEX_CONTRACT, Number(liquidity)]);

            if (!lpTokenApproval) {

                errorMsg("Please Provide Approval And Try Again");
                return;

            }

        }

        
        const reciept = await getWriteContractInstance(DEX_CONTRACT, "removeLiquidity", DexABI as [], [tokenA, tokenB, liquidity, amountAMin, amountBMin, to, deadline, factoryAddress]);


        if (reciept) {

            if (tokenA === WJNFTC_CONTRACT || tokenB === WJNFTC_CONTRACT) {

                const userWjnftcBalance = await getReadContractInstance(WJNFTC_CONTRACT, 'balanceOf', WjnftcABI as [], [to]);

                console.log("The user jnftc balance we are getting from line 598 is", userWjnftcBalance);

                if (userWjnftcBalance! > 0) {

                    const reciept = await getWriteContractInstance(WJNFTC_CONTRACT, "withdraw", WjnftcABI as [], [userWjnftcBalance]);

                    return reciept;

                }

            }

            return reciept;

        }


    } catch (error) {

        console.log(error);

        errorMsg("Failed To Remove Liquidity");

            const userWjnftcBalance = await getReadContractInstance(WJNFTC_CONTRACT, 'balanceOf', WjnftcABI as [], [to]);

            if(userWjnftcBalance && Number(userWjnftcBalance) > 0){

                await sendBackJNFTCToUser(userWjnftcBalance);
                return;

            }


        throw error;

    }

}

export const lockTokensIntoContract = async (contractAddress: string, tokenAddress: string, amount: bigint, recipientAddress: string): Promise<object | void> => {

    try {

        // const allowance = await getReadContractInstance(`0x${tokenAddress?.slice(2)}`, "allowance", Erc20Abi as [], [recipientAddress, DEX_CONTRACT]);
        const allowance = await getReadContractInstance(`0x${tokenAddress?.slice(2)}`, "allowance", Erc20Abi as [], [recipientAddress, contractAddress]);

        if (Number(amount) > Number(allowance)) {


            // const tokeApproval = await getWriteContractInstance(`0x${tokenAddress?.slice(2)}`, "approve", Erc20Abi as [], [contractAddress, Number(amount) - Number(allowance)]);
            const tokeApproval = await getWriteContractInstance(`0x${tokenAddress?.slice(2)}`, "approve", Erc20Abi as [], [contractAddress, Number(amount)]);

            if (!tokeApproval) {

                errorMsg("Please Proide Token Approval");

            }

        }

        const receipt = await getWriteContractInstance(`0x${contractAddress?.slice(2)}`, "lockToken", BridgevaultAbi as [], [tokenAddress, amount, recipientAddress]);

        console.log(receipt);

        return receipt;

    } catch (error) {

        console.log(error);

        errorMsg("Failed To Lock Tokens");

        throw error;

    }

}



export const sendBackJNFTCToUser = async (userBalance: bigint): Promise<object | void> => {

    try {

        warnMsg("You Will Recieve Your Invested Amount In Next 2 Minutes");


        setTimeout(async () => {

            const reciept = await getWriteContractInstance(WJNFTC_CONTRACT, "withdraw", WjnftcABI as [], [userBalance]);

            if (!reciept) {

                errorMsg("Failed To Get The Invested Amount");
                return;

            }

            successMsg("Your Invested Amount Has Been Sent Successfully");

            return reciept;


        }, 5000)


    } catch (error) {

        console.log(error);

    }

}