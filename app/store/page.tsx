import { PRODUCTS } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";
import NavBar from "@/components/NavBar";

export default function StorePage() {
  return (
    <>
      <NavBar />
      <main style={{ maxWidth: 1160, margin: "0 auto", padding: "40px 24px 100px" }}>

        {/* Hero */}
        <section style={{ marginBottom: 60, textAlign: "center", padding: "40px 0 20px" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>⚡ 🎮 ⚡</div>
          <h1 style={{ fontFamily: "var(--font-pixel)", fontSize: "clamp(14px, 3vw, 26px)", lineHeight: 1.6, letterSpacing: "0.04em", marginBottom: 20, color: "var(--arc-blue-hi)" }}>
            POKEMON NFT<br />
            <span style={{ color: "var(--arc-cyan)" }}>MARKETPLACE</span>
          </h1>
          <p style={{ fontFamily: "var(--font-vt)", fontSize: 20, color: "var(--arc-muted)", maxWidth: 520, margin: "0 auto 24px" }}>
            Collect rare Pokemon NFTs. Pay with USDC from any chain.<br />
            Gas fees in USDC. Finality under 1 second.
          </p>

          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 12 }}>
            {[
              { label: "12 NFTs", icon: "🎴" },
              { label: "5 Rarities", icon: "✨" },
              { label: "USDC Payments", icon: "💰" },
              { label: "<1s Finality", icon: "⚡" },
            ].map(b => (
              <div key={b.label} style={{
                display: "flex", alignItems: "center", gap: 6, padding: "6px 14px",
                background: "var(--arc-card)", border: "1px solid var(--arc-border-hi)",
                borderRadius: "var(--radius-sm)", fontFamily: "var(--font-vt)", fontSize: 16, color: "var(--arc-muted)",
              }}>
                {b.icon} {b.label}
              </div>
            ))}
          </div>
        </section>

        {/* Rarity legend */}
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 10, marginBottom: 36 }}>
          {[
            { label: "COMMON",    color: "#aaaaaa" },
            { label: "UNCOMMON",  color: "#4CAF50" },
            { label: "RARE",      color: "#3060ff" },
            { label: "EPIC",      color: "#a020f0" },
            { label: "LEGENDARY", color: "#ffd700" },
          ].map(r => (
            <div key={r.label} style={{
              display: "flex", alignItems: "center", gap: 6,
              fontFamily: "var(--font-pixel)", fontSize: 7, color: r.color,
              padding: "4px 10px", border: `1px solid ${r.color}30`, borderRadius: 4,
              background: `${r.color}10`,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: r.color, display: "inline-block", boxShadow: `0 0 6px ${r.color}` }} />
              {r.label}
            </div>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
          {PRODUCTS.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </main>

      <CartDrawer />
    </>
  );
}
