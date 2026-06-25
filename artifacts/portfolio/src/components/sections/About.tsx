import { motion } from "framer-motion";
import { Code2, Cpu, Globe } from "lucide-react";

export function About() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const highlights = [
    {
      icon: <Globe className="w-6 h-6 text-primary" />,
      title: "Web Experiences",
      desc: "Building highly interactive and responsive web applications.",
    },
    {
      icon: <Code2 className="w-6 h-6 text-primary" />,
      title: "Clean Architecture",
      desc: "Structuring codebases for maintainability and scale.",
    },
    {
      icon: <Cpu className="w-6 h-6 text-primary" />,
      title: "System Design",
      desc: "Architecting robust backend services and APIs.",
    },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-5xl mx-auto"
        >
          <motion.div variants={itemVariants} className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">About Me</h2>
            <div className="w-20 h-1 bg-primary rounded-full mb-8" />
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              I am a passionate Full Stack Developer dedicated to building scalable, user-centric 
              applications. With a strong foundation in modern web technologies, I bridge the gap 
              between exceptional user interfaces and robust backend systems. I obsess over developer 
              tools, clean architecture, and contributing to open source. When I'm not writing code, 
              I'm usually exploring new frameworks or optimizing performance bottlenecks.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="p-6 rounded-2xl bg-card border border-card-border hover:border-primary/50 transition-colors group"
              >
                <div className="mb-4 p-3 bg-primary/10 w-fit rounded-xl group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
