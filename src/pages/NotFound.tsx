import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Heart } from "lucide-react";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="lovecode-gradient-bg min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="glass-card p-10 text-center max-w-md">
        <Heart className="w-12 h-12 mx-auto text-primary/50 mb-4" />
        <h1 className="font-display text-5xl font-light text-foreground mb-4">404</h1>
        <p className="text-muted-foreground mb-6">This page doesn't exist... but love does!</p>
        <Link 
          to="/" 
          className="btn-unlock inline-block px-6 py-3 cursor-pointer"
        >
          Go Home
        </Link>
      </div>
      <Footer />
    </div>
  );
};

export default NotFound;
