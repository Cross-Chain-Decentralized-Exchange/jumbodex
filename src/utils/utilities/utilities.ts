import { ethers } from "ethers"
import toast, {} from "react-hot-toast";

export const formatBalance = (balance: bigint): string => {

    // console.log("This is the balance i am getting", balance);

    const formattedAmount = ethers?.formatUnits(balance ?? "0", "ether");
    
    return formattedAmount?.slice(0, formattedAmount?.indexOf(".") + 5);

}

export const successMsg = (msg:string) => toast.success(msg, {duration: 3000});

export const errorMsg = (msg: string) => toast.error(msg, {duration: 3000});

export const warnMsg = (msg: string) => toast(msg, {

    style: {

        background: "#ffe0b2",
        color: "#7a4f01",
        fontSize: 15

    },
    duration: 5000,
    position: "bottom-right"

})