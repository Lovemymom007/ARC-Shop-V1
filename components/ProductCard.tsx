"use client";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { RARITIES } from "@/lib/products";
import { useCart } from "@/components/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const rarity = RARITIES[product.rarity];

  function handleAdd() {
    addItem({ id: product.id, name: product.name, description: product.description, price: product.price, image: product.image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div style={{
      background: "var(--arc-card)",
      border: `2px solid ${rarity.border}`,
      borderRadius: "var(--radius)",
      overflow: "hidden",
      display: "flex", flexDirection: "column",
      transition: "all 0.2s",
      boxShadow: `0 0 12px ${rarity.bg}, inset 0 0 0 1px rgba(0,0,0,0.5)`,
      position: "relative",
    }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = rarity.color;
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 24px ${rarity.bg}, 0 0 1px ${rarity.color}`;
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = rarity.border;
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 12px ${rarity.bg}`;
      }}
    >
      {/* Rarity badge */}
      <div style={{
        position: "absolute", top: 10, right: 10, zIndex: 2,
        background: rarity.bg, border: `1px solid ${rarity.border}`,
        borderRadius: 4, padding: "2px 8px",
        fontFamily: "var(--font-pixel)", fontSize: 7,
        color: rarity.color, letterSpacing: "0.05em",
      }}>
        {product.rarity.toUpperCase()}
      </div>

      {/* NFT image area */}
      <div style={{
        height: 180, background: `linear-gradient(135deg, var(--arc-surface), ${rarity.bg})`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 72, borderBottom: `2px solid ${rarity.border}`,
        position: "relative", overflow: "hidden",
      }}>
        {/* Scanline effect */}
        <div className="scanline" style={{ position: "absolute", inset: 0, zIndex: 1 }} />
        <span style={{ position: "relative", zIndex: 2, filter: product.rarity === "Legendary" ? `drop-shadow(0 0 16px ${rarity.color})` : "none" }}>
          {product.image}
        </span>
        {/* Pokedex number */}
        <div style={{
          position: "absolute", bottom: 8, left: 10, zIndex: 2,
          fontFamily: "var(--font-pixel)", fontSize: 7, color: "rgba(140,170,255,0.4)",
        }}>
          #{String(product.pokedex).padStart(3, "0")}
        </div>
      </div>

      <div style={{ padding: "14px 16px", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <h2 style={{ fontFamily: "var(--font-pixel)", fontSize: 9, letterSpacing: "0.03em", lineHeight: 1.6, color: rarity.color }}>
          {product.name}
        </h2>
        <p style={{ fontSize: 15, color: "var(--arc-muted)", lineHeight: 1.4, flex: 1 }}>
          {product.description}
        </p>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
          <div>
            <span style={{ fontFamily: "var(--font-pixel)", fontSize: 13, color: "var(--arc-cyan)", letterSpacing: "0.02em" }}>
              {product.price}
            </span>
            <span style={{ fontSize: 14, color: "var(--arc-muted)", marginLeft: 5 }}>USDC</span>
          </div>

          <button
            onClick={handleAdd}
            disabled={product.stock === 0}
            style={{
              background: added ? rarity.color : rarity.bg,
              border: `2px solid ${rarity.color}`,
              borderRadius: "var(--radius-sm)",
              color: added ? "#000" : rarity.color,
              padding: "6px 14px",
              fontFamily: "var(--font-pixel)", fontSize: 8,
              letterSpacing: "0.03em",
              transition: "all 0.2s",
              cursor: product.stock === 0 ? "not-allowed" : "pointer",
              opacity: product.stock === 0 ? 0.4 : 1,
              boxShadow: added ? `0 0 12px ${rarity.color}` : "none",
            }}
          >
            {added ? "✓ GOT IT" : "CATCH!"}
          </button>
        </div>

        <div style={{ fontSize: 13, color: "var(--arc-muted)" }}>
          {product.stock > 0 ? `${product.stock} remaining` : "SOLD OUT"}
        </div>
      </div>
    </div>
  );
}
