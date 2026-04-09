import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Image as ImageIcon, X } from "lucide-react";

interface ImageUploaderProps {
  onUpload: (file: File, preview: string) => void;
}

const ImageUploader = ({ onUpload }: ImageUploaderProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return;
      const url = URL.createObjectURL(file);
      setPreview(url);
      onUpload(file, url);
    },
    [onUpload]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const clear = () => {
    setPreview(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <AnimatePresence mode="wait">
        {preview ? (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative rounded-xl overflow-hidden shadow-card border border-border"
          >
            <img
              src={preview}
              alt="Uploaded food"
              className="w-full h-64 object-cover"
            />
            <button
              onClick={clear}
              className="absolute top-3 right-3 p-2 rounded-full glass text-foreground hover:bg-accent transition-colors"
            >
              <X size={18} />
            </button>
          </motion.div>
        ) : (
          <motion.label
            key="upload"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`
              flex flex-col items-center justify-center gap-4 p-12 
              rounded-xl border-2 border-dashed cursor-pointer
              transition-all duration-300
              ${
                isDragging
                  ? "border-primary bg-primary/5 shadow-glow"
                  : "border-border hover:border-primary/50 hover:bg-secondary/50"
              }
            `}
          >
            <input
              type="file"
              accept="image/*"
              onChange={handleChange}
              className="hidden"
            />
            <motion.div
              animate={isDragging ? { scale: 1.1, y: -5 } : { scale: 1, y: 0 }}
              className="p-4 rounded-full bg-gradient-spice"
            >
              {isDragging ? (
                <ImageIcon size={28} className="text-primary-foreground" />
              ) : (
                <Upload size={28} className="text-primary-foreground" />
              )}
            </motion.div>
            <div className="text-center">
              <p className="font-display font-semibold text-foreground">
                {isDragging ? "Drop it like it's hot! 🔥" : "Upload food image"}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Drag & drop or click to browse
              </p>
            </div>
          </motion.label>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ImageUploader;
