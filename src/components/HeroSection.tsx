import { motion } from 'framer-motion';
import { Cloud, Server, Database, GitBranch, ArrowDown } from 'lucide-react';
import TerminalWindow from './Terminal';

const FloatingIcon = ({ 
  icon: Icon, 
  className, 
  delay = 0,
  size = 32,
}: { 
  icon: React.ElementType; 
  className?: string;
  delay?: number;
  size?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay, duration: 0.6, type: 'spring' }}
    className={`absolute ${className}`}
  >
    <motion.div
      animate={{ 
        y: [0, -15, 0],
        rotateY: [0, 180, 360],
      }}
      transition={{ 
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: delay * 2,
      }}
      className="relative"
    >
      <Icon size={size} className="text-primary/60" />
      <div 
        className="absolute inset-0 blur-xl"
        style={{
          background: 'radial-gradient(circle, hsl(var(--primary) / 0.3), transparent)',
        }}
      />
    </motion.div>
  </motion.div>
);

const HeroSection = () => {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden"
    >
      {/* Floating 3D Icons */}
      <FloatingIcon icon={Cloud} className="top-1/4 left-[10%] md:left-[15%]" delay={0.2} size={48} />
      <FloatingIcon icon={Server} className="top-1/3 right-[10%] md:right-[15%]" delay={0.4} size={40} />
      <FloatingIcon icon={Database} className="bottom-1/3 left-[15%] md:left-[20%]" delay={0.6} size={36} />
      <FloatingIcon icon={GitBranch} className="bottom-1/4 right-[15%] md:right-[20%]" delay={0.8} size={44} />

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Subtitle */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 rounded-full text-sm font-mono tracking-wider
                         bg-primary/10 text-primary border border-primary/30
                         shadow-[0_0_20px_hsl(var(--primary)/0.2)]">
            Welcome to Subhash World
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
        >
          <span className="gradient-text">Cloud Automation</span>
          <br />
          <span className="text-foreground">AWS</span>
          <span className="text-muted-foreground"> | </span>
          <span className="text-secondary">DevOps</span>
          <span className="text-muted-foreground"> | </span>
          <span className="neon-text-green">AI Engineer</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
        >
          Building scalable cloud infrastructure, automating deployments, and 
          integrating AI to create next-generation systems.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a
            href="#projects"
            className="group px-8 py-4 rounded-xl font-display font-semibold text-lg
                     bg-primary text-primary-foreground 
                     shadow-[0_0_30px_hsl(var(--primary)/0.4)] 
                     hover:shadow-[0_0_50px_hsl(var(--primary)/0.6)]
                     transition-all duration-300 transform hover:scale-105"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="group px-8 py-4 rounded-xl font-display font-semibold text-lg
                     border-2 border-secondary text-secondary
                     hover:bg-secondary hover:text-secondary-foreground
                     shadow-[0_0_20px_hsl(var(--secondary)/0.3)]
                     hover:shadow-[0_0_40px_hsl(var(--secondary)/0.5)]
                     transition-all duration-300 transform hover:scale-105"
          >
            Hire Me
          </a>
        </motion.div>

        {/* Terminal Preview */}
        <TerminalWindow />
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
          <ArrowDown size={20} className="text-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
