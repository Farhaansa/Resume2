
import { ArrowDown, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden bg-gradient-to-br from-background via-background to-accent/5">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-accent/20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-primary-glow/10 blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          {/* Profile Photo and Name Section */}
          <div className="flex flex-col items-center mb-8">
            {/* Profile Photo */}
            <div className="mb-6">
              <img 
                src="/lovable-uploads/f7b566e9-3af0-48cd-960c-d2cf618606d9.png"
                alt="Farhaan S - Profile Photo"
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-accent/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              />
            </div>
            
            {/* Greeting */}
            <p className="text-accent font-medium mb-4 tracking-wide">Hello, I'm</p>
            
            {/* Name */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              <span className="gradient-text">Farhaan S</span>
            </h1>
          </div>
          
          {/* Title */}
          <h2 className="text-2xl md:text-3xl text-muted-foreground mb-6 font-medium">
            Full Stack Developer
          </h2>
          
          {/* Location */}
          <div className="flex items-center justify-center gap-2 text-muted-foreground mb-8">
            <MapPin className="w-4 h-4" />
            <span>Bengaluru, Karnataka, India</span>
          </div>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            A detail-oriented and innovative developer with expertise in modern web technologies, 
            AI integration, and scalable application development. Passionate about creating 
            impactful solutions for real-world problems.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              onClick={() => scrollToSection('projects')}
            >
              View My Work
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-accent/20 hover:border-accent/40 hover:bg-accent/5 px-8 py-3 rounded-xl"
              onClick={() => scrollToSection('contact')}
            >
              Let's Connect
            </Button>
          </div>
          
          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-12">
            <a 
              href={`mailto:farhaan122004@gmail.com`}
              className="p-3 rounded-full bg-card/50 hover:bg-accent/10 border border-border/50 hover:border-accent/30 transition-all duration-300 group"
            >
              <Mail className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
            </a>
            <a 
              href="https://github.com/Farhaansa"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-card/50 hover:bg-accent/10 border border-border/50 hover:border-accent/30 transition-all duration-300 group"
            >
              <Github className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
            </a>
            <a 
              href="www.linkedin.com/in/farhaan-s-250744294"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-card/50 hover:bg-accent/10 border border-border/50 hover:border-accent/30 transition-all duration-300 group"
            >
              <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
            </a>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-accent" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
