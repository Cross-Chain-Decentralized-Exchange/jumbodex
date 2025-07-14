import { TokenConfigProps, UserTokenBalanceProps } from "@/types/types";
import { DexABI } from "@/utils/config/ABIs/dex.abi";
import { Erc20Abi } from "@/utils/config/ABIs/erc20.abi";
import { StakeABI } from "@/utils/config/ABIs/stake.abi";
import { UsdtABI } from "@/utils/config/ABIs/usdt.abi";
import { WftAbi } from "@/utils/config/ABIs/wft.abi";
import { WjnftcABI } from "@/utils/config/ABIs/wnjftc.abi";
import { DEX_CONTRACT, FACTORY_CONTRACT, STAKING_CONTRACT_ADDRESS, USDT_CONTRACT, WFT_CONTRACT, WJNFTC_CONTRACT } from "@/utils/config/addressesConfig";
import { tokenConfig } from "@/utils/config/tokenConfig";
import wagmiConfig from "@/utils/config/wagmiConfig";
import { getReadContractInstance } from "@/utils/utilities/getReadContractInstance";
import { errorMsg, formatBalance } from "@/utils/utilities/utilities";

import { ethers, EventLog, Log } from "ethers";

import { watchContractEvent } from "wagmi/actions";

import { getPublicClient } from "wagmi/actions";



export const base_url: string = process.env.NEXT_PUBLIC_BASE_URL ?? "";

export const base_url_transaction: string = process.env.NEXT_PUBLIC_BASE_TRANSACTION_URL ?? "";
export const providerUrl: string = process.env.NEXT_PUBLIC_PROVIDER ?? "";


export const getContractInstance = async(contractAddress: `0x${string}`, abi:[]) => {

    try {
        
        const provider = new ethers.BrowserProvider(window?.ethereum);

        const signer = await provider.getSigner();

        return new ethers.Contract(contractAddress , abi , signer);

    } catch (error) {

        console.log(error);
        
    }

}

export const getReadEtherContractInstance = async(contractAddress: `0x${string}`, abi:[]) => {

    try {
        
        const provider: ethers.Provider = new ethers.JsonRpcProvider(providerUrl);

        return new ethers.Contract(contractAddress, abi, provider);

    } catch (error) {

        console.log(error);
        
    }

}

export const getTotalStakedAmount = async(userAddress: `0x${string}`, contractAddress: `0x${string}`, abi:[]) => {

    try {

        const userTotalStakedAmount = await getReadContractInstance(contractAddress, "gettotaluserstake", abi, [userAddress]);

        return userTotalStakedAmount;


    } catch (error) {

        console.log(error);
        
    }

}


export const getTotalLockedAmount = async(userAddress: `0x${string}`, contractAddress: `0x${string}`, abi:[]) => {

    try {
    

        const userTotalLockedAmount = await getReadContractInstance(contractAddress, "totalLockedamount", abi, [userAddress]);

        console.log("Total Locked Amount Of The User is" , userTotalLockedAmount);

        return userTotalLockedAmount;

    } catch (error) {

        console.log(error);
        
    }

}

export const getLastClaimedAt = async(userAddress: `0x${string}` , contractAddress: `0x${string}` , abi:[]) => {

    try {
        

        const userLastClaimDate = await getReadContractInstance(contractAddress, "getLastClaimDate", abi, [userAddress]);

        return userLastClaimDate;

    } catch (error) {

        console.log(error);
        
    }

}


export const getNextRewardAt = async(userAddress: `0x${string}`, contractAddress: `0x${string}`, abi:[]) => {

    try {
        
        const userNextRewardDate = await getReadContractInstance(contractAddress, "getNextRewardDate", abi, [userAddress]);


        return userNextRewardDate;

    } catch (error) {

        console.log(error);
        
    }

}


export const getTotalRewards = async(userAddress: `0x${string}`, contractAddress: `0x${string}`, abi:[]) => {

    try {

        const userTotalRewards = await getReadContractInstance(contractAddress, "getTotaluserReward", abi, [userAddress]);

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

        return notifications;

    } catch (error) {

        console.log(error);
        
    }

}

export const getRewardsClaimedNotifications = async(useraddress: `0x${string}`, contractAddress: `0x${string}`, abi:[]) => {

    try {

        const notifications = watchContractEvent(wagmiConfig, {

            address: contractAddress,
            abi: abi,
            eventName: "RewardsClaimed",
            fromBlock: BigInt(0),
            onLogs: (logs) => {

                console.log("The logs are", logs);

            }


        })

        const publicClient = getPublicClient(wagmiConfig);

        const eventAbi = abi.find((item: {type: string, name: string}) => item.type === 'event' && item.name === 'RewardsClaimed');

        const claimNotifications = await publicClient?.getLogs({

            address: useraddress,
            event: eventAbi,
            fromBlock: "earliest",
            toBlock: "latest",


        })

        console.log("The notifications are", claimNotifications);


    } catch (error) {

        console.log(error);
        
    }

}

