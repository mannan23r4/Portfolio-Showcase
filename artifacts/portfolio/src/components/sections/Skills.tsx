import { motion } from "framer-motion";
import {
  SiVuedotjs,
  SiJavascript,
  SiPhp,
  SiLaravel,
  SiMysql,
  SiHtml5,
  SiBootstrap,
  SiGit,
  SiPostman,
  SiGithub,
} from "react-icons/si";
import { SolarSystem } from "@/components/sections/SolarSystem";

const skills = [
  { name: "Vue.js",      icon: SiVuedotjs,    color: "#42B883", category: "Frontend" },
  { name: "JavaScript",  icon: SiJavascript,  color: "#F7DF1E", category: "Frontend" },
  { name: "HTML5",       icon: SiHtml5,       color: "#E34F26", category: "Frontend" },
  { name: "Bootstrap",   icon: SiBootstrap,   color: "#7952B3", category: "Frontend" },
  { name: "PHP",         icon: SiPhp,         color: "#777BB4", category: "Backend" },
  { name: "Laravel",     icon: SiLaravel,     color: "#FF2D20", category: "Backend" },
  { name: "MySQL",       icon: SiMysql,       color: "#4479A1", category: "Database" },
  { name: "Git",         icon: SiGit,         color: "#F05032", category: "Tools" },
  { name: "GitHub",      icon: SiGithub,      color: "#8B5CF6", category: "Tools" },
  { name: "Postman",     icon: SiPostman,     color: "#FF6C37", category: "Tools" },
];

const categoryColors: Record<string, string> = {
  Frontend: "text-cyan-400 border-cyan-400/30 bg-cyan-400/5",
  Backend:  "text-rose-400 border-rose-400/30 bg-rose-400/5",
  Database: "text-blue-400 border-blue-400/30 bg-blue-400/5",
  Tools:    "text-violet-400 border-violet-400/30 bg-violet-400/5",
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.45, type: "spring", stiffness: 220 } },
};

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-card/30 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-4 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-3">Technical Arsenal</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
              A solar system of skills — each orbiting planet is a technology I work with.
              Drag to explore, scroll to zoom.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <SolarSystem />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3"
          >
            {skills.map((skill) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                className="flex flex-col items-center gap-2 p-4 bg-background rounded-2xl border border-border hover:border-primary/40 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10 group cursor-default"
                data-testid={`skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
              >
                <skill.icon
                  className="w-8 h-8 opacity-80 group-hover:opacity-100 transition-opacity"
                  style={{ color: skill.color }}
                />
                <span className="text-xs font-medium text-foreground/75 group-hover:text-foreground text-center leading-tight">
                  {skill.name}
                </span>
                <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${categoryColors[skill.category]}`}>
                  {skill.category}
                </span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 flex flex-wrap justify-center gap-2"
          >
            <span className="px-3 py-1.5 rounded-full text-xs bg-secondary/50 border border-border text-muted-foreground">
              <span className="text-primary font-semibold">AI & Productivity:</span> Prompt Engineering · AI-assisted Development · AI Debugging
            </span>
            <span className="px-3 py-1.5 rounded-full text-xs bg-secondary/50 border border-border text-muted-foreground">
              <span className="text-primary font-semibold">Other:</span> REST API Design · Authentication Systems · Responsive Web Design
            </span>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
