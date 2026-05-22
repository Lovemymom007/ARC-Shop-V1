"use client";
import { CartProvider } from "@/components/CartContext";
import { WalletProvider } from "@/components/WalletContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WalletProvider>
      <CartProvider>{children}</CartProvider>
    </WalletProvider>
  );
}
