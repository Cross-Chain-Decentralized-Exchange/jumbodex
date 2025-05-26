import { DexABI } from "@/utils/config/ABIs/dex.abi";
import { Erc20Abi } from "@/utils/config/ABIs/erc20.abi";
import { FactoryABI } from "@/utils/config/ABIs/factory.abi";
import {StakeABI} from "@/utils/config/ABIs/stake.abi";
import { UniswapErc20ABI } from "@/utils/config/ABIs/uniswaperc20.abi";
import { UsdtABI } from "@/utils/config/ABIs/usdt.abi";
import { WftAbi } from "@/utils/config/ABIs/wft.abi";
import { errorMsg } from "@/utils/utilities/utilities";

import {ethers} from "ethers";


export const STAKING_CONTRACT_ADDRESS: `0x${string}` = "0xAA3D220f91750E39E6DbCCCd0DD48c4d1d31ed7a"; 



export const USDT_CONTRACT: `0x${string}` = "0x7169D38820dfd117C3FA1f22a697dBA58d90BA06";
export const WUSDT_CONTRACT: `0x${string}` = "0xF121f1eC2A12726FbF1b4f72aF398520d52Ab194";
export const WJNFTC_CONTRACT: `0x${string}` = "0xFFC8a880430c7d91f0733eBE697D554d07795895";
export const FACTORY_CONTRACT: `0x${string}` = "0x7cd322bE0a8abF8534d64d923bb3E660A087c30e";
export const DEX_CONTRACT: `0x${string}` = "0xD19625600695bE335E598DB6eD82fC7A2677d804";
export const WFT_CONTRACT: `0x${string}` = "0xf4a69c51fA4842D4A5B98C2dD505D8AF2BcdbB2A";

export const base_url: string = process.env.NEXT_PUBLIC_BASE_URL ?? "";


export const getContractInstance = async(contractAddress: `0x${string}`, abi:[]) => {

    try {
        
        const provider = new ethers.BrowserProvider(window?.ethereum);
        // const provider = new ethers.JsonRpcProvider("https://testnode.jumbochain.org");
         
        const signer = await provider.getSigner();


        return new ethers.Contract(contractAddress , abi , signer);

    } catch (error) {

        console.log(error);
        
    }

}

export const getTotalStakedAmount = async(userAddress: `0x${string}`, contractAddress: `0x${string}`, abi:[]) => {

    try {
        
        const contract = await getContractInstance(contractAddress , abi);

        // console.log(contract)

        const userTotalStakedAmount = await contract!.gettotaluserstake(userAddress);

        console.log("Total Staked Amount By the User is" , userTotalStakedAmount);

        return userTotalStakedAmount;


    } catch (error) {

        console.log(error);
        
    }

}


export const getTotalLockedAmount = async(userAddress: `0x${string}`, contractAddress: `0x${string}`, abi:[]) => {

    try {
        
        const contract  = await getContractInstance(contractAddress , abi);

        const userTotalLockedAmount = await contract!.totalLockedamount(userAddress);

        console.log("Total Locked Amount Of The User is" , userTotalLockedAmount);

        return userTotalLockedAmount;

    } catch (error) {

        console.log(error);
        
    }

}

export const getLastClaimedAt = async(userAddress: `0x${string}` , contractAddress: `0x${string}` , abi:[]) => {

    try {
        
        const contract = await getContractInstance(contractAddress , abi);

        const userLastClaimDate = await contract!.getLastClaimDate(userAddress);

        console.log(userLastClaimDate);

        return userLastClaimDate;

    } catch (error) {

        console.log(error);
        
    }

}


export const getNextRewardAt = async(userAddress: `0x${string}`, contractAddress: `0x${string}`, abi:[]) => {

    try {
        
        const contract = await getContractInstance(contractAddress , abi);

        const userNextRewardDate = await contract!.getNextRewardDate(userAddress);

        console.log(userNextRewardDate);

        return userNextRewardDate;

    } catch (error) {

        console.log(error);
        
    }

}


export const getTotalRewards = async(userAddress: `0x${string}`, contractAddress: `0x${string}`, abi:[]) => {

    try {

        const contract = await getContractInstance(contractAddress , abi);

        const userTotalRewards = await contract!.getTotaluserReward(userAddress);

        console.log("Total Rewards Of The User Are" , userTotalRewards);

        return userTotalRewards;
        
    } catch (error) {

        console.log(error);
        
    }

}

