import { useEffect, useState, useCallback } from "react";

interface TypewriterTextProps {
  text: string;
  speed?: number;
  onComplete?: () => void;
}

const TypewriterText = ({ text, speed = 40, onComplete }: TypewriterTextProps) => {
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);

  const reset = useCallback(() => {
    setDisplayed("");
    setIndex(0);
  }, []);

  useEffect(() => {
    reset();
  }, [text, reset]);

  useEffect(() => {
    if (index >= text.length) {
      onComplete?.();
      return;
    }

    const char = text[index];
    const isPunctuation = ['.', ',', '—', '!', '?'].includes(char);
    const delay = isPunctuation ? speed * 6 : speed;

    const timer = setTimeout(() => {
      setDisplayed((prev) => prev + char);
      setIndex((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [index, text, speed, onComplete]);

  return (
    <p className="font-body text-base md:text-lg leading-relaxed text-foreground/80">
      {displayed}
      <span className="inline-block w-[2px] h-[1em] bg-primary/60 ml-0.5 animate-pulse align-middle" />
    </p>
  );
};

export default TypewriterText;
export type { TypewriterTextProps };
