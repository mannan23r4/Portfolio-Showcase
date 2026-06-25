import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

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

  const education = [
    {
      degree: "B.Sc. in Information Technology",
      institution: "DRT'S A.E. Kalsekar Degree College, Mumbai",
      period: "2023 — April 2026",
      detail: "CGPA: 6.7 / 10",
      coursework: "DBMS, Web Development, Software Engineering, Computer Networks",
    },
    {
      degree: "HSC (Higher Secondary Certificate)",
      institution: "Queen Mary's High School & Jr. College",
      period: "2021 — 2023",
      detail: "Result: 57%",
      coursework: "",
    },
    {
      degree: "SSC (Secondary School Certificate)",
      institution: "Queen Mary's High School",
      period: "Completed 2021",
      detail: "Result: 87%",
      coursework: "",
    },
  ];

  return (
    <section id="experience" className="py-24 bg-card/30 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">Education</h2>
            <div className="w-20 h-1 bg-primary rounded-full mb-8" />
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12"
          >
            {education.map((edu, idx) => (
              <motion.div key={idx} variants={itemVariants} className="relative">
                <div className="md:grid md:grid-cols-4 md:gap-8 items-start">
                  <div className="mb-4 md:mb-0 md:col-span-1 md:text-right mt-1">
                    <span className="text-sm font-mono text-muted-foreground whitespace-nowrap">
                      {edu.period}
                    </span>
                  </div>

                  <div className="md:col-span-3 relative">
                    <div className="hidden md:flex absolute left-[-2rem] top-1.5 w-8 h-8 items-center justify-center rounded-full bg-primary/10 border border-primary/30 z-10">
                      <GraduationCap className="w-4 h-4 text-primary" />
                    </div>
                    {idx < education.length - 1 && (
                      <div className="hidden md:block absolute left-[-1.1rem] top-9 bottom-[-3rem] w-px bg-border -z-10" />
                    )}

                    <h3 className="text-xl font-bold font-display text-foreground">{edu.degree}</h3>
                    <h4 className="text-primary font-medium mb-2">{edu.institution}</h4>
                    <p className="text-sm font-mono text-foreground/70 mb-2">{edu.detail}</p>
                    {edu.coursework && (
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        <span className="text-foreground/60 font-medium">Relevant Coursework: </span>
                        {edu.coursework}
                      </p>
                    )}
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
