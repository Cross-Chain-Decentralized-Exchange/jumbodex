import { LiquidityConfigProps } from "@/types/types";

export const liquidityConfig: LiquidityConfigProps[] = [

    {
        label: "JNFTC",
        // value: "0x0000000000000000000000000000000000000000"
        value: "0xA29bB3AEaD71ad78223cdCF6FFC674921A097852",
        isNative: true,
        chainId: 234
    },
    {
        label: "USDT",
        value: "0xEAb76A27D480fBF60D4740F7D912110A3e692f28",
        isNative: false,
        chainId: 11155111
    },
    {
        label: "WFT",
        value: "0x4ACF2b28AE6437c61e5847375a7D44CCC4085CF1",
        isNative: false,
        chainId: 545

    },
    // {
    //     label: "BTC",
    //     value: "0x112fd42a7163d022D2a378a5947423ad076154D2",
    //     isNative: true,
    //     chainId: 234

    // },
    {

        label: "JNFTCT",
        value: "0x67Cc3ef2E2A06E7504aff8e35879fEF271f3d8D1",
        isNative: true,
        chainId: 234

    },
    {

        label: "USDTT",
        value: "0xf422F3b574a670BCdE1597913acF198405100fB6",
        isNative: true,
        chainId: 234

    }



]

