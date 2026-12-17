// Sabores del carrusel. Cada uno define sus colores, su cucurucho y los ingredientes que flotan.
export const flavors = [
  {
    key: "frutilla",
    name: "Frutilla Silvestre",
    word: "FRUTILLA",
    tagline: "Fruta de estación, crema recién batida.",
    description:
      "Frutillas maduras maceradas con un toque de limón, mezcladas con crema de leche y una salsa de frutos rojos que cae lenta sobre cada bocha.",
    price: "$4.800",
    badges: ["Fruta real", "Sin colorantes", "Hecho hoy"],
    bg: ["#ff7aa2", "#e8285c", "#7d0b2c"],
    accent: "#ffe1a8",
    product: {
      scoops: [
        ["#ffd3df", "#ff8fb0", "#d9467a"],
        ["#ffe6ec", "#ffb3c8", "#e2638e"],
      ],
      sauce: "#c4123f",
      bits: { count: 26, size: 3.2, colors: ["#d81b48", "#ff4d73"], shape: "dot" },
      toppings: [
        { type: "strawberry", x: 205, y: 72, size: 92, rot: 12 },
        { type: "mint", x: 160, y: 90, size: 46, rot: -40 },
      ],
    },
    floating: [
      { type: "strawberry", x: 8, y: 14, size: 120, rot: -18 },
      { type: "strawberry", x: 76, y: 6, size: 90, rot: 24, blur: 2 },
      { type: "raspberry", x: 84, y: 70, size: 96, rot: 10 },
      { type: "mint", x: 4, y: 72, size: 80, rot: 30, blur: 3 },
      { type: "sprinkle", x: 66, y: 34, size: 40, rot: 40, color: "#fff4c2" },
      { type: "sprinkle", x: 22, y: 46, size: 36, rot: -30, color: "#ffffff" },
      { type: "strawberry", x: 50, y: 84, size: 70, rot: 160, blur: 4 },
    ],
  },
  {
    key: "chocolate",
    name: "Chocolate Intenso",
    word: "CACAO",
    tagline: "70% cacao, cero vueltas.",
    description:
      "Chocolate amargo fundido a baño maría con leche entera, trozos crocantes de chocolate y un hilo de ganache tibio para los que no se conforman con poco.",
    price: "$5.200",
    badges: ["Cacao 70%", "Con trozos", "Sin TACC"],
    bg: ["#a25e3c", "#5b2c17", "#1f0c05"],
    accent: "#f6c98b",
    product: {
      scoops: [
        ["#b97a55", "#7a4126", "#40200f"],
        ["#d09a72", "#93573a", "#56301a"],
      ],
      sauce: "#3a170a",
      bits: { count: 18, size: 7, colors: ["#2e1206", "#4b2210"], shape: "chip" },
      toppings: [
        { type: "wafer", x: 238, y: 58, size: 120, rot: 24 },
        { type: "choco", x: 178, y: 84, size: 58, rot: -18 },
      ],
    },
    floating: [
      { type: "choco", x: 10, y: 12, size: 110, rot: -22 },
      { type: "choco", x: 80, y: 8, size: 80, rot: 30, blur: 2 },
      { type: "wafer", x: 86, y: 58, size: 120, rot: -35 },
      { type: "choco", x: 6, y: 70, size: 74, rot: 12, blur: 3 },
      { type: "choco", x: 64, y: 80, size: 60, rot: 48 },
      { type: "sprinkle", x: 30, y: 40, size: 34, rot: 60, color: "#f6c98b" },
    ],
  },
  {
    key: "pistacho",
    name: "Pistacho Real",
    word: "PISTACHO",
    tagline: "Tostado lento, sabor profundo.",
    description:
      "Pistachos tostados y molidos en casa hasta hacer una pasta sedosa. Lleva una pizca de sal marina y crocante de pistacho por encima.",
    price: "$5.600",
    badges: ["Pasta casera", "Sal marina", "Crocante"],
    bg: ["#a9d46e", "#5d8f2f", "#203b0d"],
    accent: "#fff1c4",
    product: {
      scoops: [
        ["#eef7c8", "#bcd77c", "#7e9f3c"],
        ["#f4f9dc", "#cfe39a", "#8daf4b"],
      ],
      sauce: null,
      bits: { count: 30, size: 3, colors: ["#6f9a2c", "#8a5a7a", "#4f7a1c"], shape: "dot" },
      toppings: [
        { type: "pistachio", x: 186, y: 74, size: 70, rot: -10 },
        { type: "pistachio", x: 232, y: 86, size: 58, rot: 40 },
        { type: "mint", x: 150, y: 98, size: 40, rot: -50 },
      ],
    },
    floating: [
      { type: "pistachio", x: 10, y: 14, size: 100, rot: -20 },
      { type: "pistachio", x: 80, y: 10, size: 78, rot: 40, blur: 2 },
      { type: "pistachio", x: 84, y: 66, size: 96, rot: 120 },
      { type: "mint", x: 6, y: 70, size: 80, rot: 20, blur: 3 },
      { type: "pistachio", x: 60, y: 84, size: 60, rot: -60, blur: 2 },
      { type: "pistachio", x: 28, y: 44, size: 44, rot: 80 },
    ],
  },
  {
    key: "mango",
    name: "Mango Maracuyá",
    word: "TROPICAL",
    tagline: "Un verano entero en cada bocha.",
    description:
      "Sorbete de mango maduro con pulpa de maracuyá, apenas ácido y súper refrescante. 100% fruta, sin lácteos y con hojitas de menta fresca.",
    price: "$4.600",
    badges: ["Vegano", "100% fruta", "Sin lácteos"],
    bg: ["#ffd25e", "#ff8a1e", "#a8390a"],
    accent: "#fff7d6",
    product: {
      scoops: [
        ["#fff1b0", "#ffc94a", "#e7851a"],
        ["#fff6cc", "#ffd76e", "#f09a2a"],
      ],
      sauce: "#f2a20f",
      bits: { count: 22, size: 3.4, colors: ["#3b2a12", "#5a3d16"], shape: "dot" },
      toppings: [
        { type: "mango", x: 206, y: 76, size: 64, rot: 8 },
        { type: "mango", x: 160, y: 96, size: 46, rot: -20 },
        { type: "mint", x: 246, y: 86, size: 52, rot: 40 },
      ],
    },
    floating: [
      { type: "mango", x: 10, y: 14, size: 100, rot: -14 },
      { type: "mint", x: 80, y: 6, size: 90, rot: 30, blur: 2 },
      { type: "mango", x: 84, y: 64, size: 96, rot: 20 },
      { type: "mint", x: 6, y: 70, size: 76, rot: -20, blur: 3 },
      { type: "mango", x: 60, y: 84, size: 64, rot: 40, blur: 2 },
      { type: "sprinkle", x: 30, y: 44, size: 36, rot: 30, color: "#fff7d6" },
    ],
  },
  {
    key: "arandano",
    name: "Arándano & Yogur",
    word: "BERRIES",
    tagline: "Fresco, cremoso y un poquito ácido.",
    description:
      "Yogur natural batido con miel y un remolino de compota de arándanos. Liviano, cremoso y con arándanos enteros escondidos en cada cucharada.",
    price: "$5.000",
    badges: ["Con yogur", "Miel natural", "Arándanos enteros"],
    bg: ["#9a8cff", "#5a46d6", "#1d1360"],
    accent: "#ffd9f0",
    product: {
      scoops: [
        ["#ffffff", "#ece6ff", "#b9a8f0"],
        ["#e3dcff", "#a996f5", "#6a52c9"],
      ],
      sauce: "#3d2a9e",
      bits: { count: 20, size: 4, colors: ["#3d2a9e", "#5b47c7"], shape: "dot" },
      toppings: [
        { type: "blueberry", x: 190, y: 82, size: 48, rot: 0 },
        { type: "blueberry", x: 226, y: 76, size: 42, rot: 30 },
        { type: "blueberry", x: 208, y: 54, size: 40, rot: -20 },
        { type: "mint", x: 160, y: 88, size: 48, rot: -45 },
      ],
    },
    floating: [
      { type: "blueberry", x: 10, y: 14, size: 90, rot: 0 },
      { type: "blueberry", x: 80, y: 8, size: 70, rot: 30, blur: 2 },
      { type: "blueberry", x: 86, y: 66, size: 84, rot: 60 },
      { type: "mint", x: 6, y: 70, size: 80, rot: 20, blur: 3 },
      { type: "blueberry", x: 62, y: 84, size: 56, rot: 10, blur: 2 },
      { type: "blueberry", x: 26, y: 44, size: 40, rot: 0 },
      { type: "mint", x: 70, y: 30, size: 50, rot: -30 },
    ],
  },
];
