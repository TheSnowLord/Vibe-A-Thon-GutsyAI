export interface Dish {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  gutsyScore: number;
  description: string;
  insight: string;
  origin: string;
}

export const dishes: Dish[] = [
  {
    name: "Tarri Poha",
    calories: 320,
    protein: 8,
    carbs: 45,
    fat: 12,
    gutsyScore: 7,
    description: "Nagpur's signature breakfast — flattened rice smothered in fiery, oil-rich tarri gravy.",
    insight: "High in carbs with a bold spice profile. The turmeric in poha offers anti-inflammatory benefits, but the tarri adds significant fat. Best enjoyed as a morning energy boost!",
    origin: "Nagpur, Maharashtra",
  },
  {
    name: "Saoji Chicken",
    calories: 480,
    protein: 35,
    carbs: 12,
    fat: 32,
    gutsyScore: 10,
    description: "The legendary Nagpuri curry — a volcanic blend of 20+ spices that tests your limits.",
    insight: "Protein-packed powerhouse! The extreme spice level boosts metabolism through capsaicin. Rich in essential amino acids but high in fat from the oil-heavy preparation. Not for the faint-hearted.",
    origin: "Saoji community, Nagpur",
  },
  {
    name: "Misal Pav",
    calories: 390,
    protein: 14,
    carbs: 52,
    fat: 15,
    gutsyScore: 8,
    description: "Sprouted moth beans in a spicy curry, topped with farsan and served with pav.",
    insight: "Excellent source of plant protein from sprouted legumes! The sprouts increase bioavailability of nutrients. High fiber content aids digestion, though the spice level may challenge sensitive stomachs.",
    origin: "Maharashtra",
  },
  {
    name: "Samosa",
    calories: 260,
    protein: 5,
    carbs: 30,
    fat: 14,
    gutsyScore: 4,
    description: "Golden, crispy pastry stuffed with spiced potato and peas — the universal Indian snack.",
    insight: "A beloved comfort food that's calorie-dense due to deep frying. The potato filling provides potassium and vitamin C. Pair with green chutney for added flavor without extra calories.",
    origin: "Pan-India",
  },
  {
    name: "Sabudana Khichdi",
    calories: 280,
    protein: 6,
    carbs: 48,
    fat: 9,
    gutsyScore: 2,
    description: "Tapioca pearls tossed with peanuts, cumin, and green chilies — a fasting favorite.",
    insight: "Quick energy source ideal for fasting days. Tapioca provides easily digestible carbs, while peanuts add protein and healthy fats. Low spice makes it gentle on the stomach.",
    origin: "Maharashtra",
  },
];
