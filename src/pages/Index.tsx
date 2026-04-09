import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ImageUploader from "@/components/ImageUploader";
import ResultCard from "@/components/ResultCard";
import LoadingOverlay from "@/components/LoadingOverlay";
import { detectDish } from "@/utils/detectDish";
import type { Dish } from "@/data/dishes";

const Index = () => {
  const [result, setResult] = useState<{ dish: Dish; imageUrl: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = useCallback((file: File, preview: string) => {
    setLoading(true);
    setResult(null);
    // Simulate AI processing
    setTimeout(() => {
      const dish = detectDish(file.name);
      setResult({ dish, imageUrl: preview });
      setLoading(false);
    }, 2000);
  }, []);

  const handleReset = () => {
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <AnimatePresence>{loading && <LoadingOverlay />}</AnimatePresence>

      <div className="container max-w-lg mx-auto px-4 py-8">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs text-muted-foreground mb-4">
            <span className="animate-flame inline-block">🔥</span>
            Powered by Simulated AI
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold">
            <span className="text-gradient-spice">Gutsy</span>
            <span className="text-foreground">AI</span>
          </h1>
          <p className="text-muted-foreground mt-2 text-sm">
            Smart Nagpur Food Analyzer — Know your spice, know your life.
          </p>
        </motion.header>

        {/* Main Content */}
        <div className="space-y-6">
          {!result && <ImageUploader onUpload={handleUpload} />}

          <AnimatePresence mode="wait">
            {result && (
              <motion.div
                key="result"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <ResultCard dish={result.dish} imageUrl={result.imageUrl} />
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  onClick={handleReset}
                  className="w-full py-3 rounded-xl font-display font-semibold bg-gradient-spice text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  Analyze Another Dish 🍽️
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 text-xs text-muted-foreground"
        >
          Made with 🌶️ in Nagpur • GutsyAI © 2026
        </motion.footer>
      </div>
    </div>
  );
};

export default Index;
