import { Contract, ethers } from "ethers";
import { DEX_CONTRACT, FACTORY_CONTRACT, getContractInstance, getUserLPTokens, USDT_CONTRACT, WFT_CONTRACT, WJNFTC_CONTRACT, base_url, OWNER_ADDRESS } from "./readFunctions";
import { WjnftcABI } from "@/utils/config/ABIs/wnjftc.abi";
import { UsdtABI } from "@/utils/config/ABIs/usdt.abi";
import { errorMsg, successMsg, warnMsg } from "@/utils/utilities/utilities";
import { DexABI } from "@/utils/config/ABIs/dex.abi";
import { FactoryABI } from "@/utils/config/ABIs/factory.abi";

import axios, { AxiosError } from "axios";
import { WftAbi } from "@/utils/config/ABIs/wft.abi";
import { UniswapErc20ABI } from "@/utils/config/ABIs/uniswaperc20.abi";
import { Erc20Abi } from "@/utils/config/ABIs/erc20.abi";
import { swapConfig } from "@/utils/config/swapConfig";
import { SwapConfigProps } from "@/types/types";
import { BridgevaultAbi } from "@/utils/config/ABIs/bridgevault.abi";
import { getWriteContractInstance } from "@/utils/utilities/getWriteContractInstance";
import { getReadContractInstance } from "@/utils/utilities/getReadContractInstance";
import { estimateGas } from 'wagmi/actions';
import wagmiConfig from "@/utils/config/wagmiConfig";
import { Abi, encodeFunctionData } from "viem";




