import { motion } from "framer-motion";
import { Bot, Code2, Globe } from "lucide-react";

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
      title: "Full Stack Development",
      desc: "Building responsive frontends with Vue.js and solid backends with PHP & Laravel.",
    },
    {
      icon: <Code2 className="w-6 h-6 text-primary" />,
      title: "Clean Architecture",
      desc: "Writing maintainable, well-structured code backed by REST API design principles.",
    },
    {
      icon: <Bot className="w-6 h-6 text-primary" />,
      title: "AI-Powered Workflows",
      desc: "Leveraging prompt engineering and AI tools for rapid prototyping and debugging.",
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
              I'm a motivated B.Sc. IT graduate from Mumbai with a passion for building full stack web
              applications that are fast, scalable, and genuinely useful. I work across the entire
              stack — crafting responsive interfaces with Vue.js and Bootstrap on the frontend, and
              building reliable APIs and data models with PHP, Laravel, and MySQL on the backend.
              I'm also deeply interested in AI-assisted development workflows, using prompt engineering
              and AI tools to accelerate prototyping and debugging. I'm actively seeking a Full Stack
              Developer role where I can grow, contribute, and keep pushing my craft forward.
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
