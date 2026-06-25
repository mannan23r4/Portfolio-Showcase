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
    { name: "Vue.js", icon: SiVuedotjs, color: "#42B883" },
    { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
    { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
    { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3" },
    { name: "PHP", icon: SiPhp, color: "#777BB4" },
    { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
    { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    { name: "Git", icon: SiGit, color: "#F05032" },
    { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
    { name: "Postman", icon: SiPostman, color: "#FF6C37" },
  ];

  const categories = [
    { label: "Frontend", skills: ["Vue.js", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Responsive Design"] },
    { label: "Backend", skills: ["PHP", "Laravel"] },
    { label: "Database", skills: ["MySQL"] },
    { label: "Tools", skills: ["Git", "GitHub", "Postman"] },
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
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
          >
            {skills.map((skill, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="flex flex-col items-center justify-center p-5 bg-background rounded-2xl border border-border hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-primary/20 group cursor-default"
              >
                <skill.icon
                  className="w-10 h-10 mb-3 transition-colors duration-300 opacity-80 group-hover:opacity-100"
                  style={{ color: skill.color }}
                />
                <span className="font-medium text-xs text-foreground/80 group-hover:text-foreground text-center">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-14 flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <div key={cat.label} className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/40 border border-border text-sm">
                <span className="text-primary font-semibold">{cat.label}:</span>
                <span className="text-muted-foreground">{cat.skills.join(", ")}</span>
              </div>
            ))}
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/40 border border-border text-sm">
              <span className="text-primary font-semibold">AI & Productivity:</span>
              <span className="text-muted-foreground">Prompt Engineering, AI-assisted Dev</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
