"use client";
import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from "react";
import { ARC_TESTNET } from "@/lib/arc";

interface WalletState {
  address: string | null;
  chainId: number | null;
  isConnected: boolean;
  isConnecting: boolean;
  isOnArc: boolean;
  error: string | null;
}

interface WalletContextValue extends WalletState {
  connect: () => Promise<void>;
  disconnect: () => void;
  switchToArc: () => Promise<void>;
}

const WalletContext = createContext<WalletContextValue | null>(null);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WalletState>({
    address: null, chainId: null, isConnected: false,
    isConnecting: false, isOnArc: false, error: null,
  });

  const updateState = (patch: Partial<WalletState>) =>
    setState(prev => ({ ...prev, ...patch }));

  // Listen for account/chain changes
  useEffect(() => {
    if (typeof window === "undefined" || !window.ethereum) return;
    const eth = window.ethereum as any;

    const onAccounts = (accounts: string[]) => {
      if (accounts.length === 0) {
        updateState({ address: null, isConnected: false, isOnArc: false });
      } else {
        updateState({ address: accounts[0], isConnected: true });
      }
    };
    const onChain = (chainIdHex: string) => {
      const id = parseInt(chainIdHex, 16);
      updateState({ chainId: id, isOnArc: id === ARC_TESTNET.id });
    };

    eth.on("accountsChanged", onAccounts);
    eth.on("chainChanged", onChain);
    return () => {
      eth.removeListener("accountsChanged", onAccounts);
      eth.removeListener("chainChanged", onChain);
    };
  }, []);

  const switchToArc = useCallback(async () => {
    const eth = (window as any).ethereum;
    if (!eth) return;
    const chainHex = `0x${ARC_TESTNET.id.toString(16)}`;
    try {
      await eth.request({ method: "wallet_switchEthereumChain", params: [{ chainId: chainHex }] });
    } catch (err: any) {
      // Chain not added yet — add it
      if (err.code === 4902) {
        await eth.request({
          method: "wallet_addEthereumChain",
          params: [{
            chainId: chainHex,
            chainName: ARC_TESTNET.name,
            rpcUrls: [ARC_TESTNET.rpcUrl],
            nativeCurrency: ARC_TESTNET.nativeCurrency,
            blockExplorerUrls: [ARC_TESTNET.explorer],
          }],
        });
      }
    }
    const newChainHex = await eth.request({ method: "eth_chainId" });
    const newId = parseInt(newChainHex, 16);
    updateState({ chainId: newId, isOnArc: newId === ARC_TESTNET.id });
  }, []);

  const connect = useCallback(async () => {
    const eth = (window as any).ethereum;
    if (!eth) {
      updateState({ error: "MetaMask not installed. Please install it first." });
      return;
    }
    updateState({ isConnecting: true, error: null });
    try {
      const accounts: string[] = await eth.request({ method: "eth_requestAccounts" });
      const chainHex: string = await eth.request({ method: "eth_chainId" });
      const chainId = parseInt(chainHex, 16);
      updateState({
        address: accounts[0],
        chainId,
        isConnected: true,
        isConnecting: false,
        isOnArc: chainId === ARC_TESTNET.id,
      });
      // Auto switch to Arc
      if (chainId !== ARC_TESTNET.id) await switchToArc();
    } catch (err: any) {
      updateState({ isConnecting: false, error: err.message || "Connection failed" });
    }
  }, [switchToArc]);

  const disconnect = useCallback(() => {
    updateState({ address: null, chainId: null, isConnected: false, isOnArc: false, error: null });
  }, []);

  return (
    <WalletContext.Provider value={{ ...state, connect, disconnect, switchToArc }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error("useWallet must be inside <WalletProvider>");
  return ctx;
}

// Extend window type
declare global {
  interface Window { ethereum?: unknown; }
}
