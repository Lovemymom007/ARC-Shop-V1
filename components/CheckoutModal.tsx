"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartContext";
import { useWallet } from "@/components/WalletContext";
import type { SupportedChain, EstimateResponse } from "@/types";
import { SUPPORTED_CHAINS } from "@/lib/arc";

type Step = "config" | "estimating" | "confirm" | "paying" | "done" | "error";

export default function CheckoutModal({ onClose }: { onClose: () => void }) {
  const { items, total, clearCart } = useCart();
  const { address, isConnected, connect, isOnArc, switchToArc } = useWallet();
  const router = useRouter();

  const [step, setStep]         = useState<Step>("config");
  const [chain, setChain]       = useState<SupportedChain>("Arc_Testnet");
  const [buyerKey, setBuyerKey] = useState("");
  const [estimate, setEstimate] = useState<EstimateResponse | null>(null);
  const [orderId, setOrderId]   = useState("");
  const [txHash, setTxHash]     = useState("");
  const [explorerUrl, setExplorerUrl] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const isCrosschain = chain !== "Arc_Testnet";

  async function handleEstimate() {
    if (!address) { setErrorMsg("Please connect your wallet first."); return; }
    if (!buyerKey) { setErrorMsg("Enter your testnet private key."); return; }
    setErrorMsg(""); setStep("estimating");
    try {
      const orderRes = await fetch("/api/checkout", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, buyerAddress: address, chain }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) throw new Error(orderData.error);
      setOrderId(orderData.orderId);

      const estRes = await fetch("/api/checkout/estimate", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: total, chain }),
      });
      const estData = await estRes.json();
      if (!estRes.ok) throw new Error(estData.error);
      setEstimate(estData);
      setStep("confirm");
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Estimation failed");
      setStep("error");
    }
  }

  async function handlePay() {
    setStep("paying");
    try {
      const endpoint = isCrosschain ? "/api/checkout/pay-crosschain" : "/api/checkout/pay";
      const body = isCrosschain
        ? { orderId, buyerPrivateKey: buyerKey, sourceChain: chain }
        : { orderId, buyerPrivateKey: buyerKey, chain };
      const res = await fetch(endpoint, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Payment failed");
      setTxHash(data.txHash || data.payment?.txHash || "");
      setExplorerUrl(data.explorerUrl || data.payment?.explorerUrl || "");
      setStep("done"); clearCart();
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Payment error");
      setStep("error");
    }
  }

  const overlay: React.CSSProperties = {
    position: "fixed", inset: 0, background: "rgba(0,0,20,0.85)",
    backdropFilter: "blur(8px)", zIndex: 299,
  };
  const modal: React.CSSProperties = {
    position: "fixed", inset: 0, zIndex: 300,
    display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
  };
  const box: React.CSSProperties = {
    background: "var(--arc-card)",
    border: "2px solid var(--arc-blue)",
    boxShadow: "0 0 40px rgba(48,96,255,0.3), 0 0 80px rgba(48,96,255,0.1)",
    borderRadius: "var(--radius)",
    width: "100%", maxWidth: 480, padding: 28,
    position: "relative", animation: "popIn 0.2s ease",
    maxHeight: "90vh", overflowY: "auto",
  };
  const input: React.CSSProperties = {
    width: "100%", padding: "10px 14px",
    background: "var(--arc-surface)",
    border: "1px solid var(--arc-border-hi)",
    borderRadius: "var(--radius-sm)", color: "var(--arc-text)",
    fontFamily: "var(--font-vt)", fontSize: 17, outline: "none",
  };
  const btnPrimary: React.CSSProperties = {
    width: "100%", padding: "13px",
    background: "var(--arc-blue)", color: "#fff",
    fontFamily: "var(--font-pixel)", fontSize: 10,
    letterSpacing: "0.05em",
    borderRadius: "var(--radius-sm)", border: "none", cursor: "pointer",
    boxShadow: "0 0 16px rgba(48,96,255,0.5)",
    transition: "opacity 0.2s",
  };

  return (
    <>
      <div style={overlay} onClick={onClose} />
      <div style={modal}>
        <div style={box}>
          <button onClick={onClose} style={{ position: "absolute", top: 14, right: 14, background: "none", color: "var(--arc-muted)", fontSize: 18, fontFamily: "var(--font-vt)" }}>✕</button>

          {/* CONFIG */}
          {step === "config" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div>
                <h2 style={{ fontFamily: "var(--font-pixel)", fontSize: 13, color: "var(--arc-blue-hi)", marginBottom: 4 }}>CHECKOUT</h2>
                <p style={{ fontFamily: "var(--font-vt)", fontSize: 16, color: "var(--arc-muted)" }}>Pay with USDC from any chain</p>
              </div>

              {/* Order summary */}
              <div style={{ background: "var(--arc-surface)", borderRadius: "var(--radius-sm)", padding: 14, border: "1px solid var(--arc-border-hi)" }}>
                {items.map(i => (
                  <div key={i.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 16, marginBottom: 6, fontFamily: "var(--font-vt)" }}>
                    <span style={{ color: "var(--arc-muted)" }}>{i.name} × {i.qty}</span>
                    <span>${(i.price * i.qty).toFixed(2)}</span>
                  </div>
                ))}
                <div style={{ borderTop: "1px solid var(--arc-border)", marginTop: 8, paddingTop: 8, display: "flex", justifyContent: "space-between", fontFamily: "var(--font-pixel)", fontSize: 10 }}>
                  <span>TOTAL</span>
                  <span style={{ color: "var(--arc-cyan)" }}>${total} USDC</span>
                </div>
              </div>

              {/* Wallet status */}
              {!isConnected ? (
                <button onClick={connect} style={{ ...btnPrimary, background: "transparent", border: "2px solid var(--arc-blue)", color: "var(--arc-blue-hi)", boxShadow: "none" }}>
                  CONNECT WALLET FIRST
                </button>
              ) : (
                <div style={{ background: "rgba(0,207,255,0.08)", border: "1px solid rgba(0,207,255,0.3)", borderRadius: "var(--radius-sm)", padding: "8px 14px", fontFamily: "var(--font-vt)", fontSize: 16, color: "var(--arc-cyan)" }}>
                  ✓ Connected: {address?.slice(0, 10)}…{address?.slice(-6)}
                </div>
              )}

              {/* Chain selector */}
              <div>
                <label style={{ fontFamily: "var(--font-pixel)", fontSize: 8, color: "var(--arc-muted)", marginBottom: 8, display: "block", letterSpacing: "0.06em" }}>PAY FROM CHAIN</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {SUPPORTED_CHAINS.map(c => (
                    <button key={c.id} onClick={() => setChain(c.id as SupportedChain)} style={{
                      padding: "9px 12px", borderRadius: "var(--radius-sm)", fontSize: 15,
                      fontFamily: "var(--font-vt)",
                      background: chain === c.id ? "var(--arc-blue-dim)" : "var(--arc-surface)",
                      border: `2px solid ${chain === c.id ? "var(--arc-blue)" : "var(--arc-border)"}`,
                      color: chain === c.id ? "var(--arc-blue-hi)" : "var(--arc-text)",
                      textAlign: "left", cursor: "pointer",
                      boxShadow: chain === c.id ? "0 0 8px rgba(48,96,255,0.3)" : "none",
                    }}>
                      {c.emoji} {c.label}
                    </button>
                  ))}
                </div>
                {isCrosschain && (
                  <p style={{ fontFamily: "var(--font-vt)", fontSize: 14, color: "var(--arc-muted)", marginTop: 8 }}>
                    ↳ Auto bridge via CCTP → Arc Testnet
                  </p>
                )}
                {!isOnArc && isConnected && (
                  <button onClick={switchToArc} style={{ marginTop: 8, width: "100%", padding: "8px", background: "rgba(255,180,0,0.1)", border: "1px solid rgba(255,180,0,0.4)", borderRadius: "var(--radius-sm)", color: "#ffb400", fontFamily: "var(--font-vt)", fontSize: 15, cursor: "pointer" }}>
                    ⚠ Switch MetaMask to Arc Testnet
                  </button>
                )}
              </div>

              {/* Private key (testnet) */}
              <div>
                <label style={{ fontFamily: "var(--font-pixel)", fontSize: 8, color: "var(--arc-muted)", marginBottom: 6, display: "block", letterSpacing: "0.06em" }}>PRIVATE KEY (TESTNET ONLY)</label>
                <input style={input} type="password" placeholder="0x..." value={buyerKey} onChange={e => setBuyerKey(e.target.value)} />
                <p style={{ fontFamily: "var(--font-vt)", fontSize: 13, color: "var(--arc-muted)", marginTop: 6 }}>
                  ⚠ Testnet demo only. Never use mainnet keys.
                </p>
              </div>

              {errorMsg && <p style={{ color: "#ff5252", fontFamily: "var(--font-vt)", fontSize: 15 }}>⚠ {errorMsg}</p>}

              <button style={btnPrimary} onClick={handleEstimate} disabled={!isConnected}>
                CALCULATE FEES →
              </button>
            </div>
          )}

          {/* ESTIMATING */}
          {step === "estimating" && (
            <div style={{ textAlign: "center", padding: "50px 0" }}>
              <div style={{ fontSize: 40, marginBottom: 16, animation: "spin 1s linear infinite", display: "inline-block" }}>⚡</div>
              <p style={{ fontFamily: "var(--font-pixel)", fontSize: 9, color: "var(--arc-muted)", letterSpacing: "0.05em" }}>CALCULATING FEES...</p>
            </div>
          )}

          {/* CONFIRM */}
          {step === "confirm" && estimate && (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <h2 style={{ fontFamily: "var(--font-pixel)", fontSize: 12, color: "var(--arc-blue-hi)" }}>CONFIRM PAYMENT</h2>
              <div style={{ background: "var(--arc-surface)", borderRadius: "var(--radius-sm)", padding: 16, border: "1px solid var(--arc-border-hi)", display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  ["AMOUNT",   `${total} USDC`],
                  ["NETWORK FEE", `${estimate.fee} USDC`],
                  ["TOTAL",    `${estimate.totalWithFee} USDC`],
                  ["CHAIN",    isCrosschain ? `${chain} → Arc` : "Arc Testnet"],
                  ["FINALITY", "< 1 SECOND"],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", fontFamily: k === "TOTAL" ? "var(--font-pixel)" : "var(--font-vt)", fontSize: k === "TOTAL" ? 10 : 16 }}>
                    <span style={{ color: "var(--arc-muted)" }}>{k}</span>
                    <span style={{ color: k === "TOTAL" ? "var(--arc-cyan)" : "var(--arc-text)" }}>{v}</span>
                  </div>
                ))}
              </div>
              <button style={btnPrimary} onClick={handlePay}>
                {isCrosschain ? "BRIDGE & PAY →" : "CONFIRM PAYMENT →"}
              </button>
              <button onClick={() => setStep("config")} style={{ background: "none", color: "var(--arc-muted)", fontFamily: "var(--font-vt)", fontSize: 16, textDecoration: "underline" }}>
                ← Back
              </button>
            </div>
          )}

          {/* PAYING */}
          {step === "paying" && (
            <div style={{ textAlign: "center", padding: "50px 0" }}>
              <div style={{ fontSize: 40, marginBottom: 16, animation: "spin 1s linear infinite", display: "inline-block" }}>⚡</div>
              <p style={{ fontFamily: "var(--font-pixel)", fontSize: 9, color: "var(--arc-blue-hi)", letterSpacing: "0.05em", marginBottom: 10 }}>
                {isCrosschain ? "BRIDGING & PAYING..." : "PROCESSING..."}
              </p>
              <p style={{ fontFamily: "var(--font-vt)", fontSize: 16, color: "var(--arc-muted)" }}>Arc finality under 1 second</p>
            </div>
          )}

          {/* DONE */}
          {step === "done" && (
            <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: 18, alignItems: "center" }}>
              <div style={{ fontSize: 56 }}>🎉</div>
              <div>
                <h2 style={{ fontFamily: "var(--font-pixel)", fontSize: 12, color: "var(--arc-cyan)", marginBottom: 8 }}>PAYMENT CONFIRMED!</h2>
                <p style={{ fontFamily: "var(--font-vt)", fontSize: 16, color: "var(--arc-muted)" }}>Your NFT is yours. Gotta catch 'em all!</p>
              </div>
              {txHash && (
                <div style={{ background: "var(--arc-surface)", borderRadius: "var(--radius-sm)", padding: 14, border: "1px solid var(--arc-border-hi)", width: "100%" }}>
                  <p style={{ fontFamily: "var(--font-pixel)", fontSize: 7, color: "var(--arc-muted)", marginBottom: 6 }}>TX HASH</p>
                  <p style={{ fontFamily: "var(--font-vt)", fontSize: 14, wordBreak: "break-all", color: "var(--arc-cyan)" }}>{txHash}</p>
                </div>
              )}
              <div style={{ display: "flex", gap: 10, width: "100%" }}>
                {explorerUrl && (
                  <a href={explorerUrl} target="_blank" rel="noreferrer" style={{ flex: 1, padding: "12px", background: "var(--arc-blue-dim)", border: "2px solid var(--arc-blue)", borderRadius: "var(--radius-sm)", color: "var(--arc-blue-hi)", fontFamily: "var(--font-pixel)", fontSize: 8, textAlign: "center", letterSpacing: "0.04em" }}>
                    ARCSCAN ↗
                  </a>
                )}
                <button onClick={() => { onClose(); router.push(`/order/${orderId}`); }} style={{ ...btnPrimary, flex: 1 }}>
                  VIEW ORDER
                </button>
              </div>
            </div>
          )}

          {/* ERROR */}
          {step === "error" && (
            <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
              <div style={{ fontSize: 48 }}>💀</div>
              <h2 style={{ fontFamily: "var(--font-pixel)", fontSize: 11, color: "#ff5252" }}>PAYMENT FAILED</h2>
              <p style={{ fontFamily: "var(--font-vt)", fontSize: 16, color: "var(--arc-muted)" }}>{errorMsg}</p>
              <button style={btnPrimary} onClick={() => setStep("config")}>TRY AGAIN</button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes popIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </>
  );
}
