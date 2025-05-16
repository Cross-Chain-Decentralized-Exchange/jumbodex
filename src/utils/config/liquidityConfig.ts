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
        value: "0xAe170e9BACF2EA5ea70485E62e837E4F8Bb6A551",
        isNative: false,
        chainId: 11155111
    },
    {
        label: "WFT",
        value: "0xdDa60Ba27885EF6F4D56DBfccd3DB71C727Bf2f9",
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