export const getStakedNotifications = async(userAddress: `0x${string}`, contractAddress: `0x${string}`, abi:[]) => {

    try {
        
        const contract = await getContractInstance(contractAddress , abi);

        const stakedNotifications = contract?.filters.Staked(`${userAddress}`)

        const notifications = await contract?.queryFilter(stakedNotifications!);

        // console.log(`Staked Notifications For ${userAddress}` , notifications);

        return notifications;

        

    } catch (error) {

        console.log(error);
        
    }

}

export const getUnstakedNotifications = async(userAddress: `0x${string}`, contractAddress: `0x${string}`, abi:[]) => {

    try {
        
        const contract = await getContractInstance(contractAddress , abi);

        const unstakedNotifications = contract?.filters.Unstaked(`${userAddress}`);

        const notifications = await contract?.queryFilter(unstakedNotifications!);

        // console.log(`Unstaked Notifications for ${userAddress} are ${notifications}`);

        return notifications;

    } catch (error) {

        console.log(error);
        
    }

}

export const getRewardsClaimedNotifications = async(useraddress: `0x${string}`, contractAddress: `0x${string}`, abi:[]) => {

    try {
        
        const contract = await getContractInstance(contractAddress , abi);

        const rewardsClaimed = contract?.filters.RewardsClaimed(`${useraddress}`);

        const notifications = await contract?.queryFilter(rewardsClaimed!);

        // console.log(`Rewards Claimed For ${useraddress} are ${notifications}`);

        return notifications;

    } catch (error) {

        console.log(error);
        
    }

}

export const getAllNotifications = async(userAddress: `0x${string}`, contractAddress: `0x${string}`, abi:[]) => {

    try {

        const contract = await getContractInstance(contractAddress , abi);

        const allNotifications = await contract!.getAllNotifications(userAddress);

        // console.log(allNotifications);

        return allNotifications;

    } catch (error) {

        console.log(error);
        
    }

}

export const getRewardRatePerYear = async() => {

    try {
        
        const contract = await getContractInstance(STAKING_CONTRACT_ADDRESS, StakeABI as []);

        const rewardRate = await contract?.rewardRatePerYear();

        return rewardRate;

    } catch (error) {

        console.log(error);
        
    }

}


export const getUsdtBalance = async(address: `0x${string}`): Promise<bigint | void> => {

    try {
        
        const usdt = await getContractInstance(USDT_CONTRACT, UsdtABI as []);

        const userBalance = await usdt!.balanceOf(address);

        return userBalance;

    } catch (error) {

        console.log(error);
        
    }

}

export const getUserWftBalance = async(address: `0x${string}`): Promise<bigint | void> => {

    try {
        
        const wftContract = await getContractInstance(WFT_CONTRACT, WftAbi as []);

        const userWftBalance = await wftContract?.balanceOf(address);

        return userWftBalance;

    } catch (error) {

        console.log(error);
        
    }

}

export const getTokenAmountOut = async(amountIn: bigint, reserveIn: bigint, reserveOut: bigint): Promise<bigint | void> => {

    try {

        const contract = await getContractInstance(DEX_CONTRACT, DexABI as []);

        const amounOut = await contract!.getAmountOut(amountIn, reserveIn, reserveOut);

        return amounOut;

    } catch (error) {

        console.log(error);
        
    }

}

export const getTokenReserves = async(tokenAddress1: `0x${string}`, tokenAddress2: `0x${string}`): Promise<bigint[]> => {

    try {

        const contract = await getContractInstance(DEX_CONTRACT, DexABI as []);
        
        const reserves = await contract!.getMyReserve(FACTORY_CONTRACT, tokenAddress1, tokenAddress2);

        return reserves;

    } catch (error) {

        console.log(error);

        return [];
        
    }

}

// export const getUserLPTokens = async(userAddress: `0x${string}`, tokenA: `0x${string}`, tokenB: `0x${string}`): Promise<bigint  | void> => {
export const getUserLPTokens = async(userAddress: `0x${string}`, pairAddress: string): Promise<bigint  | void> => {

    try {

        // const factoryContract = await getContractInstance(FACTORY_CONTRACT, FactoryABI as []);
        
        // const pairAddress = await factoryContract?.getPair(tokenA, tokenB);
        
        // console.log("The Pair Address is", pairAddress);

        
        if(pairAddress.toString().startsWith("0x000")){
            
            errorMsg("Pair Doesnt Exist");
            
            return;
            
        }
        
        const dexContract = await getContractInstance(DEX_CONTRACT, DexABI as []);

        const userLPTokenBalance = await dexContract?.getLPTokens(userAddress, pairAddress);

        return userLPTokenBalance;

        
    } catch (error) {

        console.log(error);
        
    }

}

