import {writeContract, waitForTransactionReceipt} from "wagmi/actions";
import wagmiConfig from "../config/wagmiConfig";



export const getWriteContractInstance = async(contractAddress: `0x${string}`, functionName: string, abi: [], args?: any[], value?: bigint, gas?: bigint) => {

    try {
        
        const txHash = await writeContract(wagmiConfig, {

            address: contractAddress,
            abi,
            functionName: functionName,
            args,
            value,
            gas

        });

        const reciept = await waitForTransactionReceipt(wagmiConfig, {

            hash: txHash

        });

        console.log("The transaction hash we are recieiving from writeContract wagmi is", reciept?.transactionHash);

        return reciept;

    } catch (error) {

        console.log(error);
        throw error;
        
    }

}