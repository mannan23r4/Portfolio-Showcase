import { motion } from "framer-motion";

export function Experience() {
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const experiences = [
    {
      role: "Senior Full Stack Engineer",
      company: "Stellar Systems",
      period: "2021 — Present",
      description: "Lead architect for core microservices. Mentored junior engineers, migrated legacy monolith to modular services, and improved API response times by 40%.",
    },
    {
      role: "Full Stack Developer",
      company: "Quantum Dynamics",
      period: "2018 — 2021",
      description: "Developed highly interactive SPA dashboards using React. Built and maintained RESTful APIs in Node.js serving 10M+ daily requests.",
    },
    {
      role: "Frontend Engineer",
      company: "Nova Web Agency",
      period: "2016 — 2018",
      description: "Created responsive, pixel-perfect user interfaces for high-profile clients. Collaborated closely with design teams to establish design systems.",
    },
  ];

  return (
    <section id="experience" className="py-24 bg-card/30 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">Experience</h2>
            <div className="w-20 h-1 bg-primary rounded-full mb-8" />
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12"
          >
            {experiences.map((exp, idx) => (
              <motion.div key={idx} variants={itemVariants} className="relative pl-8 md:pl-0">
                <div className="md:grid md:grid-cols-4 md:gap-8 items-start">
                  <div className="mb-4 md:mb-0 md:col-span-1 md:text-right mt-1">
                    <span className="text-sm font-mono text-muted-foreground whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>
                  
                  <div className="md:col-span-3 relative">
                    <div className="hidden md:block absolute left-[-2rem] top-2 w-3 h-3 rounded-full bg-primary ring-4 ring-background z-10" />
                    <div className="hidden md:block absolute left-[-1.65rem] top-5 bottom-[-3rem] w-px bg-border -z-10" />
                    
                    <h3 className="text-xl font-bold font-display text-foreground">{exp.role}</h3>
                    <h4 className="text-primary font-medium mb-4">{exp.company}</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>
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
