import { LiquidityConfigProps } from "@/types/types";

export const liquidityConfig: LiquidityConfigProps[] = [

    {
        label: "JNFTC",
        // value: "0x0000000000000000000000000000000000000000"
        value: "0xD0cCdaa842474F63cb592b8C448B2eA939AaeBfa",
        isNative: true,
        chainId: 234
    },
    {
        label: "USDT",
        value: "0x76bF37D00eA2792C6AD8C6354bAA08B7c2dF7186",
        isNative: false,
        chainId: 11155111
    },
    {
        label: "WFT",
        value: "0x56F664a299Ec98c87A02426eD063A5dFCdBED44c",
        isNative: false,
        chainId: 545

    },
    {
        label: "BTC",
        value: "0xc2B5909F89943fcF44F07DA573ff7F32EAdB10C3",
        isNative: true,
        chainId: 234

    }


]

