import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Copy, Check, ArrowLeft, Sparkles, Send } from "lucide-react";
import { Link } from "react-router-dom";
import FloatingHearts from "@/components/FloatingHearts";
import SparklesComponent from "@/components/Sparkles";
import Footer from "@/components/Footer";

const Create = () => {
  const [step, setStep] = useState<"form" | "success">("form");
  const [code, setCode] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [message, setMessage] = useState("");
  const [senderName, setSenderName] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedLink, setGeneratedLink] = useState("");
  const [copied, setCopied] = useState(false);

  // Generate a random code
  const generateCode = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCode(result);
  };

  const handleSubmit = async () => {
    if (!code.trim() || !recipientName.trim() || !message.trim()) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const newEntry = {
        code: code.trim().toUpperCase(),
        recipient_name: recipientName.trim(),
        message: message.trim() + (senderName ? `\n\n— ${senderName}` : ""),
        type: "private" as const,
      };

      const res = await fetch("/api/codes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEntry),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to create. Try a different code.");
        return;
      }

      // Generate the shareable link
      const baseUrl = window.location.origin;
      const link = `${baseUrl}/?code=${code.trim().toUpperCase()}`;
      setGeneratedLink(link);
      setStep("success");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCreateAnother = () => {
    setStep("form");
    setCode("");
    setRecipientName("");
    setMessage("");
    setSenderName("");
    setGeneratedLink("");
    setError(null);
  };

  return (
    <div className="lovecode-gradient-bg min-h-screen flex items-center justify-center relative overflow-hidden py-8 px-4">
      <SparklesComponent />
      <FloatingHearts />

      <AnimatePresence mode="wait">
        {step === "form" ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="glass-card-glow w-full max-w-[520px] p-6 md:p-8 relative z-10"
          >
            <Link
              to="/"
              className="absolute top-4 left-4 text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 text-sm"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </Link>

            <div className="text-center mb-6 pt-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <Heart className="w-10 h-10 mx-auto text-primary fill-primary/30 mb-3" />
              </motion.div>
              <h1 className="font-display text-2xl md:text-3xl font-light text-foreground shimmer-text">
                Create a Love Message
              </h1>
              <p className="text-sm text-muted-foreground mt-2">
                Write something beautiful for someone special ✨
              </p>
            </div>

            <div className="space-y-4">
              {/* Code */}
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">
                  Secret Code (they'll use this to unlock)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value.toUpperCase())}
                    placeholder="LOVEYOU123"
                    maxLength={12}
                    className="glow-input flex-1 px-4 py-2.5 text-foreground placeholder:text-muted-foreground uppercase tracking-widest"
                  />
                  <button
                    onClick={generateCode}
                    className="px-3 py-2 text-xs bg-white/10 hover:bg-white/15 rounded-lg text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" /> Random
                  </button>
                </div>
              </div>

              {/* Recipient Name */}
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">
                  Their Name
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="The name they'll see"
                  className="glow-input w-full px-4 py-2.5 text-foreground placeholder:text-muted-foreground"
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">
                  Your Message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write from your heart..."
                  rows={5}
                  className="glow-input w-full px-4 py-3 text-foreground placeholder:text-muted-foreground resize-none"
                />
              </div>

              {/* Sender Name (optional) */}
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">
                  Your Name (optional - will appear at the end)
                </label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Anonymous"
                  className="glow-input w-full px-4 py-2.5 text-foreground placeholder:text-muted-foreground"
                />
              </div>

              {error && (
                <p className="text-red-400 text-sm text-center">💔 {error}</p>
              )}

              <motion.button
                onClick={handleSubmit}
                disabled={!code.trim() || !recipientName.trim() || !message.trim() || isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-unlock w-full py-3.5 flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                {isSubmitting ? (
                  "Creating..."
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Create & Get Link
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="glass-card-glow w-full max-w-[520px] p-8 md:p-10 text-center relative z-10"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            >
              <Heart className="w-16 h-16 mx-auto text-primary fill-primary/50 mb-4" />
            </motion.div>

            <h1 className="font-display text-3xl font-light text-foreground mb-2 shimmer-text">
              Message Created! 💝
            </h1>
            <p className="text-muted-foreground mb-6">
              Share this link with <span className="text-primary">{recipientName}</span>
            </p>

            {/* Link Display */}
            <div className="bg-black/30 rounded-xl p-4 mb-4">
              <p className="text-xs text-muted-foreground mb-2">Their secret link:</p>
              <p className="text-primary font-mono text-sm break-all mb-3">
                {generatedLink}
              </p>
              <button
                onClick={handleCopy}
                className="btn-unlock py-2.5 px-6 text-sm flex items-center justify-center gap-2 mx-auto cursor-pointer"
              >
                {copied ? (
                  <><Check className="w-4 h-4" /> Copied!</>
                ) : (
                  <><Copy className="w-4 h-4" /> Copy Link</>
                )}
              </button>
            </div>

            {/* Code reminder */}
            <div className="bg-white/5 rounded-lg p-3 mb-6">
              <p className="text-xs text-muted-foreground">
                Tell them their code is: <span className="text-primary font-mono font-bold">{code}</span>
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={handleCreateAnother}
                className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 px-4 py-2 rounded-full hover:bg-white/5"
              >
                <Heart className="w-4 h-4" /> Create Another
              </button>
              <Link
                to="/"
                className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 px-4 py-2 rounded-full hover:bg-white/5"
              >
                <ArrowLeft className="w-4 h-4" /> Go Home
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <Footer />
    </div>
  );
};

export default Create;
