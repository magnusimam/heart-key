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
  const [showHint, setShowHint] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sourceIndex = useRef(0);

  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.volume = 0.25;
    audioRef.current = audio;

    const tryLoadAudio = () => {
      if (sourceIndex.current >= AUDIO_SOURCES.length) {
        setIsLoaded(true); // Enable button anyway
        return;
      }
      audio.src = AUDIO_SOURCES[sourceIndex.current];
      audio.load();
    };

    audio.addEventListener("canplaythrough", () => {
      setIsLoaded(true);
    });

    audio.addEventListener("error", () => {
      sourceIndex.current++;
      tryLoadAudio();
    });

    tryLoadAudio();

    // Hide hint after 5 seconds
    const timer = setTimeout(() => setShowHint(false), 5000);

    return () => {
      clearTimeout(timer);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    setShowHint(false);

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {
        // Try next source on play failure
        sourceIndex.current++;
        if (sourceIndex.current < AUDIO_SOURCES.length) {
          audioRef.current!.src = AUDIO_SOURCES[sourceIndex.current];
          audioRef.current!.play().catch(console.error);
        }
      });
    }
    setIsPlaying(!isPlaying);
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
