import { motion } from "framer-motion";
import { MapPin, Flame, Zap, Wheat, Droplets } from "lucide-react";
import type { Dish } from "@/data/dishes";
import SpiceMeter from "./SpiceMeter";

interface ResultCardProps {
  dish: Dish;
  imageUrl: string;
}

const NutrientBar = ({
  label,
  value,
  unit,
  icon: Icon,
  color,
  delay,
}: {
  label: string;
  value: number;
  unit: string;
  icon: React.ElementType;
  color: string;
  delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay, duration: 0.4 }}
    className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50"
  >
    <div className={`p-2 rounded-md ${color}`}>
      <Icon size={16} className="text-primary-foreground" />
    </div>
    <div className="flex-1">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-display font-semibold text-foreground">
        {value}
        <span className="text-xs text-muted-foreground ml-1">{unit}</span>
      </p>
    </div>
  </motion.div>
);

const ResultCard = ({ dish, imageUrl }: ResultCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full rounded-2xl overflow-hidden bg-gradient-card shadow-card border border-border"
    >
      {/* Header with image */}
      <div className="relative h-48 overflow-hidden">
        <img src={imageUrl} alt={dish.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl font-display font-bold text-foreground"
          >
            {dish.name}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-1 text-sm text-muted-foreground mt-1"
          >
            <MapPin size={14} />
            {dish.origin}
          </motion.div>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-secondary-foreground text-sm leading-relaxed"
        >
          {dish.description}
        </motion.p>

        {/* Nutrition Grid */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3">
            Nutrition Facts
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <NutrientBar
              label="Calories"
              value={dish.calories}
              unit="kcal"
              icon={Flame}
              color="bg-spice-mid"
              delay={0.5}
            />
            <NutrientBar
              label="Protein"
              value={dish.protein}
              unit="g"
              icon={Zap}
              color="bg-spice-high"
              delay={0.6}
            />
            <NutrientBar
              label="Carbs"
              value={dish.carbs}
              unit="g"
              icon={Wheat}
              color="bg-spice-low"
              delay={0.7}
            />
            <NutrientBar
              label="Fat"
              value={dish.fat}
              unit="g"
              icon={Droplets}
              color="bg-spice-extreme"
              delay={0.8}
            />
          </div>
        </div>

        {/* Spice Meter */}
        <SpiceMeter score={dish.gutsyScore} />

        {/* AI Insight */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="p-4 rounded-xl glass"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm font-display font-semibold text-gradient-spice">
              🤖 GutsyAI Insight
            </span>
          </div>
          <p className="text-sm text-secondary-foreground leading-relaxed">
            {dish.insight}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ResultCard;
