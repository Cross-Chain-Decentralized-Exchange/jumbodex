import { CrossChainConfigProps } from "@/types/types";

export const crossChainConfig: CrossChainConfigProps[] = [

    {

        label: "Sepolia",
        value: "https://ethereum-sepolia-rpc.publicnode.com",
        contractAddress: "0x9994c86a3a97aC73DF6eD9f04EF4849193394723",
        chainId: "11155111",
        tokens: [{

            label: "USDT",
            value: "0x7169D38820dfd117C3FA1f22a697dBA58d90BA06",
            decimals: 6,

        }]

    },

    {

        label: "Flow",
        value: "https://testnet.evm.nodes.onflow.org",
        contractAddress: "0xEaF7Cd43E2c47540be7CC26a6aD0bcaB820337AA",
        chainId: "545",
        tokens: [
        {

            label: "FT",
            value: "0x13B8E5d41f82510DC402f29D945308De964740eA",
            decimals: 18

        }
    ]

    }

]