const _addLiquidityToPair = async (tokenA: `0x${string}`, tokenB: `0x${string}`, amountADesired: bigint, amountBDesired: bigint, amountAMin: bigint, amountBMin: bigint, factoryAddress: `0x${string}`, to: `0x${string}`, deadline: number, contractAddress: `0x${string}`, dexContract: Contract, wjnftc: Contract, usdt: Contract, wft: Contract): Promise<object | void> => {

    try {

        // const wjnftcApproval = await wjnftc!.approve(contractAddress, amountADesired);

        // await wjnftcApproval?.wait();

        // // const usdtApproval = await usdt!.approve(contractAddress, amountBDesired);
        // const wftApproval = await wft.approve(contractAddress, amountBDesired);

        // await wftApproval?.wait();

        // const customErc20A = await getContractInstance(tokenA, Erc20Abi as []);
        // const customErc20B = await getContractInstance(tokenB, Erc20Abi as []);

        // const tokenAApproval = await customErc20A?.approve(DEX_CONTRACT, amountADesired);

        const tokenAAllowance = await getReadContractInstance(tokenA, 'allowance', Erc20Abi as [], [to, DEX_CONTRACT]);

        if (Number(amountADesired) > Number(tokenAAllowance)) {


            // const tokenAApproval = await getWriteContractInstance(tokenA, "approve", Erc20Abi as [], [DEX_CONTRACT, Number(amountADesired) - Number(tokenAAllowance)]);
            const tokenAApproval = await getWriteContractInstance(tokenA, "approve", Erc20Abi as [], [DEX_CONTRACT, Number(amountADesired)]);
            // const tokenAApproval = await getWriteContractInstance(tokenA, "approve", Erc20Abi as [], [DEX_CONTRACT, amountADesired]);

            if (!tokenAApproval) {

                errorMsg("Please Provide Allowance And Try Again");
                return;

            }

        }


        // await tokenAApproval?.wait();

        // const tokenBApproval = await customErc20B?.approve(DEX_CONTRACT, amountBDesired);

        const tokenBAllowance = await getReadContractInstance(tokenB, 'allowance', Erc20Abi as [], [to, DEX_CONTRACT]);

        if (Number(amountBDesired) > Number(tokenBAllowance)) {


            // const tokenBApproval = await getWriteContractInstance(tokenB, "approve", Erc20Abi as [], [DEX_CONTRACT, Number(amountBDesired) - Number(tokenBAllowance)]);
            const tokenBApproval = await getWriteContractInstance(tokenB, "approve", Erc20Abi as [], [DEX_CONTRACT, Number(amountBDesired)]);
            // const tokenBApproval = await getWriteContractInstance(tokenB, "approve", Erc20Abi as [], [DEX_CONTRACT, amountBDesired]);

            if (!tokenBApproval) {

                errorMsg("Please Provide Allowance And Try Again");
                return;

            }

        }


        // await tokenBApproval?.wait();


        // if (wjnftcApproval && wftApproval) {
        // if (tokenAAllowance && tokenBAllowance) {

        // const reciept = await dexContract!.addLiquidity(tokenA, tokenB, amountADesired, amountBDesired, amountAMin, amountBMin, factoryAddress, to, deadline);
        const reciept = await getWriteContractInstance(DEX_CONTRACT, "addLiquidity", DexABI as [], [tokenA, tokenB, amountADesired, amountBDesired, amountAMin, amountBMin, factoryAddress, to, deadline]);

        console.log(reciept);

        return reciept;

        // } else {

        //     errorMsg("Please Provide Approval And Then Try Again");

        // }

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

        // const wjnftc = await getContractInstance(WJNFTC_CONTRACT, WjnftcABI as []);
        // const wft = await getContractInstance(WFT_CONTRACT, WftAbi as []);

        // const customErc20 = await getContractInstance(`0x${path[0].slice(2)}`, Erc20Abi as [])

        // const reserves = await dexContract?.getMyReserve(FACTORY_CONTRACT, WJNFTC_CONTRACT, WFT_CONTRACT);

        // const reserves = await dexContract?.getMyReserve(FACTORY_CONTRACT, path[0], path[1]);
        const reserves = await getReadContractInstance(DEX_CONTRACT, "getMyReserve", DexABI as [], [FACTORY_CONTRACT, path[0], path[1]]);

        console.log(reserves)

        // const amountOutMin: bigint = await dexContract?.getAmountOut(amountIn, reserves![0], reserves![1]);
        const amountOutMin = await getReadContractInstance(DEX_CONTRACT, "getAmountOut", DexABI as [], [amountIn, reserves![0], reserves![1]]);

        // const amountOut: bigint = BigInt((Number(amountOutMin) - (Number(amountOutMin) * Number(slippage?.replace("%",""))/100)));

        const slippageScaled = Math.round(parseFloat(slippage) * 100); // e.g. "0.1" => 10
        const slippageBigInt = BigInt(slippageScaled); // 10n

        // Final amountOut with slippage applied safely

        const amountOut: bigint = amountOutMin! * (BigInt(10000) - slippageBigInt) / BigInt(10000);


        // const amountOut: bigint = BigInt((Number(amountOutMin) - (Number(amountOutMin) * Number(slippage)/100)));
        // const amountOut: bigint = BigInt((Number(amountOutMin) - (Number(amountOutMin) * 20)/100));

        console.log("The amountOut in number is", Number(amountOutMin));
        console.log("The Normal Slippage we are getting is", slippage)
        console.log("The slippage in number is", Number(slippage?.replace("%", "")));


        console.log("The amount we are getting with slippage is", amountOut);

        // const tokenApproval = await customErc20?.approve(DEX_CONTRACT, amountIn);

        const userAllowance = await getReadContractInstance(`0x${path[0].slice(2)}`, 'allowance', Erc20Abi as [], [address, DEX_CONTRACT]);


        if (Number(amountIn) > Number(userAllowance)) {

            // const tokenApproval = await getWriteContractInstance(`0x${path[0].slice(2)}`, "approve", Erc20Abi as [], [DEX_CONTRACT, Number(amountIn) - Number(userAllowance)]);
            const tokenApproval = await getWriteContractInstance(`0x${path[0].slice(2)}`, "approve", Erc20Abi as [], [DEX_CONTRACT, Number(amountIn)]);
            // const tokenApproval = await getWriteContractInstance(`0x${path[0].slice(2)}`, "approve", Erc20Abi as [], [DEX_CONTRACT, amountIn]);

            if (!tokenApproval) {

                errorMsg("Please Provide Approval And Then Try Again");
                return;

            }

        }

        // const tokenApproval = await getWriteContractInstance(`0x${path[0].slice(2)}`, "approve", Erc20Abi as [], [DEX_CONTRACT, amountIn]);

        // await tokenApproval?.wait();


        // if (tokenApproval) {

        // const reciept = await dexContract?.swapExactTokensForTokens(amountIn, amountOut, path, address, Math.floor(Date.now() / 1000) + 120, FACTORY_CONTRACT);
        // const reciept = await getWriteContractInstance(DEX_CONTRACT, "swapExactTokensForTokens", DexABI as [], [amountIn, amountOut, path, address, Math.floor(Date.now() / 1000) + 120, FACTORY_CONTRACT]);
        const reciept = await getWriteContractInstance(DEX_CONTRACT, "swapExactTokensForTokens", DexABI as [], [amountIn, amountOut, path, address, Math.floor(Date.now() / 1000) + 120, FACTORY_CONTRACT]);


        // await reciept?.wait();

        if (reciept) {

            if (path[1] === WJNFTC_CONTRACT) {

                // const receipt = await _convertWjnftcAndSend(wjnftc!, address);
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




        // } else {

        //     errorMsg("Please Provide Approval And Then Try Again");
        //     return;

        // }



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

        console.log("The error we are getting from _swap function is", error);

        const userBalance = await getUserWJNFTCBalance(address);

        console.log("User wjnftc balance is", userBalance);

        if (userBalance && Number(userBalance) > 0) {

            await sendBackJNFTCToUser(userBalance);
            return;

        }

        throw error;

        // throw new Error(error || JSON.stringify(error));

    }

}


// const _swap = async (
//   address: `0x${string}`,
//   amountIn: bigint,
//   slippage: string,
//   path: string[],
//   dexContract: Contract,
//   wjnftcOrUsdt: Contract
// ): Promise<object | void> => {
//   try {
//     // 1. Get reserves
//     const reserves = await getReadContractInstance(
//       DEX_CONTRACT,
//       "getMyReserve",
//       DexABI as [],
//       [FACTORY_CONTRACT, path[0], path[1]]
//     );
//     if (!reserves) throw new Error("Could not fetch reserves");

//     // 2. Get amountOutMin using real-time reserves
//     const amountOutMin = await getReadContractInstance(
//       DEX_CONTRACT,
//       "getAmountOut",
//       DexABI as [],
//       [amountIn, reserves[0], reserves[1]]
//     );

//     const slippagePct = Number(slippage.replace("%", "")) / 100;
//     const amountOut = BigInt(
//       Math.floor(Number(amountOutMin) * (1 - slippagePct))
//     );

//     console.log("Slippage-adjusted amountOut:", amountOut);

//     // 3. Check allowance
//     const tokenIn: `0x${string}` = `0x${path[0].slice(2)}`;
//     const allowance = await getReadContractInstance(
//       tokenIn,
//       "allowance",
//       Erc20Abi as [],
//       [OWNER_ADDRESS, DEX_CONTRACT]
//     );

//     // 4. Approve if necessary
//     if (amountIn > allowance!) {
//       const approvalTx = await getWriteContractInstance(
//         tokenIn,
//         "approve",
//         Erc20Abi as [],
//         [DEX_CONTRACT, amountIn]
//       );
//       if (!approvalTx) {
//         errorMsg("Approval transaction failed");
//         return;
//       }
//     }

//     // 5. Perform swap
//     const receipt = await getWriteContractInstance(
//       DEX_CONTRACT,
//       "swapExactTokensForTokens",
//       DexABI as [],
//       [
//         amountIn,
//         amountOut,
//         // 0,
//         path,
//         address,
//         Math.floor(Date.now() / 1000) + 180, // 3 min deadline
//         FACTORY_CONTRACT,
//       ]
//     );

//     if (!receipt) throw new Error("Swap transaction failed");

//     // 6. Post-swap logic (convert or burn)
//     const outToken = path[1];
//     const target = swapConfig?.find((t) => t.value === outToken);

//     if (outToken === WJNFTC_CONTRACT) {
//       await _convertWjnftcAndSend(address)!;
//       return receipt;
//     }

//     if (target?.isNative) {
//       return receipt;
//     }

//     // Otherwise, call bridge burn API
//     const response = await axios.post(`${base_url}/api/v1/jumbobridge/burn`, {
//       wrappedToken: outToken,
//       amount: amountOut.toString(),
//       destination: address,
//       targetChainId: target?.chainId,
//     });

//     console.log("Bridge Burn Response:", response.data);
//     return receipt;
//   } catch (error: any) {
//     console.error("Swap failed:", error.message || error);
//     errorMsg(error.message || "Unexpected error during swap.");
//   }
// };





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

// const _convertWjnftcAndSend = async (wjnftc: Contract, address: `0x${string}`): Promise<void | null | object> => {



const _convertWjnftcAndSend = async (address: `0x${string}`): Promise<void | null | object> => {

    try {

        return new Promise(async (resolve, reject) => {

            setTimeout(async () => {

                try {

                    // const userBalance = await wjnftc!.balanceOf(address!);
                    const userBalance = await getReadContractInstance(WJNFTC_CONTRACT, "balanceOf", WjnftcABI as [], [address]);

                    console.log("The User Balance Is", Number(userBalance));

                    if (Number(userBalance) > 0) {

                        // console.log("The wjnftc contract instance is", wjnftc);

                        // const reciept = await wjnftc!.withdraw(userBalance);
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

    // console.log("Inside Claim Rewards Function")

    try {

        // console.log("Inside Another Claim Rewards Function")

        // const contract = await getContractInstance(contractAddress, abi as []);

        // console.log(contract);

        // const estimatedGas = await contract!.claimRewards.estimateGas({

        //     from: userAddress,

        // })


        // const receiept = await contract!.claimRewards({

        //     gasLimit: estimatedGas,

        // });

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

        // console.log("Inside unstake function")

        // const contract = await getContractInstance(contractAddress, Abi as []);

        // const estimatedGas = await contract!.unstake.estimateGas(amount, {

        //     from: userAddress

        // })

        // const receipt = await contract!.unstake(amount, {
        //     gasPrice: estimatedGas,
        // });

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

        // const contract = await getContractInstance(contractAddress, Abi as []);

        // const reciept = await contract?.stake({ value: ethers?.parseUnits(amount.toString()) });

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
        const customToken = await getContractInstance(tokenB, Erc20Abi as [])


        if (tokenA === WJNFTC_CONTRACT || tokenB === WJNFTC_CONTRACT) {

            // const userWjnftcBalance = await wjnftc!.balanceOf(to);
            const userWjnftcBalance = await getReadContractInstance(WJNFTC_CONTRACT, "balanceOf", WjnftcABI as [], [to]);
            // const userWftBalance = await wft?.balanceOf(to);
            // const customTokenBalance = await customToken?.balanceOf(to);
            const customTokenBalance = await getReadContractInstance(tokenB, "balanceOf", Erc20Abi as [], [to]);

            if (userWjnftcBalance! >= amountADesired && customTokenBalance! >= amountBDesired) {

                const receipt = await _addLiquidityToPair(tokenA, tokenB, amountADesired, amountBDesired, amountAMin, amountBMin, factoryAddress, to, deadline, contractAddress, dexContract!, wjnftc!, usdt!, wft!);

                return receipt;

            } else {

                const wrappedAmountNeeded = amountADesired - userWjnftcBalance!;

                console.log("The wrapped amount we needed is", wrappedAmountNeeded);


                // const addWjnftcTokens = await wjnftc!.deposit({ value: wrappedAmountNeeded });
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

        const customErc20 = await getContractInstance(`0x${path[0].slice(2)}`, Erc20Abi as []);


        console.log(path)

        if (path[0] === WJNFTC_CONTRACT) {

            // const userBalance = await wjnftc!.balanceOf(address);
            const userBalance = await getReadContractInstance(WJNFTC_CONTRACT, 'balanceOf', WjnftcABI as [], [address]);

            if (userBalance! >= amountIn) {

                const reciept = await _swap(address, amountIn, slippage, path, dexContract!, wjnftc!);

                return reciept

            } else {

                const wrappedAmountNeeded = amountIn - userBalance!;

                // const addWjnftcTokens = await wjnftc!.deposit({ value: wrappedAmountNeeded });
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

            // const userBalance = await usdt!.balanceOf(address!);

            // const userBalance = await customErc20?.balanceOf(address);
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

        const dexContract = await getContractInstance(DEX_CONTRACT, DexABI as []);
        const factoryContract = await getContractInstance(FACTORY_CONTRACT, FactoryABI as []);

        // const pairAddress = await factoryContract?.getPair(tokenA, tokenB);
        const pairAddress = await getReadContractInstance(FACTORY_CONTRACT, "getPair", FactoryABI as [], [tokenA, tokenB]);

        console.log("The pair address is", pairAddress);

        // const lpTokenContract = await getContractInstance(pairAddress!, UniswapErc20ABI as []);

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

        // const lpTokenApproval = await lpTokenContract?.approve(DEX_CONTRACT, liquidity);

        const lpTokenAllowance = await getReadContractInstance(pairAddress!, "allowance", Erc20Abi as [], [to, DEX_CONTRACT]);

        console.log("The liquidity is", liquidity)

        console.log("The lp token allowance is", lpTokenAllowance);

        console.log("The subtraction of liquidity - lptokenbalance is", (Number(liquidity) - Number(lpTokenAllowance)));

        if (Number(liquidity) > Number(lpTokenAllowance)) {

            // const lpTokenApproval = await getWriteContractInstance(pairAddress!, "approve", Erc20Abi as [], [DEX_CONTRACT, liquidity - lpTokenAllowance!]);
            const lpTokenApproval = await getWriteContractInstance(pairAddress!, "approve", Erc20Abi as [], [DEX_CONTRACT, Number(liquidity) - Number(lpTokenAllowance)]);

            if (!lpTokenApproval) {

                errorMsg("Please Provide Approval And Try Again");
                return;

            }

        }

        // const lpTokenApproval = await lpTokenContract?.approve(DEX_CONTRACT, liquidity);

        // await lpTokenApproval?.wait();

        // const reciept = await dexContract?.removeLiquidity(tokenA, tokenB, liquidity, amountAMin, amountBMin, to, deadline, factoryAddress);
        const reciept = await getWriteContractInstance(DEX_CONTRACT, "removeLiquidity", DexABI as [], [tokenA, tokenB, liquidity, amountAMin, amountBMin, to, deadline, factoryAddress]);


        if (reciept) {

            // const wjnftc: ethers.Contract = await getContractInstance(WJNFTC_CONTRACT, WjnftcABI as []) as ethers.Contract;

            // const userWjnftcBalance = await wjnftc!.balanceOf(to);

            if (tokenA === WJNFTC_CONTRACT || tokenB === WJNFTC_CONTRACT) {

                const userWjnftcBalance = await getReadContractInstance(WJNFTC_CONTRACT, 'balanceOf', WjnftcABI as [], [to]);

                console.log("The user jnftc balance we are getting from line 598 is", userWjnftcBalance);

                if (userWjnftcBalance! > 0) {

                    // const reciept = await wjnftc!.withdraw(userWjnftcBalance);
                    const reciept = await getWriteContractInstance(WJNFTC_CONTRACT, "withdraw", WjnftcABI as [], [userWjnftcBalance]);

                    // await reciept?.wait();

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


// export const lockTokensIntoContract = async(chainConfig: {contractAddress: string, provider: string, chainId: string, tokenList: [{label: string, value: string}]}): Promise<void> => {
export const lockTokensIntoContract = async (contractAddress: string, tokenAddress: string, amount: bigint, recipientAddress: string): Promise<object | void> => {

    try {


        // const provider = new ethers.JsonRpcProvider(chainConfig?.provider);
        // console.log("The Provider is", provider);
        // const signer = await provider?.getSigner();

        // console.log("The signer is", signer);

        // const contract = new ethers.Contract(chainConfig?.contractAddress, BridgevaultAbi, signer);

        // console.log("The contract is", contract);

        // const contract = await getContractInstance(`0x${chainConfig?.contractAddress.slice(2)}`, BridgevaultAbi as []);

        const allowance = await getReadContractInstance(`0x${tokenAddress?.slice(2)}`, "allowance", Erc20Abi as [], [recipientAddress, DEX_CONTRACT]);

        if (Number(amount) > Number(allowance)) {


            const tokeApproval = await getWriteContractInstance(`0x${tokenAddress?.slice(2)}`, "approve", Erc20Abi as [], [contractAddress, Number(amount) - Number(allowance)]);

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

export const getUserWJNFTCBalance = async (address: `0x${string}`): Promise<bigint | void> => {

    try {

        const userBalance = await getReadContractInstance(WJNFTC_CONTRACT, "balanceOf", WjnftcABI as [], [address]);

        return userBalance;

    } catch (error) {

        console.log(error);

        throw error;

    }

}

export const sendBackJNFTCToUser = async (userBalance: bigint): Promise<object | void> => {

    try {

        // const userBalance = await getReadContractInstance(WJNFTC_CONTRACT, "balanceOf", WjnftcABI as [], [address]);

        // if (Number(userBalance) > 0) {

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


        // }

    } catch (error) {

        console.log(error);

    }

}