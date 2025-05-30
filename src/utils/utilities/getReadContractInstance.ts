import {readContract} from "wagmi/actions";
import wagmiConfig from "../config/wagmiConfig";

export const getReadContractInstance = async(contractAddress: `0x${string}`, functionName: string , abi: [], args?: any[]) => {

    try {
        
        // const {data} = useReadContract({
        const data = await readContract(wagmiConfig, {

            abi: abi,
            address: contractAddress,
            functionName: functionName,
            args: args,

        });

        console.log("The data we are getting from wagmi contract is", data);

        return data;

    } catch (error) {

        console.log(error);
        
    }

}