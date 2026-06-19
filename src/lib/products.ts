import wig1 from "@/assets/wig1.jpg.asset.json";
import wig2 from "@/assets/wig2.jpg.asset.json";
import wig3 from "@/assets/wig3.jpg.asset.json";
import wig4 from "@/assets/wig4.jpg.asset.json";
import wig5 from "@/assets/wig5.jpg.asset.json";
import wig6 from "@/assets/wig6.jpg.asset.json";
import wig7 from "@/assets/wig7.jpg.asset.json";
import wig9 from "@/assets/wig9.jpg.asset.json";
import wig10 from "@/assets/wig10.jpg.asset.json";

const W = {
  w1: wig1.url, w2: wig2.url, w3: wig3.url, w4: wig4.url,
  w5: wig5.url, w6: wig6.url, w7: wig7.url, w9: wig9.url, w10: wig10.url,
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  price: number;
  hairType: string;
  texture: string;
  lengths: number[];
  colors: { name: string; hex: string }[];
  image: string;
  gallery: string[];
  badge?: string;
  bestSeller?: boolean;
  newArrival?: boolean;
  collection: string;
  rating: number;
  reviews: number;
};

export const products: Product[] = [
  {
    slug: "celeste-straight",
    name: "Céleste Silk Straight",
    tagline: "Glass-like shine, weightless drape",
    price: 489,
    hairType: "100% Virgin Human Hair",
    texture: "Straight",
    lengths: [18, 20, 22, 24, 26, 28, 30],
    colors: [
      { name: "Natural Black", hex: "#1a1411" },
      { name: "Honey Blonde", hex: "#c9a06b" },
      { name: "Chestnut", hex: "#5b3a25" },
    ],
    image: W.w7,
    gallery: [W.w7, W.w2, W.w10],
    badge: "Editor's Pick",
    bestSeller: true,
    collection: "Straight Wigs",
    rating: 4.9,
    reviews: 412,
  },
  {
    slug: "aurora-body-wave",
    name: "Aurora Body Wave",
    tagline: "Soft cascading waves with HD lace",
    price: 539,
    hairType: "100% Virgin Human Hair",
    texture: "Body Wave",
    lengths: [20, 22, 24, 26, 28, 30],
    colors: [
      { name: "Natural Black", hex: "#1a1411" },
      { name: "Caramel", hex: "#8a5a32" },
    ],
    image: W.w2,
    gallery: [W.w2, W.w3, W.w4],
    badge: "HD Lace",
    bestSeller: true,
    newArrival: true,
    collection: "HD Lace Wigs",
    rating: 4.9,
    reviews: 287,
  },
  {
    slug: "mira-bob",
    name: "Mira Sleek Bob",
    tagline: "Editorial chin-length, glueless fit",
    price: 329,
    hairType: "100% Virgin Human Hair",
    texture: "Straight Bob",
    lengths: [10, 12, 14],
    colors: [
      { name: "Auburn", hex: "#7a3a25" },
      { name: "Natural Black", hex: "#1a1411" },
    ],
    image: W.w9,
    gallery: [W.w9, W.w10],
    badge: "Glueless",
    collection: "Bob Wigs",
    newArrival: true,
    rating: 4.8,
    reviews: 156,
  },
  {
    slug: "valentina-curls",
    name: "Valentina Curls",
    tagline: "Voluminous, defined, unapologetic",
    price: 569,
    hairType: "100% Virgin Human Hair",
    texture: "Deep Curly",
    lengths: [16, 18, 20, 22, 24],
    colors: [
      { name: "Natural Black", hex: "#1a1411" },
      { name: "Espresso", hex: "#3d251a" },
    ],
    image: W.w5,
    gallery: [W.w5, W.w6],
    badge: "Signature",
    bestSeller: true,
    collection: "Curly Wigs",
    rating: 5.0,
    reviews: 198,
  },
];

export const collections = [
  { slug: "lace-front", name: "Lace Front Wigs", image: W.w2, count: 24 },
  { slug: "glueless", name: "Glueless Wigs", image: W.w7, count: 18 },
  { slug: "hd-lace", name: "HD Lace Wigs", image: W.w4, count: 16 },
  { slug: "curly", name: "Curly Wigs", image: W.w5, count: 12 },
  { slug: "straight", name: "Straight Wigs", image: W.w1, count: 22 },
  { slug: "bob", name: "Bob Wigs", image: W.w9, count: 9 },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
