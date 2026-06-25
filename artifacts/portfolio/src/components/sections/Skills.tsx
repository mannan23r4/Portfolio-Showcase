import { motion } from "framer-motion";
import { 
  SiReact, SiTypescript, SiNodedotjs, SiPostgresql, 
  SiDocker, SiNextdotjs, SiTailwindcss, SiGit, SiGraphql
} from "react-icons/si";

export function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, type: "spring", stiffness: 200 },
    },
  };

  const skills = [
    { name: "React", icon: SiReact, color: "#61DAFB" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
    { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    { name: "GraphQL", icon: SiGraphql, color: "#E10098" },
    { name: "Docker", icon: SiDocker, color: "#2496ED" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    { name: "Git", icon: SiGit, color: "#F05032" },
  ];

  return (
    <section id="skills" className="py-24 bg-card/30 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Technical Arsenal</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Tools and technologies I use to build robust digital products.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
          >
            {skills.map((skill, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="flex flex-col items-center justify-center p-6 bg-background rounded-2xl border border-border hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-primary/20 group cursor-default"
              >
                <skill.icon 
                  className="w-12 h-12 mb-4 transition-colors duration-300 opacity-80 group-hover:opacity-100" 
                  style={{ color: skill.color }} 
                />
                <span className="font-medium text-sm text-foreground/80 group-hover:text-foreground">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
