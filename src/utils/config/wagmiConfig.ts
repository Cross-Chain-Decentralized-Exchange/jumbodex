import { connectorsForWallets } from "@rainbow-me/rainbowkit";
import { createConfig, http } from "wagmi";
import { JumboChain, ProtoJumbo } from "./chain";
import { injected } from "wagmi";
import {
  rainbowWallet,
  trustWallet,
  coinbaseWallet,
  okxWallet,
  metaMaskWallet,

} from "@rainbow-me/rainbowkit/wallets";
import { flowTestnet, sepolia } from "viem/chains";

// let projectId: string = `${process.env.NEXT_PUBLIC_WALLET_PROJECT_ID}`;

// console.log("The project id we are getting is", projectId);

const connectors = connectorsForWallets(
  [
    {
      groupName: "Recommended",
      wallets: [metaMaskWallet, rainbowWallet, coinbaseWallet, trustWallet, okxWallet],

    },
  ],

  {
    appName: "Jumbodex",
    projectId: `${process.env.NEXT_PUBLIC_WALLET_PROJECT_ID}`
  }
);




const wagmiConfig = createConfig({
  connectors,
  chains: [JumboChain, ProtoJumbo, sepolia, flowTestnet],
  transports: {
    [ProtoJumbo.id]: http(),
    [JumboChain.id]: http(),
    [sepolia.id]: http(),
    [flowTestnet.id]: http(),  
  
  },
});



export default wagmiConfig;
