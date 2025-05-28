import { Contract, ethers } from "ethers";
import { DEX_CONTRACT, FACTORY_CONTRACT, getContractInstance, getUserLPTokens, USDT_CONTRACT, WFT_CONTRACT, WJNFTC_CONTRACT, base_url } from "./readFunctions";
import { WjnftcABI } from "@/utils/config/ABIs/wnjftc.abi";
import { UsdtABI } from "@/utils/config/ABIs/usdt.abi";
import { errorMsg } from "@/utils/utilities/utilities";
import { DexABI } from "@/utils/config/ABIs/dex.abi";
import { FactoryABI } from "@/utils/config/ABIs/factory.abi";

import axios, { AxiosError } from "axios";
import { WftAbi } from "@/utils/config/ABIs/wft.abi";
import { UniswapErc20ABI } from "@/utils/config/ABIs/uniswaperc20.abi";
import { Erc20Abi } from "@/utils/config/ABIs/erc20.abi";
import { swapConfig } from "@/utils/config/swapConfig";
import { SwapConfigProps } from "@/types/types";


const _addLiquidityToPair = async (tokenA: `0x${string}`, tokenB: `0x${string}`, amountADesired: bigint, amountBDesired: bigint, amountAMin: bigint, amountBMin: bigint, factoryAddress: `0x${string}`, to: `0x${string}`, deadline: number, contractAddress: `0x${string}`, dexContract: Contract, wjnftc: Contract, usdt: Contract, wft: Contract): Promise<void> => {

    try {

        // const wjnftcApproval = await wjnftc!.approve(contractAddress, amountADesired);

        // await wjnftcApproval?.wait();

        // // const usdtApproval = await usdt!.approve(contractAddress, amountBDesired);
        // const wftApproval = await wft.approve(contractAddress, amountBDesired);

        // await wftApproval?.wait();

        const customErc20A = await getContractInstance(tokenA, Erc20Abi as []);
        const customErc20B = await getContractInstance(tokenB, Erc20Abi as []);

        const tokenAApproval = await customErc20A?.approve(DEX_CONTRACT, amountADesired);

        await tokenAApproval?.wait();

        const tokenBApproval = await customErc20B?.approve(DEX_CONTRACT, amountBDesired);

        await tokenBApproval?.wait();


        // if (wjnftcApproval && wftApproval) {
        if (tokenAApproval && tokenBApproval) {

            const reciept = await dexContract!.addLiquidity(tokenA, tokenB, amountADesired, amountBDesired, amountAMin, amountBMin, factoryAddress, to, deadline);

            console.log(reciept);

            return reciept;

        } else {

            errorMsg("Please Provide Approval And Then Try Again");

        }

    } catch (error) {

        console.log(error);

    }

}

