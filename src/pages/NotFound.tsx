import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-accent/5">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-2xl mx-auto">
          {/* 404 Graphics */}
          <div className="mb-8">
            <h1 className="text-8xl md:text-9xl font-bold gradient-text mb-4">404</h1>
            <div className="w-32 h-1 bg-gradient-to-r from-accent to-primary-glow mx-auto rounded-full"></div>
          </div>
          
          {/* Content */}
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Oops! Page Not Found
          </h2>
          
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            The page you're looking for seems to have wandered off into the digital void. 
            Don't worry though, even the best developers encounter 404s!
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              asChild
            >
              <a href="/" className="flex items-center gap-2">
                <Home className="w-5 h-5" />
                Back to Home
              </a>
            </Button>
            
            <Button 
              variant="outline"
              size="lg"
              className="border-accent/20 hover:border-accent/40 hover:bg-accent/5 px-8 py-3 rounded-xl"
              onClick={() => window.history.back()}
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Go Back
            </Button>
          </div>
          
          {/* Footer Note */}
          <div className="mt-12 p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50">
            <p className="text-sm text-muted-foreground">
              If you think this page should exist, feel free to 
              <a href="mailto:farhaan122004@gmail.com" className="text-accent hover:text-accent/80 ml-1">
                let me know
              </a>
              !
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
