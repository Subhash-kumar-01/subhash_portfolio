import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Send, Github, Linkedin, Mail, MapPin, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    toast({
      title: "Message Sent!",
      description: "Thanks for reaching out. I'll get back to you soon.",
    });

    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  const socialLinks = [
    { name: 'GitHub', icon: Github, href: 'https://github.com/Subhash-kumar-01', color: 'primary' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/subhash-kumar-0588a91ab/', color: 'secondary' },
    { name: 'Email', icon: Mail, href: 'mailto:subhashthakur1436@gmail.com', color: 'accent' },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 mb-4 text-sm font-mono text-neon-green 
                         bg-neon-green/10 rounded-full border border-neon-green/30">
            Get in Touch
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-foreground">Let's </span>
            <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ready to transform your cloud infrastructure? Let's discuss your project.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border 
                           focus:border-primary focus:ring-2 focus:ring-primary/20 
                           outline-none transition-all text-foreground placeholder:text-muted-foreground"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border 
                           focus:border-primary focus:ring-2 focus:ring-primary/20 
                           outline-none transition-all text-foreground placeholder:text-muted-foreground"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border 
                           focus:border-primary focus:ring-2 focus:ring-primary/20 
                           outline-none transition-all resize-none text-foreground placeholder:text-muted-foreground"
                  placeholder="Tell me about your project..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-xl font-display font-semibold text-lg
                         bg-primary text-primary-foreground 
                         shadow-[0_0_30px_hsl(var(--primary)/0.4)] 
                         hover:shadow-[0_0_50px_hsl(var(--primary)/0.6)]
                         disabled:opacity-50 disabled:cursor-not-allowed
                         transition-all duration-300 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="space-y-8"
          >
            <div className="glass-card p-8">
              <h3 className="font-display text-2xl font-semibold mb-6">Contact Information</h3>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <MapPin className="text-primary" size={24} />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Location</p>
                    <p className="text-foreground font-medium">Greater Noida, India</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <Mail className="text-secondary" size={24} />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Email</p>
                    <p className="text-foreground font-medium">subhashthakur1436@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-8">
              <h3 className="font-display text-xl font-semibold mb-4">Connect With Me</h3>
              <div className="flex gap-4">
                {socialLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className={`
                      w-14 h-14 rounded-xl flex items-center justify-center
                      transition-all duration-300 border
                      ${link.color === 'primary' ? 'bg-primary/10 border-primary/30 text-primary hover:shadow-[0_0_20px_hsl(var(--primary)/0.4)]' : ''}
                      ${link.color === 'secondary' ? 'bg-secondary/10 border-secondary/30 text-secondary hover:shadow-[0_0_20px_hsl(var(--secondary)/0.4)]' : ''}
                      ${link.color === 'accent' ? 'bg-accent/10 border-accent/30 text-accent hover:shadow-[0_0_20px_hsl(var(--accent)/0.4)]' : ''}
                    `}
                  >
                    <link.icon size={24} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Resume Download */}
            <motion.a
              href="/resume.pdf"
              download
              whileHover={{ scale: 1.02 }}
              className="glass-card p-6 flex items-center gap-4 group cursor-pointer
                         border border-neon-green/20 hover:border-neon-green/50
                         hover:shadow-[0_0_30px_hsl(var(--neon-green)/0.3)]
                         transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-neon-green/10 flex items-center justify-center
                              group-hover:bg-neon-green/20 transition-colors">
                <Download className="text-neon-green" size={24} />
              </div>
              <div>
                <h4 className="font-display font-semibold text-foreground">Download Resume</h4>
                <p className="text-muted-foreground text-sm">
                  Get my complete professional profile
                </p>
              </div>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
