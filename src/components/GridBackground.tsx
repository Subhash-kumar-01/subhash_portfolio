const GridBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background" />
      
      {/* Radial gradient overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, hsl(220 35% 12%) 0%, hsl(220 40% 6%) 70%)',
        }}
      />
      
      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--neon-cyan) / 0.1) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--neon-cyan) / 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)',
        }}
      />
      
      {/* Perspective grid at bottom */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-[40vh] opacity-30"
        style={{
          background: `
            linear-gradient(to top, hsl(var(--neon-cyan) / 0.1), transparent),
            repeating-linear-gradient(
              90deg,
              hsl(var(--neon-cyan) / 0.15) 0px,
              hsl(var(--neon-cyan) / 0.15) 1px,
              transparent 1px,
              transparent 50px
            ),
            repeating-linear-gradient(
              0deg,
              hsl(var(--neon-cyan) / 0.15) 0px,
              hsl(var(--neon-cyan) / 0.15) 1px,
              transparent 1px,
              transparent 50px
            )
          `,
          transform: 'perspective(500px) rotateX(60deg)',
          transformOrigin: 'bottom',
        }}
      />
      
      {/* Glow spots */}
      <div 
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, hsl(var(--neon-purple)) 0%, transparent 70%)',
        }}
      />
      <div 
        className="absolute top-1/2 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
        style={{
          background: 'radial-gradient(circle, hsl(var(--neon-cyan)) 0%, transparent 70%)',
        }}
      />
      <div 
        className="absolute bottom-1/4 left-1/3 w-64 h-64 rounded-full opacity-10 blur-3xl"
        style={{
          background: 'radial-gradient(circle, hsl(var(--neon-green)) 0%, transparent 70%)',
        }}
      />
    </div>
  );
};

export default GridBackground;
