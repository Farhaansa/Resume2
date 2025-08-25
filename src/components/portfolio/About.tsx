import { Award, Code, Users, Zap } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Clean Code",
      description: "Passionate about writing maintainable, scalable code following best practices"
    },
    {
      icon: Users,
      title: "Team Leadership",
      description: "Experience leading team-based projects and mentoring fellow developers"
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Always exploring cutting-edge technologies and AI integration solutions"
    },
    {
      icon: Award,
      title: "Results Driven",
      description: "Committed to delivering impactful solutions with measurable outcomes"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-background to-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Turning ideas into digital reality through innovative development and thoughtful design
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Professional Summary */}
            <div className="space-y-6">
              <div className="prose prose-lg max-w-none">
                <p className="text-lg text-foreground leading-relaxed">
                  As a <strong className="text-accent">full-stack developer</strong> with a strong foundation 
                  in modern web technologies, I specialize in building scalable applications that solve 
                  real-world problems. My journey spans from frontend frameworks like React and Next.js 
                  to robust backend systems with Node.js.
                </p>
                
                <p className="text-lg text-foreground leading-relaxed">
                  I'm particularly passionate about <strong className="text-accent">AI integration</strong> and 
                  creating user-centric designs that deliver exceptional experiences. Whether it's 
                  leading a team project or diving deep into complex technical challenges, I thrive 
                  on continuous learning and innovation.
                </p>
                
                <p className="text-lg text-foreground leading-relaxed">
                  When I'm not coding, you'll find me exploring the latest tech trends, contributing 
                  to open-source projects, or mentoring aspiring developers in the community.
                </p>
              </div>
            </div>
            
            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={index}
                    className="group p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-accent/30 transition-all duration-300 hover:transform hover:scale-105"
                  >
                    <div className="p-3 rounded-lg bg-accent/10 inline-block mb-4 group-hover:bg-accent/20 transition-colors">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2 text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Stats Section */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-accent"></div>
              <div className="text-sm text-muted-foreground"></div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-accent"></div>
              <div className="text-sm text-muted-foreground"></div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-accent"></div>
              <div className="text-sm text-muted-foreground"></div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-accent"></div>
              <div className="text-sm text-muted-foreground"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;