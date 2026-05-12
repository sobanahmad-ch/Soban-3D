import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Send, CheckCircle2 } from "lucide-react";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <section className="py-24 md:py-32 px-4 bg-background relative border-t border-border/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Initialize <span className="text-gradient">Connection</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Open for new opportunities and challenging projects.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-5 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 space-y-8"
          >
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Contact Information</h3>
              <p className="text-muted-foreground text-sm">Reach out directly through any of these channels.</p>
            </div>
            
            <div className="space-y-4">
              <a href="mailto:hello@sobanahmad.dev" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group p-4 bg-card/30 border border-border/50 rounded-xl hover:border-primary/50">
                <Mail className="group-hover:scale-110 transition-transform" />
                <span className="font-mono text-sm">hello@sobanahmad.dev</span>
              </a>
              <a href="#" className="flex items-center gap-4 text-muted-foreground hover:text-white transition-colors group p-4 bg-card/30 border border-border/50 rounded-xl hover:border-border">
                <Github className="group-hover:scale-110 transition-transform" />
                <span className="font-mono text-sm">github.com/sobanahmad</span>
              </a>
              <a href="#" className="flex items-center gap-4 text-muted-foreground hover:text-[#0a66c2] transition-colors group p-4 bg-card/30 border border-border/50 rounded-xl hover:border-[#0a66c2]/50">
                <Linkedin className="group-hover:scale-110 transition-transform" />
                <span className="font-mono text-sm">linkedin.com/in/sobanahmad</span>
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-3"
          >
            <div className="bg-card/30 backdrop-blur-md border border-border/50 p-8 rounded-2xl">
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center h-full"
                >
                  <CheckCircle2 size={48} className="text-green-500 mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Transmission Received</h3>
                  <p className="text-muted-foreground">I'll get back to you as soon as possible.</p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 px-6 py-2 border border-border text-sm font-mono rounded hover:bg-muted transition-colors"
                  >
                    SEND ANOTHER
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-mono text-muted-foreground uppercase">Name</label>
                      <input 
                        id="name" 
                        required
                        className="w-full bg-background/50 border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" 
                        placeholder="Jane Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-mono text-muted-foreground uppercase">Email</label>
                      <input 
                        id="email" 
                        type="email" 
                        required
                        className="w-full bg-background/50 border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" 
                        placeholder="jane@example.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-mono text-muted-foreground uppercase">Message</label>
                    <textarea 
                      id="message" 
                      rows={5}
                      required
                      className="w-full bg-background/50 border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none" 
                      placeholder="Discussing a new project..."
                    />
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-4 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send size={18} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
      
      <div className="absolute bottom-4 left-0 right-0 text-center text-sm font-mono text-muted-foreground/50 pointer-events-none">
        © {new Date().getFullYear()} SOBAN AHMAD. ALL SYSTEMS OPERATIONAL.
      </div>
    </section>
  );
}