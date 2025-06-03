import { LiquidityConfigProps } from "@/types/types";

export const liquidityConfig: LiquidityConfigProps[] = [

    {
        label: "JNFTC",
        // value: "0x0000000000000000000000000000000000000000"
        value: "0xFFC8a880430c7d91f0733eBE697D554d07795895",
        isNative: true,
        chainId: 234
    },
    {
        label: "USDT",
        value: "0xF121f1eC2A12726FbF1b4f72aF398520d52Ab194",
        isNative: false,
        chainId: 11155111
    },
    {
        label: "WFT",
        value: "0xf4a69c51fA4842D4A5B98C2dD505D8AF2BcdbB2A",
        isNative: false,
        chainId: 545

    },
    {
        label: "BTC",
        value: "0x112fd42a7163d022D2a378a5947423ad076154D2",
        isNative: true,
        chainId: 234

    },
    {

        label: "JNFTCT",
        value: "0xb21147D0430685AebdFCee43b4a984373d72aE3F",
        isNative: true,
        chainId: 234

    },
    {

        label: "USDTT",
        value: "0x9d48b5BCB036A938118d6b404962440d32d72384",
        isNative: true,
        chainId: 234

    }


]

