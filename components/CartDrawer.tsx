"use client";
import { useState } from "react";
import { useCart } from "@/components/CartContext";
import CheckoutModal from "@/components/CheckoutModal";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty, total } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);

  if (!isOpen) return null;

  return (
    <>
      <div onClick={closeCart} style={{ position: "fixed", inset: 0, background: "rgba(0,0,20,0.7)", backdropFilter: "blur(4px)", zIndex: 200, animation: "fadeIn 0.2s" }} />

      <aside style={{
        position: "fixed", right: 0, top: 0, bottom: 0, width: "min(420px, 100vw)",
        background: "var(--arc-card)", borderLeft: "2px solid var(--arc-blue)",
        boxShadow: "-8px 0 40px rgba(48,96,255,0.2)",
        zIndex: 201, display: "flex", flexDirection: "column",
        animation: "slideIn 0.25s ease",
      }}>
        {/* Header */}
        <div style={{ padding: "18px 22px", borderBottom: "1px solid var(--arc-border-hi)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={{ fontFamily: "var(--font-pixel)", fontSize: 11, color: "var(--arc-blue-hi)", letterSpacing: "0.05em" }}>
            POKEBALL BAG
            <span style={{ color: "var(--arc-muted)", marginLeft: 8, fontFamily: "var(--font-vt)", fontSize: 16, fontWeight: 400 }}>({items.length})</span>
          </h2>
          <button onClick={closeCart} style={{ background: "none", color: "var(--arc-muted)", fontSize: 20 }}>✕</button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "14px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
          {items.length === 0 && (
            <div style={{ textAlign: "center", color: "var(--arc-muted)", marginTop: 80 }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🎒</div>
              <p style={{ fontFamily: "var(--font-pixel)", fontSize: 9, lineHeight: 2 }}>BAG IS EMPTY</p>
              <p style={{ fontFamily: "var(--font-vt)", fontSize: 16, marginTop: 8 }}>Go catch some Pokemon!</p>
            </div>
          )}
          {items.map((item) => (
            <div key={item.id} style={{ background: "var(--arc-surface)", borderRadius: "var(--radius-sm)", border: "1px solid var(--arc-border-hi)", padding: 12, display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ width: 44, height: 44, background: "var(--arc-card2)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>
                {item.image}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontFamily: "var(--font-pixel)", fontSize: 7, color: "var(--arc-blue-hi)", marginBottom: 4, lineHeight: 1.6 }}>{item.name}</p>
                <p style={{ fontFamily: "var(--font-vt)", color: "var(--arc-muted)", fontSize: 15 }}>
                  ${item.price} × {item.qty} = <strong style={{ color: "var(--arc-cyan)" }}>${(item.price * item.qty).toFixed(2)}</strong>
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                <button onClick={() => removeItem(item.id)} style={{ background: "none", color: "var(--arc-muted)", fontSize: 13, fontFamily: "var(--font-vt)" }}>✕</button>
                <div style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--arc-card)", border: "1px solid var(--arc-border)", borderRadius: 4, padding: "2px 8px" }}>
                  <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ background: "none", color: "var(--arc-muted)", fontSize: 18, fontFamily: "var(--font-vt)", width: 18 }}>−</button>
                  <span style={{ fontFamily: "var(--font-pixel)", fontSize: 8, minWidth: 14, textAlign: "center" }}>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ background: "none", color: "var(--arc-blue-hi)", fontSize: 18, fontFamily: "var(--font-vt)", width: 18 }}>+</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: "18px 22px", borderTop: "1px solid var(--arc-border-hi)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <span style={{ fontFamily: "var(--font-pixel)", fontSize: 9, color: "var(--arc-muted)", letterSpacing: "0.05em" }}>TOTAL</span>
              <span style={{ fontFamily: "var(--font-pixel)", fontSize: 16, color: "var(--arc-cyan)", letterSpacing: "0.02em" }}>
                ${total} <span style={{ fontSize: 9, color: "var(--arc-muted)" }}>USDC</span>
              </span>
            </div>
            <button
              onClick={() => setShowCheckout(true)}
              style={{
                width: "100%", padding: "14px",
                background: "var(--arc-blue)", color: "#fff",
                fontFamily: "var(--font-pixel)", fontWeight: 800, fontSize: 10,
                letterSpacing: "0.05em",
                borderRadius: "var(--radius-sm)", border: "none",
                boxShadow: "0 0 20px rgba(48,96,255,0.5)",
                transition: "opacity 0.2s",
              }}
            >
              PAY WITH USDC →
            </button>
            <p style={{ textAlign: "center", fontFamily: "var(--font-vt)", fontSize: 14, color: "var(--arc-muted)", marginTop: 10 }}>
              Gas in USDC · Any chain · &lt;1s finality
            </p>
          </div>
        )}
      </aside>

      {showCheckout && <CheckoutModal onClose={() => setShowCheckout(false)} />}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
      `}</style>
    </>
  );
}