export const getAllNotifications = async(userAddress: `0x${string}`, contractAddress: `0x${string}`, abi:[]) => {

    try {

        const allNotifications = await getReadContractInstance(contractAddress, "getAllNotifications", abi , [userAddress]);

        return allNotifications;

    } catch (error) {

        console.log(error);
        
    }

}




export const getRewardRatePerYear = async() => {

    try {

        const rewardRate = await getReadContractInstance(STAKING_CONTRACT_ADDRESS, "rewardRatePerYear", StakeABI as []);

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

        const amounOut = await getReadContractInstance(DEX_CONTRACT, "getAmountOut", DexABI as [], [amountIn, reserveIn, reserveOut]);

        return amounOut;

    } catch (error) {

        console.log(error);
        
    }

}

export const getTokenReserves = async(tokenAddress1: `0x${string}`, tokenAddress2: `0x${string}`): Promise<bigint[]> => {

    try {

        const reserves = await getReadContractInstance(DEX_CONTRACT, "getMyReserve", DexABI as [], [FACTORY_CONTRACT, tokenAddress1, tokenAddress2]);

        return reserves!;

    } catch (error) {

        console.log(error);

        return [];
        
    }

}

export const getUserLPTokens = async(userAddress: `0x${string}`, pairAddress: string): Promise<bigint  | void> => {

    try {
        
        if(pairAddress.toString().startsWith("0x000") || pairAddress === undefined){
            
            errorMsg("Pair Doesnt Exist");
            
            return;
            
        }

        const userLPTokenBalance = await getReadContractInstance(DEX_CONTRACT, "getLPTokens", DexABI as [], [userAddress, pairAddress])

        return userLPTokenBalance;

        
    } catch (error) {

        console.log(error);
    
    }

}


export const getUserInvestments = async(userAddress: `0x${string}`, pairAddress: string): Promise<[bigint, bigint] | void> => {

    try {

        if(pairAddress.toString().startsWith("0x000")){
            
            errorMsg("Pair Doesnt Exist");
            
            return;
            
        }


        const userInvestment = await getReadContractInstance(DEX_CONTRACT, "getUserPosition", DexABI as [], [userAddress, pairAddress])

        console.log("The user investments are", userInvestment);

        return userInvestment;


    } catch (error) {

        console.log(error);
        
    }

}

export const getUserTokenBalance = async(userAddress: string , contractAddress: string): Promise<bigint | void> => {

    try {
        
        if(!userAddress || !contractAddress){

            errorMsg("Please Provide Both UserAddress And contractAddress");

            return;

        }

        const userBalance = await getReadContractInstance(`0x${contractAddress?.slice(2)}`, "balanceOf", Erc20Abi as [], [userAddress])

        console.log("The user balance is", userBalance);

        return userBalance;



    } catch (error) {

        console.log(error);
        
    }

}

export const getUserAllPairs = async(userAddress: `0x${string}`): Promise<string[] | void> => {

    try {
        
        const allPairs = await getReadContractInstance(DEX_CONTRACT, "getAllUserPositions", DexABI as [], [userAddress]);

        console.log("The pairs we are getting are", allPairs);

        return allPairs;

    } catch (error) {

        console.log(error);
        
    }

}

export const getSwapNotifications = async(userAddress: `0x${string}`): Promise<(EventLog | Log)[] | void> => {

    try {
        
        const contract: ethers.Contract = await getReadEtherContractInstance(DEX_CONTRACT, DexABI as []) as ethers.Contract;


        const swapNotifications = contract?.filters?.TokenSwap(`${userAddress}`);

        const userSwapNotifications = await contract?.queryFilter(swapNotifications);

        return userSwapNotifications;


    } catch (error) {

        console.log(error);
        
    }

} 

export const getLiquidityNotifications = async(userAddress: `0x${string}`): Promise<(EventLog | Log)[] | void> => {

    try {
        
        const contract: ethers.Contract  = await getReadEtherContractInstance(DEX_CONTRACT, DexABI as []) as ethers.Contract;

        const liquidityNotifications = contract?.filters?.information(`${userAddress}`);

        const userLiquidityNotifications = await contract?.queryFilter(liquidityNotifications);

        return userLiquidityNotifications;

    } catch (error) {

        console.log(error);
        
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

export const getUserTokensList = async(address: `0x${string}`): Promise<UserTokenBalanceProps[] | void> => {

    try {

        const userTokenBalances: UserTokenBalanceProps[] = [];

        const avaiableTokens = tokenConfig?.map((token) => token?.value);

        console.log("The available token address are", avaiableTokens);

        for(let i=0; i < avaiableTokens?.length; i++){

            const userBalance = await getUserTokenBalance(address, avaiableTokens[i]);
            if(Number(userBalance) > 0){

                userTokenBalances?.push({address: avaiableTokens[i], balance: formatBalance(userBalance!)});

            }

        }

        return userTokenBalances;


        
    } catch (error) {

        console.log(error);
        throw error;
        
    }

}
