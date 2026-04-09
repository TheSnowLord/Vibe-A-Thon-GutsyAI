import { dishes, type Dish } from "@/data/dishes";

export function detectDish(fileName?: string): Dish {
  if (fileName) {
    const lower = fileName.toLowerCase();
    const match = dishes.find((d) => {
      const words = d.name.toLowerCase().split(" ");
      return words.some((w) => lower.includes(w));
    });
    if (match) return match;
  }
  return dishes[Math.floor(Math.random() * dishes.length)];
}
