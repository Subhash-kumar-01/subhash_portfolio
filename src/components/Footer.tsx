import { motion } from 'framer-motion';
import { Terminal, Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 px-4 border-t border-border/50">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.a
            href="#hero"
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative">
              <Terminal className="w-6 h-6 text-primary" />
              <div className="absolute inset-0 blur-lg bg-primary/30 group-hover:bg-primary/50 transition-all" />
            </div>
            <span className="font-display font-bold text-sm tracking-wider">
              <span className="text-primary"> Subhash </span>
              <span className="text-foreground">Kumar </span>
            </span>
          </motion.a>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {[
                { icon: Github, href: 'https://github.com/Subhash-kumar-01' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/subhash-kumar-0588a91ab/' },
              { icon: Mail, href: 'mailto:subhashthakur1436@gmail.com' },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center
                         text-muted-foreground hover:text-primary hover:bg-primary/10
                         transition-all duration-300"
              >
                <social.icon size={18} />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-muted-foreground text-sm flex items-center gap-1">
            © {currentYear} Made with <Heart size={14} className="text-red-500" /> by Subhash Kumar
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
