import p1 from "@/assets/product-1.jpg";
import p2 from "@/assets/product-2.jpg";
import p3 from "@/assets/product-3.jpg";
import p4 from "@/assets/product-4.jpg";
import cLace from "@/assets/collection-lace.jpg";
import cCurly from "@/assets/collection-curly.jpg";
import cWave from "@/assets/collection-deepwave.jpg";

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
    image: p1,
    gallery: [p1, cWave, cLace],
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
    image: p2,
    gallery: [p2, cWave, cLace],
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
    image: p3,
    gallery: [p3, cLace],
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
    image: p4,
    gallery: [p4, cCurly],
    badge: "Signature",
    bestSeller: true,
    collection: "Curly Wigs",
    rating: 5.0,
    reviews: 198,
  },
];

export const collections = [
  { slug: "lace-front", name: "Lace Front Wigs", image: cLace, count: 24 },
  { slug: "glueless", name: "Glueless Wigs", image: cWave, count: 18 },
  { slug: "hd-lace", name: "HD Lace Wigs", image: cLace, count: 16 },
  { slug: "curly", name: "Curly Wigs", image: cCurly, count: 12 },
  { slug: "straight", name: "Straight Wigs", image: cWave, count: 22 },
  { slug: "bob", name: "Bob Wigs", image: cWave, count: 9 },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
