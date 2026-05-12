import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const PROJECTS = [
  {
    title: "DevFlow",
    description: "A comprehensive developer productivity tool featuring task management, time tracking, and Git integration to streamline engineering workflows.",
    tags: ["React", "TypeScript", "Node.js", "Tailwind"],
    color: "from-blue-500/20 to-cyan-500/20",
    border: "group-hover:border-blue-500/50"
  },
  {
    title: "NeoShop",
    description: "A modern, headless e-commerce platform delivering sub-second page loads, real-time inventory, and a fluid checkout experience.",
    tags: ["Next.js", "GraphQL", "Stripe", "Framer Motion"],
    color: "from-violet-500/20 to-purple-500/20",
    border: "group-hover:border-violet-500/50"
  },
  {
    title: "Pulse",
    description: "Real-time analytics dashboard rendering millions of data points smoothly using WebGL and advanced charting libraries.",
    tags: ["React", "Three.js", "WebSockets", "D3.js"],
    color: "from-emerald-500/20 to-teal-500/20",
    border: "group-hover:border-emerald-500/50"
  },
  {
    title: "Artisan",
    description: "Interactive 3D product configurator allowing users to customize materials, colors, and components in real-time.",
    tags: ["React Three Fiber", "Zustand", "TypeScript", "GLSL"],
    color: "from-orange-500/20 to-amber-500/20",
    border: "group-hover:border-orange-500/50"
  }
];

export function Projects() {
  return (
    <section className="py-24 md:py-32 px-4 bg-background border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Selected <span className="text-primary">Works</span>
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative bg-card/30 backdrop-blur-sm border border-border/50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 ${project.border} overflow-hidden`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-display font-bold text-white group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-3 text-muted-foreground">
                    <a href="#" className="hover:text-white transition-colors" aria-label="Github Repo">
                      <Github size={20} />
                    </a>
                    <a href="#" className="hover:text-white transition-colors" aria-label="Live Site">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-8 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span 
                      key={tag} 
                      className="px-3 py-1 bg-background/50 border border-border rounded-full text-xs font-mono text-muted-foreground group-hover:border-primary/30 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}