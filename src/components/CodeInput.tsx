import { useState } from "react";
import { motion } from "framer-motion";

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
    // Small delay for feel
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
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="glass-card w-[90%] max-w-[480px] p-8 md:p-10 text-center"
    >
      <h1 className="font-display text-3xl md:text-4xl font-light text-foreground mb-3 tracking-wide">
        Someone thought about you today.
      </h1>
      <p className="font-body text-sm md:text-base text-muted-foreground mb-8">
        Enter your code to unlock something beautiful.
      </p>

      <input
        type="text"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Enter your love code…"
        className="glow-input w-full px-5 py-3.5 text-foreground placeholder:text-muted-foreground font-body text-base mb-4"
        autoFocus
      />

      {error && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-error-soft text-sm mb-4 font-body italic"
        >
          {error}
        </motion.p>
      )}

      <button
        onClick={handleSubmit}
        disabled={!code.trim() || submitting}
        className="btn-unlock w-full py-3.5 text-base tracking-wider uppercase cursor-pointer"
      >
        {submitting ? "Unlocking…" : "Unlock Message"}
      </button>
    </motion.div>
  );
};

export default CodeInput;
