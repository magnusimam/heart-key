import { useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { Download, Check, Heart, RotateCcw, ArrowLeft, PenLine } from "lucide-react";
import { Link } from "react-router-dom";
import html2canvas from "html2canvas";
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
  const [isSharing, setIsSharing] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleShare = async () => {
    if (!cardRef.current || isSharing) return;
    
    setIsSharing(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: "#2d0a1e",
        scale: 2,
        useCORS: true,
      });
      
      const blob = await new Promise<Blob>((resolve) => {
        canvas.toBlob((b) => resolve(b!), "image/png", 1.0);
      });

      // Try native share first (mobile)
      if (navigator.share && navigator.canShare({ files: [new File([blob], "love-message.png", { type: "image/png" })] })) {
        await navigator.share({
          files: [new File([blob], "love-message.png", { type: "image/png" })],
          title: "A special message for you",
        });
      } else {
        // Fallback: download the image
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `love-message-${recipientName.replace(/\s+/g, "-").toLowerCase()}.png`;
        a.click();
        URL.revokeObjectURL(url);
      }
      
      setShareSuccess(true);
      setTimeout(() => setShareSuccess(false), 2000);
    } catch (error) {
      console.error("Share failed:", error);
    } finally {
      setIsSharing(false);
    }
  };

  const handleComplete = useCallback(() => {
    setShowFooter(true);
  }, []);

  const handleReplay = () => {
    setShowFooter(false);
    setTypewriterKey((prev) => prev + 1);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="glass-card-glow w-[90%] max-w-[520px] p-8 md:p-10 text-center relative z-10"
    >
      {/* Decorative top heart */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
        className="mb-4"
      >
        <Heart className="w-8 h-8 mx-auto text-primary fill-primary/40" />
      </motion.div>

      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="font-display text-4xl md:text-5xl font-light text-foreground mb-6 tracking-wide shimmer-text"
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-8"
        >
          <motion.p 
            className="font-display text-xl text-primary mb-6"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Happy Valentine's Day ❤️
          </motion.p>
          <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
            <button
              onClick={handleReplay}
              className="text-xs text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body tracking-wide flex items-center gap-1 px-3 py-1.5 rounded-full hover:bg-white/5"
            >
              <RotateCcw className="w-3 h-3" /> Read again
            </button>
            <button
              onClick={onBack}
              className="text-xs text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body tracking-wide flex items-center gap-1 px-3 py-1.5 rounded-full hover:bg-white/5"
            >
              <ArrowLeft className="w-3 h-3" /> New code
            </button>
            <button
              onClick={handleShare}
              disabled={isSharing}
              className="text-xs text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body tracking-wide flex items-center gap-1 px-3 py-1.5 rounded-full hover:bg-white/5 disabled:opacity-50"
            >
              {shareSuccess ? (
                <><Check className="w-3 h-3" /> Saved!</>
              ) : isSharing ? (
                "Saving..."
              ) : (
                <><Download className="w-3 h-3" /> Save</>
              )}
            </button>
          </div>

          {/* Create Your Own */}
          <div className="pt-4 border-t border-white/10">
            <p className="text-xs text-muted-foreground mb-2">Feeling the love? Pass it on!</p>
            <Link
              to="/create"
              className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors font-medium"
            >
              <PenLine className="w-4 h-4" /> Create a message for someone
            </Link>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default MessageReveal;
