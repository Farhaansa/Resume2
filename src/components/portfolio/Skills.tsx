import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: "🎨",
      skills: [
        "React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", 
        "CSS/SCSS", "Responsive Design", "Framer Motion"
      ]
    },
    {
      title: "Backend",
      icon: "⚙️",
      skills: [
        "Node.js", "Express.js", "RESTful APIs", "GraphQL", "Microservices"
      ]
    },
    {
      title: "Database",
      icon: "🗄️",
      skills: [
        "PostgreSQL", "MongoDB", "Database Design", "Query Optimization"
      ]
    },
    {
      title: "Languages",
      icon: "💻",
      skills: [
        "JavaScript", "TypeScript", "Python", "Java", "SQL"
      ]
    },
    {
      title: "Tools & DevOps",
      icon: "🛠️",
      skills: [
        "Git/GitHub", "VS Code", "Docker", "CI/CD", "Jest", "Webpack/Vite", 
        "AWS/Cloud", "Linux"
      ]
    },
    {
      title: "Soft Skills",
      icon: "🤝",
      skills: [
        "Team Leadership", "Client Communication", "Problem Solving", 
        "Mentoring", "Project Management", "Code Review", "Agile/Scrum"
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Skills & <span className="gradient-text">Expertise</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A comprehensive toolkit for building modern, scalable web applications
            </p>
          </div>
          
          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <div 
                key={index}
                className="group p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-accent/30 transition-all duration-300 hover:transform hover:scale-105"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="text-2xl">{category.icon}</div>
                  <h3 className="text-xl font-semibold text-foreground">{category.title}</h3>
                </div>
                
                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge 
                      key={skillIndex}
                      variant="secondary"
                      className="skill-badge text-xs px-3 py-1 font-medium"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          {/* Proficiency Highlights */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                <span className="text-2xl">⚡</span>
              </div>
              <h4 className="text-lg font-semibold mb-2">Full Stack</h4>
              <p className="text-muted-foreground text-sm">
                End-to-end development from concept to deployment
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                <span className="text-2xl">🤖</span>
              </div>
              <h4 className="text-lg font-semibold mb-2">AI Integration</h4>
              <p className="text-muted-foreground text-sm">
                Incorporating AI and machine learning into web applications
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                <span className="text-2xl">🎯</span>
              </div>
              <h4 className="text-lg font-semibold mb-2">Performance</h4>
              <p className="text-muted-foreground text-sm">
                Optimized, scalable solutions with 99.9% uptime
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;