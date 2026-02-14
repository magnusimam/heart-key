import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <div className="fixed bottom-4 left-0 right-0 z-50 text-center pointer-events-none">
      <p className="text-xs text-muted-foreground/60 font-body flex items-center justify-center gap-1">
        Built with <Heart className="w-3 h-3 text-primary fill-primary inline" /> by{" "}
        <span className="text-primary/80 font-medium">Magnus Imam</span>
      </p>
    </div>
  );
};

export default Footer;