// export const getUserAddedReserves = async(userAddress: `0x${string}`): Promise<object | void> => {

//     try {
        
//         const dexContract = await getContractInstance(DEX_CONTRACT, DexABI as []);
//         const factoryContract = await getContractInstance(FACTORY_CONTRACT, FactoryABI as []);
        
//         const reserves = await dexContract?.getMyReserve(FACTORY_CONTRACT, WJNFTC_CONTRACT, WFT_CONTRACT);
        
//         console.log("The pool reserves are ", reserves);
        
//         const userLPTokenBalance = await getUserLPTokens(userAddress, WJNFTC_CONTRACT, WFT_CONTRACT);
        
//         console.log("The User LP Token Balance is", userLPTokenBalance);
        
//         const pairAddress = await factoryContract?.getPair(WJNFTC_CONTRACT, WFT_CONTRACT);
        
        
//         const pairContract = await getContractInstance(pairAddress, UniswapErc20ABI as []);

//         const totalSupply = await pairContract?.totalSupply();

//         console.log("The Total Supply is", totalSupply);

//         const amount0 = (reserves[0]! * userLPTokenBalance!) / totalSupply;
//         const amount1 = (reserves[1]! * userLPTokenBalance!) / totalSupply;

//         console.log("The Token1 Amount is", amount0);
//         console.log("The Token2 Amount is", amount1);

//     } catch (error) {

//         console.log(error);
        
//     }

// }

export const getUserInvestments = async(userAddress: `0x${string}`, pairAddress: string): Promise<[bigint, bigint] | void> => {

    try {

        // const factoryContract = await getContractInstance(FACTORY_CONTRACT, FactoryABI as []);
        
        // const pairAddress = await factoryContract?.getPair(WJNFTC_CONTRACT, WFT_CONTRACT);
        
        // console.log("The Pair Address is", pairAddress);

        if(pairAddress.toString().startsWith("0x000")){
            
            errorMsg("Pair Doesnt Exist");
            
            return;
            
        }

        const dexContract = await getContractInstance(DEX_CONTRACT, DexABI as []);

        const userInvestment = await dexContract?.getUserPosition(userAddress, pairAddress);

        console.log("The user investments are", userInvestment);

        return userInvestment;


    } catch (error) {

        console.log(error);
        
    }

}

export const getUserTokenBalance = async(userAddress: `0x${string}` , contractAddress: string): Promise<bigint | void> => {

    try {
        
        if(!userAddress || !contractAddress){

            errorMsg("Please Provide Both UserAddress And contractAddress");

            return;

        }

        console.log(userAddress, contractAddress);

        console.log(`0x${contractAddress?.slice(2)}`);

        const erc20Contract = await getContractInstance(`0x${contractAddress.slice(2)}`, Erc20Abi as []);

        console.log(erc20Contract);

        const userBalance = await erc20Contract!.balanceOf(userAddress);

        console.log("The user balance is", userBalance);

        return userBalance;



    } catch (error) {

        console.log(error);
        
    }

}

export const getUserAllPairs = async(userAddress: `0x${string}`): Promise<string[] | void> => {

    try {
        
        const dexContract = await getContractInstance(DEX_CONTRACT, DexABI as []);

        const allPairs = await dexContract?.getAllUserPositions(userAddress);

        console.log("The pairs we are getting are", allPairs);

        return allPairs;

    } catch (error) {

        console.log(error);
        
    }

}

// export const getContractsList = async(userAddress: `0x${string}`) => {

//     try {

//         const abis = [ABI, AnotherABI];

//         const contractAddresses: `0x${string}`[] = [CONTRACT_ADDRESS, ANOTHER_CONTRACT_ADDRESS];
        
//         const provider = new ethers.BrowserProvider(window?.ethereum);

//         const signer = await provider.getSigner();

//         const contracts = contractAddresses.map((address: `0x${string}`, index: number) => {

//             return new ethers.Contract(address, abis[index], signer);

//         })

//        const allContracts = await Promise.all(contracts.map(async(contract: ethers.Contract, index: number) => {

//             try {
                
//                 const userBalance = await contract.gettotaluserstake(userAddress);

//                 if(userBalance > 0){

//                     return contract.getAddress();

//                 }

//                 return null;

//             } catch (error) {

//                 console.log(error);
                
//             }

//        }))

//        const contractsWithBalances: string[] =  allContracts.filter((address) => address != null);

//        console.log("the contracts with balances are", contractsWithBalances);

//        return contractsWithBalances;

//     } catch (error) {

//         console.log(error);
        
//     }

// }