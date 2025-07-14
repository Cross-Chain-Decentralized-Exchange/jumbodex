import { Chain } from "@rainbow-me/rainbowkit";

const JumboChain = {
  id: 1009,
  name: "JumboChain",
  iconUrl: "https://jumbochain.org/favicon.ico",
  iconBackground: "#000",
  nativeCurrency: {
    name: "JNFTC",
    symbol: "JNFTC",
    decimals: 18,
  },
  rpcUrls: {
    default: { http: [`${process.env.NEXT_PUBLIC_MAINNET_PROVIDET}`] },
  },
  blockExplorers: {
    default: { name: "Jumboscan", url: "https://jumboscan.jumbochain.org/" },
  },
} as const satisfies Chain;
const ProtoJumbo: Chain = {
  id: 234,
  name: "ProtoJumbo",
  iconUrl: "https://jumbochain.org/favicon.ico",
  iconBackground: "#000",
  nativeCurrency: {
    name: "JNFTC",
    symbol: "JNFTC",
    decimals: 18,
  },
  rpcUrls: {
    default: { http: [`${process.env.NEXT_PUBLIC_PROVIDER}`] },
  },
  blockExplorers: {
    default: { name: "protojumbo", url: "https://protojumbo.jumbochain.org/" },
  },
} as const satisfies Chain;

export { JumboChain, ProtoJumbo };
