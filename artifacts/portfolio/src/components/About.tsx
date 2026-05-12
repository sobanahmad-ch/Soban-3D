import { motion } from "framer-motion";
import { Terminal, Code2, Cpu } from "lucide-react";

export function About() {
  return (
    <section className="py-24 md:py-32 px-4 md:px-8 bg-background relative z-10 border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-foreground">
              Engineering <span className="text-primary">Reality</span>
            </h2>
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                I am a passionate frontend and full-stack developer specializing in React and modern JavaScript. I view code not just as instructions, but as a medium for crafting interactive, performant web applications.
              </p>
              <p>
                My focus is on the intersection of robust engineering and stunning visual design. Whether it's complex state management, seamless animations, or integrating 3D experiences, I build systems that scale and inspire.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div>
                <div className="text-4xl font-display font-bold text-white mb-2">5+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider font-mono">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-white mb-2">50+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider font-mono">Projects Delivered</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 blur-3xl rounded-full" />
            <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-xl p-8 shadow-2xl">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    <Terminal size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-medium text-xl mb-2">Clean Code</h3>
                    <p className="text-muted-foreground text-sm">Maintainable, strongly-typed architectures built for the long term.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/10 rounded-lg text-accent">
                    <Code2 size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-medium text-xl mb-2">Modern Stack</h3>
                    <p className="text-muted-foreground text-sm">Expertise in React, Next.js, and the broader JavaScript ecosystem.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500">
                    <Cpu size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-medium text-xl mb-2">Performance Focus</h3>
                    <p className="text-muted-foreground text-sm">Optimized rendering, efficient bundles, and smooth 60fps animations.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}