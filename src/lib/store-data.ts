import product1 from "@/assets/vastra-product-1.jpg";
import product2 from "@/assets/vastra-product-2.jpg";
import product3 from "@/assets/vastra-product-3.jpg";
import product4 from "@/assets/vastra-product-4.jpg";

export type Product = {
  slug: string;
  name: string;
  category: string;
  fabric: string;
  color: string;
  price: number;
  image: string;
  badge?: string;
};

export const products: Product[] = [
  { slug: "meher-banarasi-saree", name: "Meher Banarasi Saree", category: "Sarees", fabric: "Silk", color: "Berry", price: 5890, image: product1, badge: "Bestseller" },
  { slug: "neel-handloom-saree", name: "Neel Handloom Saree", category: "Sarees", fabric: "Cotton", color: "Teal", price: 3290, image: product2, badge: "New" },
  { slug: "genda-coord-set", name: "Genda Co-ord Set", category: "Co-ords", fabric: "Cotton", color: "Mustard", price: 2790, image: product3 },
  { slug: "gulmohar-linen-saree", name: "Gulmohar Linen Saree", category: "Sarees", fabric: "Linen", color: "Ivory", price: 3890, image: product4, badge: "New" },
  { slug: "nazm-festive-saree", name: "Nazm Festive Saree", category: "Festive", fabric: "Silk", color: "Berry", price: 6490, image: product1 },
  { slug: "baadal-everyday-saree", name: "Baadal Everyday Saree", category: "Ready to wear", fabric: "Cotton", color: "Teal", price: 2990, image: product2 },
  { slug: "haldi-day-set", name: "Haldi Day Set", category: "Co-ords", fabric: "Cotton", color: "Mustard", price: 3190, image: product3, badge: "Limited" },
  { slug: "champa-garden-saree", name: "Champa Garden Saree", category: "Sarees", fabric: "Linen", color: "Ivory", price: 4190, image: product4 },
];

export const money = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;