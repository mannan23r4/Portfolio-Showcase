import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  const projects = [
    {
      title: "Nexus Analytics",
      description: "A high-performance real-time analytics dashboard for e-commerce platforms. Processes millions of events with sub-second latency.",
      tags: ["React", "TypeScript", "Node.js", "ClickHouse", "WebSockets"],
      github: "#",
      live: "#",
      color: "from-cyan-500 to-blue-500",
    },
    {
      title: "Aura CMS",
      description: "A headless content management system designed for editorial speed and developer flexibility. Features a rich block-based editor.",
      tags: ["Next.js", "PostgreSQL", "Prisma", "Tailwind CSS"],
      github: "#",
      live: "#",
      color: "from-indigo-500 to-purple-500",
    },
    {
      title: "SyncFlow",
      description: "Automated workflow orchestration tool for microservices. Allows teams to build complex pipelines visually.",
      tags: ["Vue", "Go", "Redis", "Docker", "Kubernetes"],
      github: "#",
      live: "#",
      color: "from-teal-400 to-emerald-500",
    },
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">Featured Work</h2>
            <div className="w-20 h-1 bg-primary rounded-full mb-8" />
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-12"
          >
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="group relative rounded-3xl overflow-hidden bg-card border border-card-border hover:border-primary/30 transition-colors"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br opacity-5 blur-[80px] rounded-full group-hover:opacity-20 transition-opacity duration-500" />
                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 blur-[100px] transition-opacity duration-500`} />
                
                <div className="p-8 md:p-10 relative z-10">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-4 font-display group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <Button size="icon" variant="outline" asChild className="rounded-full bg-background/50 backdrop-blur hover:bg-primary hover:text-primary-foreground hover:border-primary">
                        <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Repository">
                          <Github className="w-4 h-4" />
                        </a>
                      </Button>
                      <Button size="icon" variant="outline" asChild className="rounded-full bg-background/50 backdrop-blur hover:bg-primary hover:text-primary-foreground hover:border-primary">
                        <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </Button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-8">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 text-sm font-mono rounded-md bg-secondary/50 text-secondary-foreground border border-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
