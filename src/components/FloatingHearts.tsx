import { useEffect, useState } from "react";

interface Heart {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  emoji: string;
  color: string;
}

const HEART_EMOJIS = ["♥", "💕", "💗", "💖", "✨", "💝"];
const COLORS = [
  "hsl(330, 60%, 65%)",   // primary pink
  "hsl(330, 80%, 70%)",   // brighter pink
  "hsl(350, 70%, 60%)",   // red-pink
  "hsl(300, 50%, 65%)",   // purple-pink
  "hsl(20, 80%, 70%)",    // peachy
];

const FloatingHearts = () => {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    const generated: Heart[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 12 + Math.random() * 20,
      duration: 10 + Math.random() * 10,
      delay: Math.random() * 15,
      emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
    setHearts(generated);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="absolute"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            color: heart.color,
            opacity: 0,
            animation: `float-heart ${heart.duration}s ease-in-out ${heart.delay}s infinite`,
            filter: "drop-shadow(0 0 6px currentColor)",
          }}
          aria-hidden
        >
          {heart.emoji}
        </span>
      ))}
    </div>
  );
};

export default FloatingHearts;
