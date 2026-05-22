import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "ARC Pokemon NFT Store",
  description: "Collect Pokemon NFTs. Pay with USDC from any chain. Powered by ARC Network.",
  openGraph: {
    title: "ARC Pokemon NFT Store",
    description: "Catch rare Pokemon NFTs — USDC payments on ARC Network",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
