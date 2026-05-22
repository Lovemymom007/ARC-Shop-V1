"use client";
import Link from "next/link";
import { useCart } from "@/components/CartContext";
import { useWallet } from "@/components/WalletContext";

export default function NavBar() {
  const { items, openCart } = useCart();
  const { address, isConnected, isConnecting, isOnArc, connect, switchToArc } = useWallet();
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "rgba(4,5,15,0.92)",
      backdropFilter: "blur(12px)",
      borderBottom: "2px solid var(--arc-blue)",
      boxShadow: "0 0 20px rgba(48,96,255,0.2)",
      padding: "0 24px", height: 64,
      display: "flex", alignItems: "center", justifyContent: "space-between",
    }}>
      {/* Logo */}
      <Link href="/store" style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ fontSize: 22 }}>⚡</div>
        <div>
          <span style={{ fontFamily: "var(--font-pixel)", fontSize: 11, color: "var(--arc-blue-hi)", letterSpacing: "0.05em" }}>ARC</span>
          <span style={{ fontFamily: "var(--font-pixel)", fontSize: 11, color: "var(--arc-muted)" }}>.NFT</span>
        </div>
      </Link>

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {/* Arc network badge */}
        {isConnected && (
          <button
            onClick={isOnArc ? undefined : switchToArc}
            style={{
              display: "flex", alignItems: "center", gap: 6, padding: "6px 12px",
              background: isOnArc ? "rgba(48,96,255,0.15)" : "rgba(255,80,80,0.12)",
              border: `1px solid ${isOnArc ? "var(--arc-blue)" : "#ff5050"}`,
              borderRadius: "var(--radius-sm)",
              color: isOnArc ? "var(--arc-blue-hi)" : "#ff6060",
              fontFamily: "var(--font-vt)", fontSize: 15,
              cursor: isOnArc ? "default" : "pointer",
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: isOnArc ? "var(--arc-cyan)" : "#ff5050", display: "inline-block", boxShadow: isOnArc ? "0 0 6px var(--arc-cyan)" : "none" }} />
            {isOnArc ? "Arc Testnet" : "Switch to Arc"}
          </button>
        )}

        {/* Wallet button */}
        {!isConnected ? (
          <button
            onClick={connect}
            disabled={isConnecting}
            style={{
              padding: "8px 16px",
              background: "var(--arc-blue-dim)",
              border: "2px solid var(--arc-blue)",
              borderRadius: "var(--radius-sm)",
              color: "var(--arc-blue-hi)",
              fontFamily: "var(--font-pixel)", fontSize: 9,
              letterSpacing: "0.05em",
              boxShadow: "0 0 10px rgba(48,96,255,0.3)",
              transition: "all 0.2s",
            }}
          >
            {isConnecting ? "CONNECTING..." : "CONNECT WALLET"}
          </button>
        ) : (
          <div style={{
            padding: "6px 14px",
            background: "var(--arc-card2)",
            border: "1px solid var(--arc-border-hi)",
            borderRadius: "var(--radius-sm)",
            fontFamily: "var(--font-vt)", fontSize: 16,
            color: "var(--arc-cyan)",
          }}>
            {address?.slice(0, 6)}…{address?.slice(-4)}
          </div>
        )}

        {/* Cart */}
        <button
          onClick={openCart}
          style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "8px 14px",
            background: count > 0 ? "var(--arc-blue-dim)" : "var(--arc-card)",
            border: `2px solid ${count > 0 ? "var(--arc-blue)" : "var(--arc-border)"}`,
            borderRadius: "var(--radius-sm)",
            color: count > 0 ? "var(--arc-blue-hi)" : "var(--arc-text)",
            fontFamily: "var(--font-vt)", fontSize: 16,
            boxShadow: count > 0 ? "0 0 10px rgba(48,96,255,0.25)" : "none",
          }}
        >
          🎒
          {count > 0 && (
            <span style={{ background: "var(--arc-blue)", color: "#fff", borderRadius: 999, fontSize: 12, fontWeight: 700, padding: "1px 7px", fontFamily: "var(--font-pixel)" }}>
              {count}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
