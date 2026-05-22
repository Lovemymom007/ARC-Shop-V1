import type { CartItem } from "@/types";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  rarity: "Common" | "Uncommon" | "Rare" | "Epic" | "Legendary";
  pokedex: number;
}

const RARITIES = {
  Common:    { color: "#aaaaaa", bg: "rgba(150,150,150,0.1)", border: "rgba(150,150,150,0.3)" },
  Uncommon:  { color: "#4CAF50", bg: "rgba(76,175,80,0.1)",  border: "rgba(76,175,80,0.35)" },
  Rare:      { color: "#3060ff", bg: "rgba(48,96,255,0.12)", border: "rgba(48,96,255,0.45)" },
  Epic:      { color: "#a020f0", bg: "rgba(160,32,240,0.12)",border: "rgba(160,32,240,0.45)" },
  Legendary: { color: "#ffd700", bg: "rgba(255,215,0,0.1)",  border: "rgba(255,215,0,0.5)"  },
};
export { RARITIES };

export const PRODUCTS: Product[] = [
  { id: "charizard", name: "Charizard #006", description: "Fire/Flying type. Fierce flame breath NFT. Original Gen 1 holographic.", price: 49, image: "🦎", category: "Legendary", stock: 3, rarity: "Legendary", pokedex: 6 },
  { id: "pikachu",   name: "Pikachu #025",   description: "Electric type. Iconic thunder mouse. Ash's partner. Fan favourite forever.", price: 35, image: "⚡", category: "Rare", stock: 12, rarity: "Rare", pokedex: 25 },
  { id: "mewtwo",    name: "Mewtwo #150",    description: "Psychic type. Genetically engineered. Most powerful Pokémon of Gen 1.", price: 48, image: "🧬", category: "Legendary", stock: 2, rarity: "Legendary", pokedex: 150 },
  { id: "gengar",    name: "Gengar #094",    description: "Ghost/Poison type. Lurks in darkness. Haunts your wallet and your dreams.", price: 28, image: "👻", category: "Rare", stock: 8, rarity: "Rare", pokedex: 94 },
  { id: "eevee",     name: "Eevee #133",     description: "Normal type. Unstable DNA. Evolves into 8 different forms. Versatile NFT.", price: 22, image: "🦊", category: "Uncommon", stock: 20, rarity: "Uncommon", pokedex: 133 },
  { id: "snorlax",   name: "Snorlax #143",   description: "Normal type. 1000 lb sleeping giant. Blocks roads. Also your portfolio gains.", price: 18, image: "😴", category: "Common", stock: 30, rarity: "Common", pokedex: 143 },
  { id: "dragonite", name: "Dragonite #149", description: "Dragon/Flying type. Friendly dragon. Delivers mail faster than any chain.", price: 42, image: "🐉", category: "Epic", stock: 5, rarity: "Epic", pokedex: 149 },
  { id: "lapras",    name: "Lapras #131",    description: "Water/Ice type. Gentle sea ferry. Perfect for crossing any chain bridge.", price: 25, image: "🌊", category: "Uncommon", stock: 15, rarity: "Uncommon", pokedex: 131 },
  { id: "alakazam",  name: "Alakazam #065",  description: "Psychic type. IQ of 5000. Spoon bending. Still can't figure out gas fees.", price: 30, image: "🥄", category: "Rare", stock: 10, rarity: "Rare", pokedex: 65 },
  { id: "mew",       name: "Mew #151",       description: "Psychic type. Rarest of all. Contains DNA of every Pokémon. Ultra legendary.", price: 50, image: "🌸", category: "Legendary", stock: 1, rarity: "Legendary", pokedex: 151 },
  { id: "bulbasaur", name: "Bulbasaur #001", description: "Grass/Poison type. OG starter. Underrated Gen 1 pick. Rare first-edition mint.", price: 20, image: "🌿", category: "Uncommon", stock: 18, rarity: "Uncommon", pokedex: 1 },
  { id: "squirtle",  name: "Squirtle #007",  description: "Water type. Cool shades squad leader. Best starter, no debate. Verified mint.", price: 21, image: "🐢", category: "Uncommon", stock: 16, rarity: "Uncommon", pokedex: 7 },
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function cartToUsdcTotal(items: CartItem[]): string {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  return total.toFixed(2);
}
