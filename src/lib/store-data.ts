import sareesImage from "@/assets/category-sarees.png";
import coordsImage from "@/assets/category-coords.png";
import festiveImage from "@/assets/category-festive.png";
import readyToWearImage from "@/assets/category-ready-to-wear.png";
import blousesImage from "@/assets/category-blouses.png";
import homeImage from "@/assets/category-home.png";
import berrySareeImage from "@/assets/vastra-product-1.jpg";
import tealSareeImage from "@/assets/vastra-product-2.jpg";
import mustardSetImage from "@/assets/vastra-product-3.jpg";
import floralSareeImage from "@/assets/vastra-product-4.jpg";
import rubyBlouseImage from "@/assets/blouse-ruby-zardozi.jpg";
import emeraldBlouseImage from "@/assets/blouse-emerald-tieback.jpg";
import ivoryBlouseImage from "@/assets/blouse-ivory-blockprint.jpg";
import cobaltBlouseImage from "@/assets/blouse-cobalt-silk.jpg";
import kumudSareeImage from "@/assets/saree-kumud-lotus.jpg";
import amraSareeImage from "@/assets/saree-amra-green.jpg";
import jamunSareeImage from "@/assets/saree-jamun-purple.jpg";
import nilaSareeImage from "@/assets/saree-nila-blue.jpg";
import kesarSareeImage from "@/assets/saree-kesar-orange.jpg";
import gulabiBlouseImage from "@/assets/blouse-gulabi-square-neck.jpg";
import kalaBlouseImage from "@/assets/blouse-kala-back-tie.jpg";
import surkhBlouseImage from "@/assets/blouse-surkh-puff-sleeve.jpg";
import sunehriBlouseImage from "@/assets/blouse-sunehri-halter.jpg";
import neelWrapBlouseImage from "@/assets/blouse-neel-wrap.jpg";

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
  { slug: "meher-banarasi-saree", name: "Meher Banarasi Saree", category: "Sarees", fabric: "Silk", color: "Indigo", price: 5890, image: sareesImage, badge: "Bestseller" },
  { slug: "rekha-statement-blouse", name: "Rekha Statement Blouse", category: "Blouses", fabric: "Silk", color: "Indigo", price: 3290, image: blousesImage, badge: "New" },
  { slug: "genda-coord-set", name: "Genda Co-ord Set", category: "Co-ords", fabric: "Linen", color: "Natural", price: 2790, image: coordsImage },
  { slug: "gulmohar-home-edit", name: "Gulmohar Home Edit", category: "Home", fabric: "Handwoven cotton", color: "Earth", price: 3890, image: homeImage, badge: "New" },
  { slug: "nazm-festive-lehenga", name: "Nazm Festive Lehenga", category: "Festive", fabric: "Silk", color: "Charcoal", price: 6490, image: festiveImage },
  { slug: "baadal-drape-dress", name: "Baadal Drape Dress", category: "Ready to wear", fabric: "Cotton", color: "Indigo", price: 2990, image: readyToWearImage },
  { slug: "noor-linen-set", name: "Noor Linen Set", category: "Co-ords", fabric: "Linen", color: "Natural", price: 3190, image: coordsImage, badge: "Limited" },
  { slug: "champa-handloom-saree", name: "Champa Handloom Saree", category: "Sarees", fabric: "Silk", color: "Indigo", price: 4190, image: sareesImage },
  { slug: "rooh-banarasi-saree", name: "Rooh Banarasi Saree", category: "Sarees", fabric: "Banarasi silk", color: "Berry", price: 6290, image: berrySareeImage, badge: "Bestseller" },
  { slug: "neel-handloom-saree", name: "Neel Handloom Saree", category: "Sarees", fabric: "Handloom cotton", color: "Teal", price: 3490, image: tealSareeImage },
  { slug: "haldi-day-set", name: "Haldi Day Set", category: "Co-ords", fabric: "Cotton", color: "Mustard", price: 3190, image: mustardSetImage, badge: "Limited" },
  { slug: "champa-garden-saree", name: "Champa Garden Saree", category: "Sarees", fabric: "Linen", color: "Ivory", price: 4190, image: floralSareeImage },
  { slug: "laal-zardozi-blouse", name: "Laal Zardozi Blouse", category: "Blouses", fabric: "Raw silk", color: "Ruby", price: 3490, image: rubyBlouseImage, badge: "New" },
  { slug: "hariyali-tieback-blouse", name: "Hariyali Tie-back Blouse", category: "Blouses", fabric: "Handwoven silk", color: "Emerald", price: 2990, image: emeraldBlouseImage },
  { slug: "kaali-phool-blouse", name: "Kaali Phool Blouse", category: "Blouses", fabric: "Cotton silk", color: "Ivory", price: 2490, image: ivoryBlouseImage, badge: "New" },
  { slug: "neel-asymmetric-blouse", name: "Neel Asymmetric Blouse", category: "Blouses", fabric: "Silk", color: "Cobalt", price: 3190, image: cobaltBlouseImage },
  { slug: "kumud-lotus-saree", name: "Kumud Lotus Saree", category: "Sarees", fabric: "Handwoven silk", color: "Blush", price: 4890, image: kumudSareeImage, badge: "New" },
  { slug: "amra-linen-saree", name: "Amra Linen Saree", category: "Sarees", fabric: "Linen", color: "Leaf green", price: 3890, image: amraSareeImage },
  { slug: "jamun-chanderi-saree", name: "Jamun Chanderi Saree", category: "Sarees", fabric: "Chanderi silk", color: "Jamun", price: 5290, image: jamunSareeImage, badge: "New" },
  { slug: "nila-blockprint-saree", name: "Nila Blockprint Saree", category: "Sarees", fabric: "Handloom cotton", color: "Cobalt", price: 3590, image: nilaSareeImage },
  { slug: "kesar-organza-saree", name: "Kesar Organza Saree", category: "Sarees", fabric: "Organza", color: "Saffron", price: 5490, image: kesarSareeImage, badge: "Limited" },
  { slug: "gulabi-square-neck-blouse", name: "Gulabi Square-neck Blouse", category: "Blouses", fabric: "Raw silk", color: "Rose", price: 2790, image: gulabiBlouseImage, badge: "New" },
  { slug: "kala-back-tie-blouse", name: "Kala Back-tie Blouse", category: "Blouses", fabric: "Silk", color: "Black", price: 2990, image: kalaBlouseImage },
  { slug: "surkh-puff-sleeve-blouse", name: "Surkh Puff-sleeve Blouse", category: "Blouses", fabric: "Cotton silk", color: "Crimson", price: 2890, image: surkhBlouseImage, badge: "New" },
  { slug: "sunehri-halter-blouse", name: "Sunehri Halter Blouse", category: "Blouses", fabric: "Brocade", color: "Antique gold", price: 3290, image: sunehriBlouseImage },
  { slug: "neel-wrap-blouse", name: "Neel Wrap Blouse", category: "Blouses", fabric: "Handloom silk", color: "Midnight blue", price: 3090, image: neelWrapBlouseImage },
];

export const money = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;