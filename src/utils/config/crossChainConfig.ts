import { CrossChainConfigProps } from "@/types/types";

export const crossChainConfig: CrossChainConfigProps[] = [

    {

        label: "Sepolia",
        value: "https://ethereum-sepolia-rpc.publicnode.com",
        contractAddress: "0x97B1D072e7e170A469c2B86F3B1DdD801326C21c",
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
        contractAddress: "0x8EE326B1d9db8d9079C7E6B225245aDFa65d2cE1",
        chainId: "545",
        tokens: [
        {

            label: "FT",
            value: "0x051573E9D1F79A1E692961b1A70DF9c97958654e",
            decimals: 18

        }
    ]

    }

]