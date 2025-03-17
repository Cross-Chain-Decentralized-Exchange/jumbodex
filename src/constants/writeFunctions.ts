import { ethers } from "ethers";
import { getContractInstance } from "./readFunctions";

export const claimRewards = async(userAddress: `0x${string}`, contractAddress: `0x${string}`, abi: {}) => {

    console.log("Inside Claim Rewards Function")

    try {

        console.log("Inside Another Claim Rewards Function")
        
        const contract = await getContractInstance(contractAddress, abi as []);

        console.log(contract);

        const estimatedGas = await contract!.claimRewards.estimateGas({
            
            from : userAddress,

        })

        const receiept = await contract!.claimRewards({

            gasLimit: estimatedGas,

        });

        return receiept;

    } catch (error) {

        console.log(error);
        
    }

}

export const unStake = async(amount: bigint , userAddress: `0x${string}`, contractAddress: `0x${string}`, Abi: {}) => {

    try {
        
        console.log("Inside unstake function")
        
        const contract = await getContractInstance(contractAddress, Abi as []);

        const estimatedGas = await contract!.unstake.estimateGas(amount , {

            from: userAddress

        })

        console.log("The estimated gas is" , estimatedGas)


        const receipt = await contract!.unstake(amount, {
            gasPrice: estimatedGas,
          });

        console.log(receipt);

        return receipt;

    } catch (error) {

        console.log(error);
        
    }

}

export const stake = async(amount: bigint, contractAddress: `0x${string}`, Abi: {}) => {

    try {
        
        const contract = await getContractInstance(contractAddress, Abi as []);

        const reciept = await contract?.stake({value: ethers?.parseUnits(amount.toString())});

        return reciept;

    } catch (error) {

        console.log(error);
        
    }

}