export const menuCategories = [
  { id: "desayunos-y-brunch", label: "Desayunos y brunch" },
  { id: "entradas", label: "Entradas" },
  { id: "principales", label: "Principales" },
  { id: "ensaladas", label: "Ensaladas" },
  { id: "postres", label: "Postres" },
  { id: "bebidas", label: "Bebidas" },
] as const;

export type Category = (typeof menuCategories)[number]["id"];

export interface Product {
  id: string;
  name: string;
  description: string;
  category: Category;
  price: number;
  image?: string;
  imageAlt?: string;
}

export const menu: Product[] = [
  {
    id: "avocado-toast",
    name: "Avocado Toast",
    description: "Pan de masa madre, palta cremosa, hojas frescas y un toque cítrico.",
    category: "desayunos-y-brunch",
    price: 8900,
    image: "/images/avocado-toast.webp",
    imageAlt: "Tostada con palta y hojas frescas",
  },
  {
    id: "green-bowl",
    name: "Green Bowl",
    description: "Un bowl fresco y colorido para empezar el día con calma.",
    category: "desayunos-y-brunch",
    price: 7500,
    image: "/images/seasonal-bowl.webp",
    imageAlt: "Bowl de arroz con vegetales frescos",
  },
  {
    id: "pancakes-de-la-casa",
    name: "Pancakes de la Casa",
    description: "Pancakes suaves con acompañamientos de estación.",
    category: "desayunos-y-brunch",
    price: 8200,
  },
  {
    id: "tostado-verde",
    name: "Tostado Verde",
    description: "Pan dorado y un relleno sabroso, preparado al momento.",
    category: "desayunos-y-brunch",
    price: 7800,
  },
  {
    id: "desayuno-bistro",
    name: "Desayuno Bistro",
    description: "Una selección de sabores de la casa para disfrutar sin apuro.",
    category: "desayunos-y-brunch",
    price: 9500,
  },
  {
    id: "hummus-de-la-casa",
    name: "Hummus de la Casa",
    description: "Una entrada cremosa, servida para compartir.",
    category: "entradas",
    price: 6800,
  },
  {
    id: "bruschettas-de-estacion",
    name: "Bruschettas de Estación",
    description: "Pan crocante con una propuesta que cambia con la temporada.",
    category: "entradas",
    price: 7200,
  },
  {
    id: "ensalada-tibia",
    name: "Ensalada Tibia",
    description: "Vegetales tibios en una combinación simple y sabrosa.",
    category: "entradas",
    price: 8400,
  },
  {
    id: "bowl-mediterraneo",
    name: "Bowl Mediterráneo",
    description: "Falafel dorado, hummus suave, hojas frescas y granos con hierbas aromáticas.",
    category: "principales",
    price: 12500,
    image: "/images/mediterranean-bowl.webp",
    imageAlt: "Bowl mediterráneo con falafel, hummus, hojas y vegetales",
  },
  {
    id: "risotto-de-hongos",
    name: "Risotto de Hongos",
    description: "Arroz cremoso, hongos salteados y hierbas aromáticas.",
    category: "principales",
    price: 14800,
    image: "/images/mushroom-risotto.webp",
    imageAlt: "Risotto cremoso de hongos servido en un plato claro",
  },
  {
    id: "pasta-verde",
    name: "Pasta Verde",
    description: "Pasta de la casa en una preparación fresca y llena de sabor.",
    category: "principales",
    price: 13900,
  },
  {
    id: "hamburguesa-bistro",
    name: "Hamburguesa Bistro",
    description: "Una versión de la casa, servida con acompañamiento.",
    category: "principales",
    price: 15500,
  },
  {
    id: "pollo-al-limon",
    name: "Pollo al Limón",
    description: "Pollo dorado con un toque cítrico y guarnición de estación.",
    category: "principales",
    price: 15200,
  },
  {
    id: "tarta-de-vegetales",
    name: "Tarta de Vegetales",
    description: "Masa dorada y vegetales en una preparación casera.",
    category: "principales",
    price: 11900,
  },
  {
    id: "green-garden",
    name: "Green Garden",
    description: "Hojas frescas y vegetales de temporada en una combinación liviana.",
    category: "ensaladas",
    price: 10900,
  },
  {
    id: "mediterranea",
    name: "Mediterránea",
    description: "Una ensalada colorida con sabores inspirados en el Mediterráneo.",
    category: "ensaladas",
    price: 11500,
  },
  {
    id: "proteica",
    name: "Proteica",
    description: "Una combinación abundante, pensada para una comida completa.",
    category: "ensaladas",
    price: 12900,
  },
  {
    id: "cheesecake-de-frutos-rojos",
    name: "Cheesecake de Frutos Rojos",
    description: "Textura suave, base crocante y frutos rojos de estación.",
    category: "postres",
    price: 6800,
    image: "/images/berry-cheesecake.webp",
    imageAlt: "Porción de cheesecake cubierta con frutos rojos",
  },
  {
    id: "brownie-de-chocolate",
    name: "Brownie de Chocolate",
    description: "Un clásico de chocolate con interior húmedo y sabor intenso.",
    category: "postres",
    price: 6200,
  },
  {
    id: "crumble-de-manzana",
    name: "Crumble de Manzana",
    description: "Manzana horneada bajo una cubierta crocante.",
    category: "postres",
    price: 6000,
  },
  {
    id: "tarta-de-limon",
    name: "Tarta de Limón",
    description: "Masa delicada y un relleno suave con notas cítricas.",
    category: "postres",
    price: 6400,
  },
  {
    id: "limonada-natural",
    name: "Limonada Natural",
    description: "Una bebida fresca, ideal para acompañar cualquier momento.",
    category: "bebidas",
    price: 3500,
  },
  {
    id: "jugo-de-naranja",
    name: "Jugo de Naranja",
    description: "Un clásico cítrico para disfrutar a cualquier hora.",
    category: "bebidas",
    price: 3800,
  },
  {
    id: "agua-saborizada",
    name: "Agua Saborizada",
    description: "Agua fresca con un toque de sabor.",
    category: "bebidas",
    price: 3200,
  },
  {
    id: "cafe-espresso",
    name: "Café Espresso",
    description: "Café corto, intenso y recién preparado.",
    category: "bebidas",
    price: 2500,
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    description: "Espresso con leche texturizada y una espuma suave.",
    category: "bebidas",
    price: 3800,
  },
  {
    id: "te-en-hebras",
    name: "Té en Hebras",
    description: "Una taza aromática para acompañar la pausa.",
    category: "bebidas",
    price: 3000,
  },
  {
    id: "agua-mineral",
    name: "Agua Mineral",
    description: "Agua mineral, con o sin gas.",
    category: "bebidas",
    price: 2800,
  },
];
