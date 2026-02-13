import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import CodeInput from "@/components/CodeInput";
import MessageReveal from "@/components/MessageReveal";
import FloatingHearts from "@/components/FloatingHearts";
import codes from "@/data/codes.json";

interface CodeEntry {
  code: string;
  recipient_name: string;
  message: string;
  type: "private" | "community";
}

const Index = () => {
  const [matched, setMatched] = useState<CodeEntry | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showReveal, setShowReveal] = useState(false);

  const handleCodeSubmit = (code: string) => {
    const found = (codes as CodeEntry[]).find(
      (entry) => entry.code.toUpperCase() === code
    );

    if (found) {
      setError(null);
      setMatched(found);
      setShowReveal(true);
    } else {
      setError("This code does not exist. Maybe love is still on the way.");
    }
  };

  const handleBack = () => {
    setShowReveal(false);
    setMatched(null);
  };

  return (
    <div className="lovecode-gradient-bg min-h-screen flex items-center justify-center relative overflow-hidden">
      <FloatingHearts />

      <AnimatePresence mode="wait">
        {!showReveal ? (
          <CodeInput
            key="input"
            onCodeSubmit={handleCodeSubmit}
            error={error}
          />
        ) : matched ? (
          <MessageReveal
            key="reveal"
            recipientName={matched.recipient_name}
            message={matched.message}
            type={matched.type}
            onBack={handleBack}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
};

export default Index;
