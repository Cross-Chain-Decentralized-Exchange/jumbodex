import { TokenConfigProps } from "@/types/types";
import { JNFTCT_CONTRACT, NWUSDT_CONTRACT, USDTT_CONTRACT, WFT_CONTRACT, WJNFTC_CONTRACT, WUSDT_CONTRACT } from "./addressesConfig";

export const tokenConfig: TokenConfigProps[] = [

    {
        label: "JNFTC",
        value: WJNFTC_CONTRACT,
    },
    // {
    //     label: "USDT",
    //     value: WUSDT_CONTRACT,

    // },
    {
        label: "WFT",
        value: WFT_CONTRACT,


    },
    // {
    //     label: "BTC",
    //     value: "0x112fd42a7163d022D2a378a5947423ad076154D2",
    //     isNative: true,
    //     chainId: 234

    // },
    // {

    //     label: "JNFTCT",
    //     value: JNFTCT_CONTRACT,


    // },
    // {

    //     label: "USDTT",
    //     value: USDTT_CONTRACT,


    // },
    {

        label: "NUSDT",
        value: NWUSDT_CONTRACT

    }



]