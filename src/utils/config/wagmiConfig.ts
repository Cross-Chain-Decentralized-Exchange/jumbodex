import { connectorsForWallets } from "@rainbow-me/rainbowkit";
import { createConfig, http } from "wagmi";
import { JumboChain, ProtoJumbo } from "./chain";
import {
  rainbowWallet,
  trustWallet,
  coinbaseWallet,
  okxWallet
} from "@rainbow-me/rainbowkit/wallets";

const connectors = connectorsForWallets(
  [
    {
      groupName: "Recommended",
      wallets: [rainbowWallet, coinbaseWallet, trustWallet, okxWallet],
    },
  ],

  {
    appName: "Jumbodex",
    projectId: "MY_PROJECT_ID",
  }
);
const wagmiConfig = createConfig({
  connectors,
  chains: [JumboChain, ProtoJumbo],
  transports: {
    [JumboChain.id]: http(),
    [ProtoJumbo.id]: http(),
  },
});

export default wagmiConfig;
