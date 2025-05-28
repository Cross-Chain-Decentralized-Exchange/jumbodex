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
  injectedWallet
} from "@rainbow-me/rainbowkit/wallets";

let projectId: string = `${process.env.NEXT_PUBLIC_WALLET_PROJECT_ID}`;

const connectors = connectorsForWallets(
  [
    {
      groupName: "Recommended",
      wallets: [metaMaskWallet, rainbowWallet, coinbaseWallet, trustWallet, okxWallet],

    },
  ],

  {
    appName: "Jumbodex",
    projectId,
  }
);




const wagmiConfig = createConfig({
  connectors,
  chains: [JumboChain, ProtoJumbo],
  transports: {
    [ProtoJumbo.id]: http(),
    [JumboChain.id]: http(),
  },
});

export default wagmiConfig;
