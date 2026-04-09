import { motion } from "framer-motion";

interface SpiceMeterProps {
  score: number;
}

const SpiceMeter = ({ score }: SpiceMeterProps) => {
  const getLabel = (s: number) => {
    if (s <= 2) return "Mild";
    if (s <= 4) return "Medium";
    if (s <= 6) return "Spicy";
    if (s <= 8) return "Very Spicy";
    return "VOLCANIC 🌋";
  };

  const getColor = (s: number) => {
    if (s <= 2) return "bg-spice-low";
    if (s <= 5) return "bg-spice-mid";
    if (s <= 8) return "bg-spice-high";
    return "bg-spice-extreme";
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-semibold text-foreground">
          Gutsy Score
        </h3>
        <span className="text-2xl font-display font-bold text-gradient-spice">
          {score}/10
        </span>
      </div>

      <div className="relative h-4 rounded-full bg-secondary overflow-hidden">
        <motion.div
          className={`absolute inset-y-0 left-0 rounded-full ${getColor(score)}`}
          initial={{ width: 0 }}
          animate={{ width: `${score * 10}%` }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
        />
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Spice Level</span>
        <motion.span
          className="font-semibold text-foreground"
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
        >
          {getLabel(score)}
        </motion.span>
      </div>

      <div className="flex gap-1">
        {Array.from({ length: 10 }, (_, i) => (
          <motion.div
            key={i}
            className="text-lg"
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: i < score ? 1 : 0.2,
              scale: i < score ? 1 : 0.8,
            }}
            transition={{ delay: 0.1 * i, duration: 0.3 }}
          >
            🌶️
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SpiceMeter;
