import { CrossChainConfigProps } from "@/types/types";
import { FLOW_BRIDGE_VAULT, FT_CONTRACT, NUSDT_CONTRACT, SEPOLIA_BRIDGE_VAULT, USDT_CONTRACT } from "./addressesConfig";

export const crossChainConfig: CrossChainConfigProps[] = [

    {

        label: "Sepolia",
        value: "https://ethereum-sepolia-rpc.publicnode.com",
        contractAddress: SEPOLIA_BRIDGE_VAULT,
        chainId: "11155111",
        tokens: [
            // {

            // label: "USDT",
            // value: USDT_CONTRACT,
            // decimals: 6,

            // },
            {

            label: "NUSDT",
            value: NUSDT_CONTRACT,
            decimals: 18,

            },
    
    ]

    },

    {

        label: "Flow",
        value: "https://testnet.evm.nodes.onflow.org",
        contractAddress: FLOW_BRIDGE_VAULT,
        chainId: "545",
        tokens: [
        {

            label: "FT",
            value: FT_CONTRACT,
            decimals: 18

        }
    ]

    }

]