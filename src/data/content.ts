export interface ImageItem {
  id: number;
  src: string;
  alt: string;
  category: string;
  width: number;
  height: number;
  color: string;
}

// Using Unsplash for high-quality editorial/fashion photography
export const images: ImageItem[] = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
    alt: "Editorial fashion portrait",
    category: "editorial",
    width: 400,
    height: 550,
    color: "#e8c4b8",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80",
    alt: "Color fashion editorial",
    category: "editorial",
    width: 360,
    height: 480,
    color: "#c4d4e8",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80",
    alt: "Bold fashion image",
    category: "fashion",
    width: 420,
    height: 560,
    color: "#e8e4c4",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80",
    alt: "Portrait with color",
    category: "portrait",
    width: 380,
    height: 500,
    color: "#d4c8e8",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
    alt: "Vivid editorial",
    category: "editorial",
    width: 340,
    height: 460,
    color: "#e8c4d4",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1594938298603-c8148c4b4571?w=600&q=80",
    alt: "Fashion study",
    category: "fashion",
    width: 390,
    height: 520,
    color: "#c4e8d4",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1541216970279-affbfdd55aa8?w=600&q=80",
    alt: "Portrait study",
    category: "portrait",
    width: 360,
    height: 480,
    color: "#e8d8c4",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600&q=80",
    alt: "Still life color",
    category: "still life",
    width: 440,
    height: 580,
    color: "#f0c8c8",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
    alt: "Commercial work",
    category: "commercial",
    width: 380,
    height: 500,
    color: "#c8e8f0",
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80",
    alt: "Portrait bold",
    category: "portrait",
    width: 350,
    height: 470,
    color: "#d8e0c8",
  },
  {
    id: 11,
    src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80",
    alt: "Fashion portrait",
    category: "fashion",
    width: 400,
    height: 540,
    color: "#e8e0d8",
  },
  {
    id: 12,
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&q=80",
    alt: "Editorial portrait",
    category: "editorial",
    width: 370,
    height: 490,
    color: "#d8c8f0",
  },
  {
    id: 13,
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80",
    alt: "Vivid portrait",
    category: "portrait",
    width: 360,
    height: 480,
    color: "#f0d8c0",
  },
  {
    id: 14,
    src: "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=600&q=80",
    alt: "Fashion detail",
    category: "fashion",
    width: 420,
    height: 560,
    color: "#c8d8e8",
  },
  {
    id: 15,
    src: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80",
    alt: "Editorial color study",
    category: "editorial",
    width: 390,
    height: 520,
    color: "#e0c8e8",
  },
  {
    id: 16,
    src: "https://images.unsplash.com/photo-1492447105260-2e947425b5cc?w=600&q=80",
    alt: "Still life bold",
    category: "still life",
    width: 350,
    height: 460,
    color: "#e8e8c8",
  },
  {
    id: 17,
    src: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=600&q=80",
    alt: "Portrait study two",
    category: "portrait",
    width: 380,
    height: 510,
    color: "#c8e0d8",
  },
  {
    id: 18,
    src: "https://images.unsplash.com/photo-1504703395950-b89145a5425b?w=600&q=80",
    alt: "Commercial portrait",
    category: "commercial",
    width: 400,
    height: 530,
    color: "#f0c8d8",
  },
  {
    id: 19,
    src: "https://images.unsplash.com/photo-1485811055483-1c09e64d4576?w=600&q=80",
    alt: "Color editorial",
    category: "editorial",
    width: 360,
    height: 480,
    color: "#d0e8f0",
  },
  {
    id: 20,
    src: "https://images.unsplash.com/photo-1568572933382-74d440642117?w=600&q=80",
    alt: "Fashion bold color",
    category: "fashion",
    width: 410,
    height: 550,
    color: "#e8d0c8",
  },
];

export const manifestoQuotes = [
  "I am pro-detour! pro-coincidence!",
  "A good hard look at patterns and habits.",
  "Meet every controlling impulse with an undoing.",
  "Photography: the most expedient way to share information.",
  "Idiosyncratic, incidental, arbitrary, marginal, messy.",
  "A surprise. A mistake. A mismatch. A cliché.",
  "Trying to love them by breaking them.",
  "Images consumed passively — or else challenged.",
  "Devoid of context, disparate but reflective.",
  "Principled and irreverent, weird and wonderful.",
  "The weird and the wonderful, inseparably.",
  "A constant attempt to surprise or contradict myself.",
  "Something between set design, photography, and graphic design.",
  "Pro-mistake. Pro-accident. Pro-the-thing-you-didn't-plan.",
];

export const clients = [
  "Prada", "Marni", "Adidas", "Hermès", "Kenzo", "Nike",
  "Vivienne Westwood", "Stella McCartney", "Collina Strada", "Pucci",
  "Opening Ceremony", "Sonia Rykiel",
];

export const publications = [
  "AnOther Magazine", "Dazed", "Garage", "POP",
  "T: NYT Style Magazine", "Vogue US", "i-D",
];

export const categories = ["all", "editorial", "fashion", "portrait", "still life", "commercial"];
