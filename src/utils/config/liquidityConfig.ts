import { LiquidityConfigProps } from "@/types/types";

export const liquidityConfig: LiquidityConfigProps[] = [

    {
        label: "JNFTC",
        // value: "0x0000000000000000000000000000000000000000"
        value: "0xCe8B9e78b1A71b8898ED71C5B152b0D333588b59",
        isNative: true,
        chainId: 234
    },
    {
        label: "USDT",
        value: "0xc2bc3f37980a3e351531c9B96FCd1ADFe7a72643",
        isNative: false,
        chainId: 11155111
    },
    {
        label: "WFT",
        value: "0x1Beaf4547EefBe372b4deaE668Fa89Bcf9c1a7A8",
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
        value: "0xAb7CA8cEAAAcC8229E5Ec7470DDa2d52EA93F5eA",
        isNative: true,
        chainId: 234

    },
    {

        label: "USDTT",
        value: "0xd03071bBd5327DB8174c747b7548E6813566073d",
        isNative: true,
        chainId: 234

    }



]

