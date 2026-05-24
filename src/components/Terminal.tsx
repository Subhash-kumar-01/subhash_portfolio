import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const commands = [
  { command: 'terraform init', delay: 0 },
  { command: 'terraform plan', delay: 1500 },
  { command: 'terraform apply -auto-approve', delay: 3000 },
  { command: 'docker build -t cloud-app:latest .', delay: 5000 },
  { command: 'kubectl apply -f deployment.yaml', delay: 7000 },
  { command: 'aws eks update-kubeconfig --name prod-cluster', delay: 9000 },
];

const outputs = [
  '✓ Initializing provider plugins...',
  '✓ Creating EC2 instances...',
  '✓ Configuring VPC and subnets...',
  '✓ Building Docker image...',
  '✓ Deploying to Kubernetes...',
  '✓ All systems operational!',
];

const TerminalWindow = () => {
  const [currentCommandIndex, setCurrentCommandIndex] = useState(0);
  const [displayedCommands, setDisplayedCommands] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(true);
  const [currentText, setCurrentText] = useState('');

  useEffect(() => {
    if (currentCommandIndex >= commands.length) {
      // Reset after all commands
      const timeout = setTimeout(() => {
        setCurrentCommandIndex(0);
        setDisplayedCommands([]);
        setCurrentText('');
      }, 3000);
      return () => clearTimeout(timeout);
    }

    const command = commands[currentCommandIndex].command;
    let charIndex = 0;
    setIsTyping(true);
    setCurrentText('');

    const typeInterval = setInterval(() => {
      if (charIndex < command.length) {
        setCurrentText(command.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setIsTyping(false);
        
        // Add command and output to displayed
        setTimeout(() => {
          setDisplayedCommands(prev => [
            ...prev,
            `$ ${command}`,
            outputs[currentCommandIndex] || '✓ Done',
          ]);
          setCurrentText('');
          setCurrentCommandIndex(prev => prev + 1);
        }, 500);
      }
    }, 50);

    return () => clearInterval(typeInterval);
  }, [currentCommandIndex]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="terminal rounded-xl overflow-hidden w-full max-w-2xl mx-auto"
    >
      {/* Terminal Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-card/50 border-b border-border/50">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="ml-4 text-xs text-muted-foreground font-mono">cloud-terminal</span>
      </div>

      {/* Terminal Body */}
      <div className="p-4 h-48 overflow-hidden font-mono text-sm">
        {/* Previous commands */}
        {displayedCommands.slice(-6).map((line, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`${
              line.startsWith('$') 
                ? 'text-foreground' 
                : line.startsWith('✓') 
                  ? 'text-accent' 
                  : 'text-muted-foreground'
            } mb-1`}
          >
            {line}
          </motion.div>
        ))}

        {/* Current typing line */}
        {currentText && (
          <div className="text-foreground flex items-center">
            <span className="text-accent mr-2">$</span>
            <span>{currentText}</span>
            {isTyping && (
              <span className="ml-0.5 w-2 h-4 bg-primary animate-pulse" />
            )}
          </div>
        )}

        {/* Blinking cursor when idle */}
        {!currentText && !isTyping && currentCommandIndex < commands.length && (
          <div className="text-foreground flex items-center">
            <span className="text-accent mr-2">$</span>
            <span className="w-2 h-4 bg-primary animate-pulse" />
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default TerminalWindow;
