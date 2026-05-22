import { AppKit } from "@circle-fin/app-kit";
import { createViemAdapterFromPrivateKey } from "@circle-fin/adapter-viem-v2";

let _kit: AppKit | null = null;
export function getKit(): AppKit {
  if (!_kit) _kit = new AppKit();
  return _kit;
}

export function getMerchantAdapter() {
  const privateKey = process.env.MERCHANT_PRIVATE_KEY;
  if (!privateKey) throw new Error("MERCHANT_PRIVATE_KEY not set");
  return createViemAdapterFromPrivateKey({ privateKey: privateKey as `0x${string}` });
}

export function getBuyerAdapter(privateKey: string) {
  return createViemAdapterFromPrivateKey({ privateKey: privateKey as `0x${string}` });
}

// Updated RPC URL
export const ARC_TESTNET = {
  id: 5042002,
  name: "Arc Testnet",
  rpcUrl: "https://rpc.testnet.arc.network",
  explorer: "https://testnet.arcscan.app",
  nativeCurrency: { name: "USDC", symbol: "USDC", decimals: 6 },
};

export const SUPPORTED_CHAINS = [
  { id: "Arc_Testnet",          label: "Arc Testnet",      emoji: "🔵", chainId: 5042002 },
  { id: "Ethereum_Sepolia",     label: "Ethereum Sepolia", emoji: "⚫", chainId: 11155111 },
  { id: "Base_Sepolia",         label: "Base Sepolia",     emoji: "🔷", chainId: 84532 },
  { id: "Arbitrum_Sepolia",     label: "Arbitrum Sepolia", emoji: "🟠", chainId: 421614 },
  { id: "Polygon_Amoy_Testnet", label: "Polygon Amoy",    emoji: "🟣", chainId: 80002 },
] as const;