const _swap = async (address: `0x${string}`, amountIn: bigint, slippage: string,  path: string[], dexContract: Contract, wjnftcOrUsdt: Contract): Promise<void> => {

    try {

        const wjnftc = await getContractInstance(WJNFTC_CONTRACT, WjnftcABI as []);
        // const wft = await getContractInstance(WFT_CONTRACT, WftAbi as []);

        const customErc20 = await getContractInstance(`0x${path[0].slice(2)}`, Erc20Abi as [])

        // const reserves = await dexContract?.getMyReserve(FACTORY_CONTRACT, WJNFTC_CONTRACT, WFT_CONTRACT);

        const reserves = await dexContract?.getMyReserve(FACTORY_CONTRACT, path[0], path[1]);

        console.log(reserves)

        const amountOutMin: bigint = await dexContract?.getAmountOut(amountIn, reserves[0], reserves[1]);

        const amountOut: bigint = BigInt((Number(amountOutMin) - (Number(amountOutMin) * Number(slippage?.replace("%",""))/100)));

        console.log("The amountOut in number is", Number(amountOutMin));
        console.log("The Normal Slippage we are getting is", slippage)
        console.log("The slippage in number is", Number(slippage?.replace("%","")));


        console.log("The amount we are getting with slippage is", amountOut);

        const tokenApproval = await customErc20?.approve(DEX_CONTRACT, amountIn);

        await tokenApproval?.wait();


        if (tokenApproval) {

            const reciept = await dexContract?.swapExactTokensForTokens(amountIn, amountOut, path, address, Math.floor(Date.now() / 1000) + 120, FACTORY_CONTRACT);

            await reciept?.wait();

            if (path[1] === WJNFTC_CONTRACT) {

                const receipt = await _convertWjnftcAndSend(wjnftc!, address);

                return receipt!;

            }
            else {

                const targetObject: SwapConfigProps[] = swapConfig?.filter((object) => object.value === path[1]) as SwapConfigProps[];

                    if(targetObject[0]?.isNative === true){

                        return reciept;

                    }
                    else{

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


        } else {

            errorMsg("Please Provide Approval And Then Try Again");

        }



        // if (path[0] === WJNFTC_CONTRACT) {

        //     console.log("The amount in is", amountIn);
        //     console.log("The reserveA is", reserves[0]);
        //     console.log("The reserveB is", reserves[1]);

        //     const amountOut: bigint = await dexContract?.getAmountOut(amountIn, reserves[0], reserves[1]);

        //     console.log("The WFT We Will Get Is", amountOut);

        //     const wjnftcApproval = await wjnftcOrUsdt!.approve(DEX_CONTRACT, amountIn);

        //     await wjnftcApproval?.wait();


        //     if (wjnftcApproval) {

        //         const reciept = await dexContract?.swapExactTokensForTokens(amountIn, amountOut, path, address, Math.floor(Date.now() / 1000) + 120, FACTORY_CONTRACT);

        //         //From here new code for burning the tokens after swapping them till line 97.

        //         await reciept?.wait();

        //From here new code for burning the tokens after swapping them till line 177.


        //         if(reciept){

        //             const url: string = `${base_url}/api/v1/jumbobridge/burn`;

        //             const body = {

        //                 wrappedToken:WFT_CONTRACT,
        //                 amount: amountOut?.toString(),
        //                 destination: address,
        //                 targetChainId: 545?.toString()
        //             }


        //             console.log(body);

        //             const response = await axios?.post(url, body);

        //             console.log(response);

        //             console.log(response?.data?.success);

        //             return reciept;

        //         }


        //     } else {

        //         errorMsg("Please Provide Approval And Then Try Again");

        //     }

        // } else {

        //     console.log("The amount in is", amountIn);
        //     console.log("The reserveA is", reserves[1]);
        //     console.log("The reserveB is", reserves[0]);

        //     const amountOut: bigint = await dexContract?.getAmountOut(amountIn, reserves[1], reserves[0]);

        //     console.log("WJNFTC We Will Get Is", amountOut);

        //     // const usdtApproval = await wjnftcOrUsdt!.approve(DEX_CONTRACT, amountIn);
        //     const wftApproval = await wft?.approve(DEX_CONTRACT, amountIn);

        //     await wftApproval?.wait();

        //     console.log("Getting WFT Approval in line 86", wftApproval);

        //     if (wftApproval) {

        //         // const reciept = await dexContract?.swapExactTokensForTokens(amountIn, amountOut, [USDT_CONTRACT, WJNFTC_CONTRACT], address, Math.floor(Date.now() / 1000) + 120, FACTORY_CONTRACT);
        //         const reciept = await dexContract?.swapExactTokensForTokens(amountIn, amountOut, [WFT_CONTRACT, WJNFTC_CONTRACT], address, Math.floor(Date.now() / 1000) + 120, FACTORY_CONTRACT);

        //         console.log(reciept);

        //         if (reciept) {

        //             const receipt = await _convertWjnftcAndSend(wjnftc!, address);

        //             return receipt!;

        //         }

        //     } else {

        //         errorMsg("Please Provide Approval And Then Try Again");

        //     }

        // }

    } catch (error) {

        console.log(error);

    }

}


// const _giveApproval = async(approvalGiver: Contract, approvalReciever: `0x${string}`, amountIn: bigint): Promise<any> => {

//     try {

//         return new Promise(async(resolve, reject) => {

//             setTimeout(async() => {

//                 try {

//                     const reciept = await approvalGiver!.approve(approvalReciever, amountIn);

//                     if(reciept){

//                         resolve(reciept);

//                     }

//                 } catch (error) {

//                     console.log(error);

//                     reject(error);

//                 }

//             }, 2000)

//         })

//     } catch (error) {

//         console.log(error);

//     }

// }

const _convertWjnftcAndSend = async (wjnftc: Contract, address: `0x${string}`): Promise<void | null> => {

    try {

        return new Promise(async (resolve, reject) => {

            setTimeout(async () => {

                try {

                    const userBalance = await wjnftc!.balanceOf(address!);

                    console.log("The User Balance Is", Number(userBalance));

                    if (Number(userBalance) > 0) {

                        console.log("The wjnftc contract instance is", wjnftc);

                        const reciept = await wjnftc!.withdraw(userBalance);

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


export const claimRewards = async (userAddress: `0x${string}`, contractAddress: `0x${string}`, abi: object): Promise<void> => {

    console.log("Inside Claim Rewards Function")

    try {

        console.log("Inside Another Claim Rewards Function")

        const contract = await getContractInstance(contractAddress, abi as []);

        console.log(contract);

        const estimatedGas = await contract!.claimRewards.estimateGas({

            from: userAddress,

        })

        const receiept = await contract!.claimRewards({

            gasLimit: estimatedGas,

        });

        return receiept;

    } catch (error) {

        console.log(error);

    }

}

export const unStake = async (amount: bigint, userAddress: `0x${string}`, contractAddress: `0x${string}`, Abi: object): Promise<void> => {

    try {

        console.log("Inside unstake function")

        const contract = await getContractInstance(contractAddress, Abi as []);

        const estimatedGas = await contract!.unstake.estimateGas(amount, {

            from: userAddress

        })

        console.log("The estimated gas is", estimatedGas)


        const receipt = await contract!.unstake(amount, {
            gasPrice: estimatedGas,
        });

        console.log(receipt);

        return receipt;

    } catch (error) {

        console.log(error);

    }

}

export const stake = async (amount: string, contractAddress: `0x${string}`, Abi: object) => {

    try {

        const contract = await getContractInstance(contractAddress, Abi as []);

        const reciept = await contract?.stake({ value: ethers?.parseUnits(amount.toString()) });

        if (reciept) {

            return reciept;

        }


    } catch (error) {

        console.log(error);

    }

}

export const addLiquidityToPair = async (tokenA: `0x${string}`, tokenB: `0x${string}`, amountADesired: bigint, amountBDesired: bigint, amountAMin: bigint, amountBMin: bigint, factoryAddress: `0x${string}`, to: `0x${string}`, deadline: number, contractAddress: `0x${string}`): Promise<void> => {

    try {

        const dexContract = await getContractInstance(DEX_CONTRACT, DexABI as []);
        const wjnftc = await getContractInstance(WJNFTC_CONTRACT, WjnftcABI as []);
        const usdt = await getContractInstance(USDT_CONTRACT, UsdtABI as []);
        const wft = await getContractInstance(WFT_CONTRACT, WftAbi as []);
        const customToken = await getContractInstance(tokenB, Erc20Abi as [])


        if (tokenA === WJNFTC_CONTRACT || tokenB === WJNFTC_CONTRACT) {

            const userWjnftcBalance = await wjnftc!.balanceOf(to);
            // const userWftBalance = await wft?.balanceOf(to);
            const customTokenBalance = await customToken?.balanceOf(to);

            if (userWjnftcBalance >= amountADesired && customTokenBalance >= amountBDesired) {

                const receipt = await _addLiquidityToPair(tokenA, tokenB, amountADesired, amountBDesired, amountAMin, amountBMin, factoryAddress, to, deadline, contractAddress, dexContract!, wjnftc!, usdt!, wft!);

                return receipt;

            } else {

                const wrappedAmountNeeded = amountADesired - userWjnftcBalance;

                console.log("The wrapped amount we needed is", wrappedAmountNeeded);


                const addWjnftcTokens = await wjnftc!.deposit({ value: wrappedAmountNeeded });

                console.log("WJNFTC Minted", addWjnftcTokens?.hash);

                const amountToDeposit = wrappedAmountNeeded + userWjnftcBalance;

                const reciept = await _addLiquidityToPair(tokenA, tokenB, amountToDeposit, amountBDesired, amountAMin, amountBMin, factoryAddress, to, deadline, contractAddress, dexContract!, wjnftc!, usdt!, wft!);

                return reciept;

            }

        }else{

            const receiept = await _addLiquidityToPair(tokenA, tokenB, amountADesired, amountBDesired , amountAMin, amountBMin , factoryAddress, to, deadline , contractAddress , dexContract!, wjnftc!, usdt!, wft!);

            return receiept;

        }



    } catch (error) {

        console.log(error);

    }

}

export const swap = async (address: `0x${string}`, amountIn: bigint, slippage: string, path: string[]): Promise<void> => {

    try {

        const dexContract = await getContractInstance(DEX_CONTRACT, DexABI as []);

        const wjnftc = await getContractInstance(WJNFTC_CONTRACT, WjnftcABI as []);

        const usdt = await getContractInstance(USDT_CONTRACT, UsdtABI as []);

        const customErc20 = await getContractInstance(`0x${path[0].slice(2)}`, Erc20Abi as []);


        console.log(path)

        if (path[0] === WJNFTC_CONTRACT) {

            const userBalance = await wjnftc!.balanceOf(address);

            if (userBalance >= amountIn) {

                const reciept = await _swap(address, amountIn, slippage, path, dexContract!, wjnftc!);

                return reciept

            } else {

                const wrappedAmountNeeded = amountIn - userBalance;

                const addWjnftcTokens = await wjnftc!.deposit({ value: wrappedAmountNeeded });

                console.log("WJNFTC MINTED", addWjnftcTokens?.hash);

                const amountToAdd = wrappedAmountNeeded + userBalance;

                const reciept = await _swap(address, amountToAdd, slippage, path, dexContract!, wjnftc!);

                return reciept;

            }

        } else {

            // const userBalance = await usdt!.balanceOf(address!);

            const userBalance = await customErc20?.balanceOf(address);

            if (userBalance < amountIn) {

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

    }

}

export const removeLiquidityFromPair = async (tokenA: `0x${string}`, tokenB: `0x${string}`, liquidity: bigint, amountAMin: bigint, amountBMin: bigint, factoryAddress: `0x${string}`, to: `0x${string}`, deadline: number): Promise<void> => {

    try {

        const dexContract = await getContractInstance(DEX_CONTRACT, DexABI as []);
        const factoryContract = await getContractInstance(FACTORY_CONTRACT, FactoryABI as []);

        const pairAddress = await factoryContract?.getPair(tokenA, tokenB);

        const lpTokenContract = await getContractInstance(pairAddress, UniswapErc20ABI as []);

        if (pairAddress.toString().startsWith("0x000")) {

            errorMsg("Pair Doesnt Exist");
            return;

        }

        const userLPTokenBalance = await getUserLPTokens(to, pairAddress);

        console.log("The User LP Token Balance is", userLPTokenBalance);

        if (userLPTokenBalance! == BigInt(0) || userLPTokenBalance! < liquidity) {

            errorMsg("You Dont Have Enough LP Tokens");

            return;

        }

        const lpTokenApproval = await lpTokenContract?.approve(DEX_CONTRACT, liquidity);

        await lpTokenApproval?.wait();

        const reciept = await dexContract?.removeLiquidity(tokenA, tokenB, liquidity, amountAMin, amountBMin, to, deadline, factoryAddress);

        await reciept?.wait();

        if(reciept){

            const wjnftc: ethers.Contract = await getContractInstance(WJNFTC_CONTRACT, WjnftcABI as []) as ethers.Contract;

            const userWjnftcBalance = await wjnftc!.balanceOf(to);

            console.log("The user jnftc balance we are getting from line 598 is", userWjnftcBalance);

            if(userWjnftcBalance > 0){

                const reciept = await wjnftc!.withdraw(userWjnftcBalance);
                
                await reciept?.wait();

                return reciept;

            }else{

                return reciept;

            }

        }


    } catch (error) {

        console.log(error);

    }

}