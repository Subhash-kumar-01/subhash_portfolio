import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Code, Package, TestTube, Rocket, Activity, CheckCircle2 } from 'lucide-react';

const pipelineStages = [
  { name: 'Code', icon: Code, color: 'primary', log: 'git push origin main' },
  { name: 'Build', icon: Package, color: 'secondary', log: 'docker build -t app:latest .' },
  { name: 'Test', icon: TestTube, color: 'accent', log: 'npm run test:coverage' },
  { name: 'Deploy', icon: Rocket, color: 'neon-purple', log: 'kubectl apply -f deploy.yaml' },
  { name: 'Monitor', icon: Activity, color: 'neon-green', log: 'prometheus --health-check' },
];

const PipelineSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeStage, setActiveStage] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    if (!isInView) return;

    const interval = setInterval(() => {
      setActiveStage((prev) => {
        const next = (prev + 1) % pipelineStages.length;
        setLogs((prevLogs) => {
          const newLogs = [...prevLogs, `[${pipelineStages[prev].name.toUpperCase()}] ${pipelineStages[prev].log}`];
          return newLogs.slice(-5);
        });
        return next;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isInView]);

  const getColorClass = (color: string, type: 'text' | 'bg' | 'border' | 'shadow') => {
    const colorMap: Record<string, Record<string, string>> = {
      primary: {
        text: 'text-primary',
        bg: 'bg-primary',
        border: 'border-primary',
        shadow: 'shadow-[0_0_30px_hsl(var(--primary)/0.5)]',
      },
      secondary: {
        text: 'text-secondary',
        bg: 'bg-secondary',
        border: 'border-secondary',
        shadow: 'shadow-[0_0_30px_hsl(var(--secondary)/0.5)]',
      },
      accent: {
        text: 'text-accent',
        bg: 'bg-accent',
        border: 'border-accent',
        shadow: 'shadow-[0_0_30px_hsl(var(--accent)/0.5)]',
      },
      'neon-purple': {
        text: 'text-neon-purple',
        bg: 'bg-neon-purple',
        border: 'border-neon-purple',
        shadow: 'shadow-[0_0_30px_hsl(var(--neon-purple)/0.5)]',
      },
      'neon-green': {
        text: 'text-neon-green',
        bg: 'bg-neon-green',
        border: 'border-neon-green',
        shadow: 'shadow-[0_0_30px_hsl(var(--neon-green)/0.5)]',
      },
    };
    return colorMap[color]?.[type] || colorMap.primary[type];
  };

  return (
    <section id="pipeline" className="relative py-24 md:py-32 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 mb-4 text-sm font-mono text-neon-purple 
                         bg-neon-purple/10 rounded-full border border-neon-purple/30">
            DevOps
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-foreground">CI/CD </span>
            <span className="gradient-text">Pipeline</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Automated workflows from code commit to production deployment
          </p>
        </motion.div>

        {/* Pipeline Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glass-card p-8 mb-8"
        >
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-0">
            {pipelineStages.map((stage, index) => (
              <div key={stage.name} className="flex items-center">
                {/* Stage Node */}
                <motion.div
                  animate={{
                    scale: activeStage === index ? 1.1 : 1,
                    opacity: activeStage >= index ? 1 : 0.5,
                  }}
                  className="relative"
                >
                  <div
                    className={`
                      w-16 h-16 md:w-20 md:h-20 rounded-2xl flex flex-col items-center justify-center
                      transition-all duration-500 border-2
                      ${activeStage >= index 
                        ? `${getColorClass(stage.color, 'border')} ${getColorClass(stage.color, 'bg')}/10 ${activeStage === index ? getColorClass(stage.color, 'shadow') : ''}`
                        : 'border-border bg-muted/20'
                      }
                    `}
                  >
                    <stage.icon 
                      className={`w-6 h-6 md:w-8 md:h-8 ${activeStage >= index ? getColorClass(stage.color, 'text') : 'text-muted-foreground'}`} 
                    />
                    {activeStage > index && (
                      <CheckCircle2 className="absolute -top-1 -right-1 w-5 h-5 text-accent" />
                    )}
                  </div>
                  <p className={`text-xs md:text-sm font-medium text-center mt-2 ${activeStage >= index ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {stage.name}
                  </p>
                </motion.div>

                {/* Connector */}
                {index < pipelineStages.length - 1 && (
                  <div className="hidden md:flex items-center mx-4">
                    <motion.div
                      className="h-0.5 w-12 lg:w-20 relative overflow-hidden"
                      style={{ background: 'hsl(var(--border))' }}
                    >
                      <motion.div
                        animate={{
                          x: activeStage > index ? '100%' : activeStage === index ? ['0%', '100%'] : '-100%',
                        }}
                        transition={{
                          duration: activeStage === index ? 2 : 0.5,
                          ease: 'linear',
                          repeat: activeStage === index ? Infinity : 0,
                        }}
                        className={`absolute inset-0 ${getColorClass(stage.color, 'bg')}`}
                      />
                    </motion.div>
                    <div className={`w-0 h-0 border-l-8 border-y-4 border-y-transparent ${activeStage > index ? getColorClass(pipelineStages[index + 1].color, 'border') : 'border-l-border'}`} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Live Logs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="terminal rounded-xl overflow-hidden"
        >
          <div className="flex items-center gap-2 px-4 py-3 bg-card/50 border-b border-border/50">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="ml-4 text-xs text-muted-foreground font-mono">pipeline-logs</span>
            <div className="ml-auto flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-xs text-accent font-mono">LIVE</span>
            </div>
          </div>
          <div className="p-4 h-40 overflow-hidden font-mono text-sm">
            {logs.map((log, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-muted-foreground mb-1"
              >
                <span className="text-accent">&gt;</span> {log}
              </motion.div>
            ))}
            <div className="flex items-center text-foreground">
              <span className="text-accent mr-2">&gt;</span>
              <span className="w-2 h-4 bg-primary animate-pulse" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PipelineSection;
