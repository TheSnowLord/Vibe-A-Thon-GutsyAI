import { motion } from "framer-motion";

const LoadingOverlay = () => {
  const flames = ["🔥", "🌶️", "🔥", "🌶️", "🔥"];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/90 backdrop-blur-md"
    >
      <div className="flex gap-2 mb-6">
        {flames.map((f, i) => (
          <motion.span
            key={i}
            className="text-3xl"
            animate={{ y: [0, -12, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 0.6, delay: i * 0.1, repeat: Infinity }}
          >
            {f}
          </motion.span>
        ))}
      </div>
      <motion.h2
        className="text-xl font-display font-semibold text-gradient-spice"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Analyzing your dish...
      </motion.h2>
      <p className="text-muted-foreground mt-2 text-sm">
        Our AI is tasting the spice levels
      </p>
    </motion.div>
  );
};

export default LoadingOverlay;
