import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, PenLine } from "lucide-react";
import { Link } from "react-router-dom";

interface CodeInputProps {
  onCodeSubmit: (code: string) => void;
  error: string | null;
}

const CodeInput = ({ onCodeSubmit, error }: CodeInputProps) => {
  const [code, setCode] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    const trimmed = code.trim();
    if (!trimmed || submitting) return;
    setSubmitting(true);
    setTimeout(() => {
      onCodeSubmit(trimmed.toUpperCase());
      setSubmitting(false);
    }, 300);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="glass-card-glow w-[90%] max-w-[480px] p-8 md:p-10 text-center float-gentle"
    >
      {/* Decorative heart icon */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
        className="mb-6"
      >
        <Heart className="w-12 h-12 mx-auto text-primary fill-primary/30 animate-pulse" />
      </motion.div>

      <h1 className="font-display text-3xl md:text-4xl font-light text-foreground mb-3 tracking-wide shimmer-text">
        Someone thought about you today.
      </h1>
      <p className="font-body text-sm md:text-base text-muted-foreground mb-8">
        Enter your code to unlock something beautiful. ✨
      </p>

      <div className="relative">
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter your love code…"
          className="glow-input w-full px-5 py-4 text-foreground placeholder:text-muted-foreground font-body text-base mb-4 text-center tracking-widest uppercase"
          autoFocus
        />
        <Sparkles className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/50 -mt-2" />
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-error-soft text-sm mb-4 font-body italic"
        >
          💔 {error}
        </motion.p>
      )}

      <motion.button
        onClick={handleSubmit}
        disabled={!code.trim() || submitting}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="btn-unlock w-full py-4 text-base tracking-wider uppercase cursor-pointer flex items-center justify-center gap-2"
      >
        {submitting ? (
          <>Opening... <Heart className="w-4 h-4 animate-pulse" /></>
        ) : (
          <>Unlock Message <Heart className="w-4 h-4" /></>
        )}
      </motion.button>

      {/* Create Your Own */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 pt-4 border-t border-white/10"
      >
        <p className="text-xs text-muted-foreground mb-2">Want to send love to someone special?</p>
        <Link
          to="/create"
          className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors"
        >
          <PenLine className="w-4 h-4" /> Create Your Own Message
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default CodeInput;
