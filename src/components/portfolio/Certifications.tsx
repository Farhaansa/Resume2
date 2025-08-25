import { Award, BookOpen, ExternalLink, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const Certifications = () => {
  const certifications = [
    {
      title: "Introduction to Artificial Intelligence",
      issuer: "Infosys Springboard",
      date: "October 2024",
      type: "Certification",
      description: "Comprehensive course covering AI fundamentals, machine learning concepts, and practical applications in modern software development.",
      link: "https://drive.google.com/file/d/1kNfGPf65qtZg273oiAEix5As18Fp2pN2/view?usp=sharing",
      icon: Award,
      color: "bg-blue-500/10 text-blue-600 border-blue-200"
    },
    {
      title: "Basics of Business Communication",
      issuer: "Infosys Springboard",
      date: "June 2024",
      type: "Certification",
      description: "Professional communication skills, client interaction best practices, and effective business correspondence techniques.",
      link: "https://drive.google.com/file/d/128Mj396umzm6SsRxx_6Hr-IZQVzXwJ_2/view?usp=sharing",
      icon: BookOpen,
      color: "bg-green-500/10 text-green-600 border-green-200"
    },
    {
      title: "Automated Question Paper Generator",
      issuer: "IJRCCE Journal",
      date: "December 2024",
      type: "Publication",
      description: "Research publication detailing the development of an intelligent system for automated question paper generation using AI algorithms.",
      link: "https://drive.google.com/file/d/1g9V-PV6hd5NcETIDEcrxx20M8p1lb7pV/view?usp=sharing",
      icon: FileText,
      color: "bg-purple-500/10 text-purple-600 border-purple-200"
    }
  ];

  return (
    <section id="certifications" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Certifications & <span className="gradient-text">Publications</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Continuous learning and knowledge sharing through professional development and research
            </p>
          </div>
          
          {/* Timeline Layout */}
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-accent/50 via-accent/30 to-transparent"></div>
            
            <div className="space-y-12">
              {certifications.map((cert, index) => {
                const Icon = cert.icon;
                const isEven = index % 2 === 0;
                
                return (
                  <div key={index} className="relative flex items-center">
                    {/* Timeline dot */}
                    <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-background shadow-lg z-10"></div>
                    
                    {/* Content */}
                    <div className={`w-full md:w-5/12 ${isEven ? 'md:pr-12' : 'md:pl-12 md:ml-auto'}`}>
                      <div className="group p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-accent/30 transition-all duration-300 hover:transform hover:scale-105">
                        {/* Header */}
                        <div className="flex items-start gap-4 mb-4">
                          <div className={`p-3 rounded-lg ${cert.color} flex-shrink-0`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          
                          <div className="flex-grow">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="px-2 py-1 text-xs font-medium bg-accent/10 text-accent rounded-md">
                                {cert.type}
                              </span>
                              <span className="text-sm text-muted-foreground">{cert.date}</span>
                            </div>
                            
                            <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-accent transition-colors">
                              {cert.title}
                            </h3>
                            
                            <p className="text-sm text-accent font-medium mb-3">
                              {cert.issuer}
                            </p>
                          </div>
                        </div>
                        
                        {/* Description */}
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                          {cert.description}
                        </p>
                        
                        {/* View Certificate Button */}
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full border-accent/20 hover:border-accent/40 hover:bg-accent/5"
                          asChild
                        >
                          <a 
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2"
                          >
                            <ExternalLink className="w-4 h-4" />
                            View {cert.type}
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Professional Development Note */}
          <div className="mt-16 text-center">
            <div className="max-w-2xl mx-auto p-6 rounded-xl bg-accent/5 border border-accent/20">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Commitment to Continuous Learning
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                I believe in staying current with emerging technologies and industry best practices. 
                These certifications and publications represent my dedication to professional growth 
                and knowledge sharing within the developer community.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;