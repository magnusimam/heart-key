import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX, Music } from "lucide-react";

// Audio sources - local file first, then online fallbacks
const AUDIO_SOURCES = [
  "/Keane_-_Somewhere_only_we_know_(mp3.pm).mp3",  // Your custom music
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
];

const MusicToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sourceIndex = useRef(0);

  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.volume = 0.25;
    audioRef.current = audio;

    const tryLoadAudio = () => {
      if (sourceIndex.current >= AUDIO_SOURCES.length) {
        setIsLoaded(true);
        return;
      }
      audio.src = AUDIO_SOURCES[sourceIndex.current];
      audio.load();
    };

    audio.addEventListener("canplaythrough", () => {
      setIsLoaded(true);
      // Try to auto-play once loaded
      audio.play()
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        })
        .catch(() => {
          // Autoplay blocked - show hint and wait for user interaction
          setShowHint(true);
        });
    });

    audio.addEventListener("error", () => {
      sourceIndex.current++;
      tryLoadAudio();
    });

    tryLoadAudio();

    // Auto-play on first user interaction with the page
    const handleFirstInteraction = () => {
      if (audioRef.current && !hasInteracted) {
        audioRef.current.play()
          .then(() => {
            setIsPlaying(true);
            setHasInteracted(true);
            setShowHint(false);
          })
          .catch(console.error);
      }
      // Remove listeners after first interaction
      document.removeEventListener("click", handleFirstInteraction);
      document.removeEventListener("touchstart", handleFirstInteraction);
      document.removeEventListener("keydown", handleFirstInteraction);
    };

    document.addEventListener("click", handleFirstInteraction);
    document.addEventListener("touchstart", handleFirstInteraction);
    document.addEventListener("keydown", handleFirstInteraction);

    // Hide hint after 8 seconds
    const timer = setTimeout(() => setShowHint(false), 8000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("click", handleFirstInteraction);
      document.removeEventListener("touchstart", handleFirstInteraction);
      document.removeEventListener("keydown", handleFirstInteraction);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [hasInteracted]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    setShowHint(false);
    setHasInteracted(true);

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {
        // Try next source on play failure
        sourceIndex.current++;
        if (sourceIndex.current < AUDIO_SOURCES.length) {
          audioRef.current!.src = AUDIO_SOURCES[sourceIndex.current];
          audioRef.current!.play().catch(console.error);
        }
      });
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
      {showHint && (
        <span className="text-xs text-muted-foreground bg-black/30 px-3 py-1.5 rounded-full backdrop-blur-sm animate-pulse">
          Tap for music ✨
        </span>
      )}
      <button
        onClick={toggleMusic}
        disabled={!isLoaded}
        className="p-3 rounded-full glass-card hover:scale-110 transition-all duration-300 cursor-pointer disabled:opacity-50 group"
        aria-label={isPlaying ? "Mute music" : "Play music"}
        title={isPlaying ? "Mute music" : "Play romantic music"}
      >
        {isPlaying ? (
          <Volume2 className="w-5 h-5 text-primary animate-pulse" />
        ) : (
          <Music className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
        )}
      </button>
    </div>
  );
};

export default MusicToggle;
