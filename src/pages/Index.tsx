import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import CodeInput from "@/components/CodeInput";
import MessageReveal from "@/components/MessageReveal";
import FloatingHearts from "@/components/FloatingHearts";
import Sparkles from "@/components/Sparkles";
import MusicToggle from "@/components/MusicToggle";
import Footer from "@/components/Footer";

interface CodeEntry {
  code: string;
  recipient_name: string;
  message: string;
  type: "private" | "community";
}

const Index = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [codes, setCodes] = useState<CodeEntry[]>([]);
  const [matched, setMatched] = useState<CodeEntry | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showReveal, setShowReveal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch codes on mount
  useEffect(() => {
    const fetchCodes = async () => {
      try {
        const res = await fetch("/api/codes");
        const data = await res.json();
        setCodes(data);
      } catch (err) {
        // Fallback to static import if API fails
        const staticCodes = await import("@/data/codes.json");
        setCodes(staticCodes.default);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCodes();
  }, []);

  // Check for code in URL params
  useEffect(() => {
    if (isLoading || codes.length === 0) return;
    
    const codeParam = searchParams.get("code");
    if (codeParam) {
      const found = codes.find(
        (entry) => entry.code.toUpperCase() === codeParam.toUpperCase()
      );
      if (found) {
        setMatched(found);
        setShowReveal(true);
        // Clear the URL param after using it
        setSearchParams({});
      }
    }
  }, [codes, isLoading, searchParams, setSearchParams]);

  const handleCodeSubmit = (code: string) => {
    const found = codes.find(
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
      <MusicToggle />
      <Sparkles />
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
      <Footer />
    </div>
  );
};

export default Index;
