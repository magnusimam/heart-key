import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import TypewriterText from "./TypewriterText";

interface MessageRevealProps {
  recipientName: string;
  message: string;
  type: "private" | "community";
  onBack: () => void;
}

const MessageReveal = ({ recipientName, message, type, onBack }: MessageRevealProps) => {
  const [typewriterKey, setTypewriterKey] = useState(0);
  const [showFooter, setShowFooter] = useState(false);

  const handleComplete = useCallback(() => {
    setShowFooter(true);
  }, []);

  const handleReplay = () => {
    setShowFooter(false);
    setTypewriterKey((prev) => prev + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="glass-card w-[90%] max-w-[480px] p-8 md:p-10 text-center relative z-10"
    >
      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="font-display text-4xl md:text-5xl font-light text-foreground mb-6 tracking-wide"
      >
        {recipientName}
      </motion.h1>

      {/* Typewriter Message */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
      >
        <TypewriterText
          key={typewriterKey}
          text={message}
          speed={38}
          onComplete={handleComplete}
        />
      </motion.div>

      {/* Community special line */}
      {type === "community" && showFooter && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-xs text-muted-foreground mt-6 italic"
        >
          You're 1 of many incredible humans building something meaningful.
        </motion.p>
      )}

      {/* Footer */}
      {showFooter && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-8"
        >
          <p className="font-display text-lg text-primary/80 mb-4">
            Happy Valentine's Day ❤️
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={handleReplay}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer font-body tracking-wide"
            >
              Read it again
            </button>
            <span className="text-muted-foreground/30">·</span>
            <button
              onClick={onBack}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer font-body tracking-wide"
            >
              Enter another code
            </button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default MessageReveal;
