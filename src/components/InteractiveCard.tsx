import { useRef, useEffect, type ReactNode, type MouseEvent } from 'react';
import anime from 'animejs';
import { cn } from '../constants';

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  delay?: number;
}

export function InteractiveCard({ children, className, onClick, delay = 0 }: InteractiveCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // Entrance animation
    anime({
      targets: card,
      opacity: [0, 1],
      translateY: [30, 0],
      scale: [0.95, 1],
      duration: 600,
      delay: delay,
      easing: 'easeOutElastic(1, .8)'
    });

    // Floating animation
    const floatAnimation = anime({
      targets: card,
      translateY: [-5, 5],
      duration: 3000 + Math.random() * 1000,
      loop: true,
      direction: 'alternate',
      easing: 'easeInOutSine',
      autoplay: true
    });

    return () => {
      floatAnimation.pause();
    };
  }, [delay]);

  const handleMouseEnter = () => {
    if (!cardRef.current) return;
    
    anime({
      targets: cardRef.current,
      scale: 1.05,
      duration: 300,
      easing: 'easeOutQuad'
    });
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    
    anime({
      targets: cardRef.current,
      scale: 1,
      duration: 500,
      easing: 'easeOutElastic(1, .5)'
    });
  };

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    // Create ripple effect
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position: absolute;
      top: ${y}px;
      left: ${x}px;
      width: 0;
      height: 0;
      background: rgba(135, 206, 235, 0.4);
      border-radius: 50%;
      transform: translate(-50%, -50%);
      pointer-events: none;
    `;
    card.appendChild(ripple);

    anime({
      targets: ripple,
      width: [0, 400],
      height: [0, 400],
      opacity: [0.5, 0],
      duration: 600,
      easing: 'easeOutQuad',
      complete: () => ripple.remove()
    });

    // Pulse animation on click
    anime({
      targets: card,
      scale: [1.05, 0.95, 1.05],
      duration: 400,
      easing: 'easeInOutQuad'
    });

    onClick?.();
  };

  return (
    <div
      ref={cardRef}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "ocean-card rounded-3xl overflow-hidden cursor-pointer relative",
        "transition-shadow duration-300",
        className
      )}
      style={{ opacity: 0 }}
    >
      {children}
    </div>
  );
}

interface WaveButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export function WaveButton({ 
  children, 
  onClick, 
  className,
  variant = 'primary' 
}: WaveButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const waveRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    // Continuous wave animation inside button
    anime({
      targets: waveRef.current,
      translateX: ['-100%', '100%'],
      duration: 2000,
      loop: true,
      easing: 'linear'
    });
  }, []);

  const handleMouseEnter = () => {
    if (!buttonRef.current) return;
    
    anime({
      targets: buttonRef.current,
      scale: 1.05,
      duration: 300,
      easing: 'easeOutQuad'
    });
  };

  const handleMouseLeave = () => {
    if (!buttonRef.current) return;
    
    anime({
      targets: buttonRef.current,
      scale: 1,
      duration: 400,
      easing: 'easeOutElastic(1, .6)'
    });
  };

  const variantStyles = {
    primary: 'bg-yemaya-ocean text-white hover:bg-yemaya-deep',
    secondary: 'bg-yemaya-foam text-yemaya-deep hover:bg-yemaya-spray',
    ghost: 'bg-transparent text-yemaya-ocean border-2 border-yemaya-foam hover:bg-yemaya-pearl'
  };

  return (
    <button
      ref={buttonRef}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative overflow-hidden px-8 py-4 rounded-full font-bold",
        "transition-colors duration-300",
        variantStyles[variant],
        className
      )}
    >
      {/* Wave overlay */}
      <span 
        ref={waveRef}
        className="absolute inset-0 bg-white/20 -skew-x-12"
        style={{ transform: 'translateX(-100%)' }}
      />
      <span className="relative z-10">{children}</span>
    </button>
  );
}

interface FloatingShellProps {
  className?: string;
  size?: number;
  delay?: number;
}

export function FloatingShell({ className, size = 60, delay = 0 }: FloatingShellProps) {
  const shellRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;

    // Floating animation
    anime({
      targets: shell,
      translateY: [-15, 15],
      rotate: [-5, 5],
      duration: 4000 + Math.random() * 2000,
      delay: delay,
      loop: true,
      direction: 'alternate',
      easing: 'easeInOutSine'
    });

    // Gentle pulsing
    anime({
      targets: shell,
      scale: [1, 1.1, 1],
      duration: 3000,
      delay: delay,
      loop: true,
      easing: 'easeInOutQuad'
    });
  }, [delay]);

  return (
    <svg
      ref={shellRef}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={cn("text-yemaya-foam/30", className)}
      fill="currentColor"
    >
      {/* Cowrie shell shape */}
      <path d="M50 5 C30 5, 10 25, 10 50 C10 80, 30 95, 50 95 C70 95, 90 80, 90 50 C90 25, 70 5, 50 5 Z M50 15 C65 15, 80 30, 80 50 C80 70, 65 85, 50 85 C35 85, 20 70, 20 50 C20 30, 35 15, 50 15 Z" />
      <ellipse cx="50" cy="50" rx="25" ry="35" fill="rgba(255,255,255,0.3)" />
      <path d="M35 40 Q50 45, 65 40" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5" />
      <path d="M35 50 Q50 55, 65 50" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5" />
      <path d="M35 60 Q50 65, 65 60" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5" />
    </svg>
  );
}
