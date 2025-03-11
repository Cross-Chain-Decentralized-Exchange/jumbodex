import {ABI} from "@/utils/config/abi";

import {ethers} from "ethers";


// export const CONTRACT_ADDRESS: `0x${string}` = "0x5F0DD1658CE345678B1c280890aA5E6FB9DB67b9"; 
export const CONTRACT_ADDRESS: `0x${string}` = "0xAA3D220f91750E39E6DbCCCd0DD48c4d1d31ed7a"; 
export const ANOTHER_CONTRACT_ADDRESS: `0x${string}` = "0xa9cE71b2102B20135eDac904AC6C64379E2a3A0f";



export const Abi = ABI;

export const getContractInstance = async(contractAddress: `0x${string}`, abi:[]) => {

    try {
        
        // const provider = new ethers.JsonRpcProvider("https://rpcnode.jumbochain.org");
        const provider = new ethers.BrowserProvider(window?.ethereum);

        // const feeData = await provider?.getFeeData();

        // console.log("The Fee Data is" , feeData);

        // console.log("The provider is" , provider);

        const signer = await provider.getSigner();

        // console.log("The Signer is" , signer);

        // return new ethers.Contract(CONTRACT_ADDRESS , Abi , signer);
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