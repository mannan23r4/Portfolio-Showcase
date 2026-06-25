import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">Let's build something.</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              I'm currently open to new opportunities. Whether you have a question or just want to say hi,
              my inbox is always open.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
              <div className="space-y-6 mb-10">
                <a
                  href="mailto:mannan23r4@gmail.com"
                  className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
                  data-testid="link-email"
                >
                  <div className="p-3 bg-secondary rounded-xl group-hover:bg-primary/10 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="text-lg">mannan23r4@gmail.com</span>
                </a>
                <a
                  href="https://github.com/mannan23r4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
                  data-testid="link-github"
                >
                  <div className="p-3 bg-secondary rounded-xl group-hover:bg-primary/10 transition-colors">
                    <Github className="w-5 h-5" />
                  </div>
                  <span className="text-lg">github.com/mannan23r4</span>
                </a>
                <a
                  href="https://linkedin.com/in/mannan23r4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
                  data-testid="link-linkedin"
                >
                  <div className="p-3 bg-secondary rounded-xl group-hover:bg-primary/10 transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <span className="text-lg">linkedin.com/in/mannan23r4</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-card p-8 rounded-3xl border border-card-border"
            >
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="name" className="text-sm font-medium mb-2 block text-muted-foreground">Name</label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    className="bg-background border-border focus-visible:ring-primary h-12"
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium mb-2 block text-muted-foreground">Email</label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    className="bg-background border-border focus-visible:ring-primary h-12"
                    data-testid="input-email"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="text-sm font-medium mb-2 block text-muted-foreground">Message</label>
                  <Textarea
                    id="message"
                    placeholder="Tell me about your project..."
                    className="bg-background border-border focus-visible:ring-primary min-h-[120px] resize-none"
                    data-testid="input-message"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full h-12 text-base font-medium mt-4 bg-primary text-primary-foreground hover:bg-primary/90"
                  data-testid="button-submit"
                >
                  Send Message
                  <Send className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
