
import { Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Projects = () => {
  const projects = [
    {
      title: "Eco-Track-Game",
      description: "A comprehensive sustainability tracking dashboard built with modern web technologies. Features real-time analytics, user engagement gamification, and environmental impact visualization with 99.9% uptime.",
      tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
      github: "https://github.com/Farhaansa/eco-track-game",
      features: [
        "Real-time sustainability metrics",
        "Gamified user engagement",
        "Environmental impact visualization",
        "99.9% uptime achieved"
      ],
      category: "Full Stack Web App"
    },
    {
      title: "Grameen Vikas",
      description: "AI-powered multilingual web application designed for rural India. Features voice assistant integration, comprehensive scheme explorer, and real-time price dashboard. Achieved Top 5 position in hackathon.",
      tech: ["React", "AI/ML", "Voice API", "Multi-language", "Dashboard"],
      github: "https://github.com/Varshabheemappa/grameen-vikas",
      features: [
        "AI-powered voice assistant",
        "Multilingual support",
        "Rural scheme explorer",
        "Real-time price tracking"
      ],
      category: "AI/ML Application"
    },
    {
      title: "FinanceFlow Dashboard",
      description: "Real-time financial analytics dashboard with comprehensive market data integration. Provides live market insights, portfolio tracking, and advanced data visualization for informed investment decisions.",
      tech: ["React", "Charts.js", "Financial APIs", "Real-time Data", "Analytics"],
      github: "https://github.com/prexel/Pro-analytics-platform",
      features: [
        "Live market data integration",
        "Portfolio performance tracking",
        "Advanced data visualization",
        "Real-time price alerts"
      ],
      category: "Financial Technology"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-background to-accent/5">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A showcase of innovative solutions built with modern technologies and best practices
            </p>
          </div>
          
          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="project-card group p-6 h-full flex flex-col"
              >
                {/* Project Header */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="outline" className="text-xs font-medium px-2 py-1">
                      {project.category}
                    </Badge>
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>
                
                {/* Features List */}
                <div className="mb-6 flex-grow">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-muted-foreground flex items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 mr-3 flex-shrink-0"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Tech Stack */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <Badge 
                        key={techIndex}
                        variant="secondary" 
                        className="text-xs px-2 py-1"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                {/* Project Links */}
                <div className="flex gap-3 mt-auto">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-accent/20 hover:border-accent/40 hover:bg-accent/5"
                    asChild
                  >
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <Github className="w-4 h-4" />
                      View Code
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          {/* View All Projects CTA */}
          <div className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              className="border-accent/20 hover:border-accent/40 hover:bg-accent/5 px-8 py-3"
              asChild
            >
              <a 
                href="https://github.com/Farhaansa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Github className="w-5 h-5" />
                View All Projects on GitHub
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
