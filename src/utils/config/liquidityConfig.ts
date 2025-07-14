import { LiquidityConfigProps } from "@/types/types";
import { JNFTCT_CONTRACT, NUSDT_CONTRACT, NWUSDT_CONTRACT, USDTT_CONTRACT, WFT_CONTRACT, WJNFTC_CONTRACT, WUSDT_CONTRACT } from "./addressesConfig";

export const liquidityConfig: LiquidityConfigProps[] = [

    {
        label: "JNFTC",
        value: WJNFTC_CONTRACT,
        isNative: true,
        chainId: 234
    },
    // {
    //     label: "USDT",
    //     value: WUSDT_CONTRACT,
    //     isNative: false,
    //     chainId: 11155111
    // },
    {
        label: "WFT",
        value: WFT_CONTRACT,
        isNative: false,
        chainId: 545

    },

    // {

    //     label: "JNFTCT",
    //     value: JNFTCT_CONTRACT,
    //     isNative: true,
    //     chainId: 234

    // },
    // {

    //     label: "USDTT",
    //     value: USDTT_CONTRACT,
    //     isNative: true,
    //     chainId: 234

    // },
    // {
    
    //     label: "NUSDT",
    //     value: NWUSDT_CONTRACT,
    //     isNative: false,
    //     chainId: 11155111
    
    // },
    



]

