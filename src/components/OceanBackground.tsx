import { useEffect, useRef } from 'react';
import anime from 'animejs';

export function OceanBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bubblesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // Create floating bubbles
    const createBubbles = () => {
      const container = containerRef.current;
      if (!container) return;

      // Clear existing bubbles
      bubblesRef.current = [];
      container.innerHTML = '';

      // Create 15 bubbles with random properties
      for (let i = 0; i < 15; i++) {
        const bubble = document.createElement('div');
        const size = Math.random() * 20 + 10;
        const left = Math.random() * 100;
        const delay = Math.random() * 6;
        const duration = Math.random() * 4 + 6;
        
        bubble.className = 'bubble';
        bubble.style.cssText = `
          width: ${size}px;
          height: ${size}px;
          left: ${left}%;
          animation-delay: ${delay}s;
          animation-duration: ${duration}s;
        `;
        
        container.appendChild(bubble);
        bubblesRef.current.push(bubble);
      }
    };

    createBubbles();

    // Animate bubbles with Anime.js on mouse move
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      
      bubblesRef.current.forEach((bubble, index) => {
        if (!bubble) return;
        const rect = bubble.getBoundingClientRect();
        const bubbleX = rect.left + rect.width / 2;
        const bubbleY = rect.top + rect.height / 2;
        
        const distance = Math.sqrt(
          Math.pow(clientX - bubbleX, 2) + Math.pow(clientY - bubbleY, 2)
        );
        
        if (distance < 150) {
          const angle = Math.atan2(bubbleY - clientY, bubbleX - clientX);
          const force = (150 - distance) / 150;
          const moveX = Math.cos(angle) * force * 30;
          const moveY = Math.sin(angle) * force * 30;
          
          anime({
            targets: bubble,
            translateX: moveX,
            translateY: moveY,
            duration: 300,
            easing: 'easeOutQuad',
            complete: () => {
              anime({
                targets: bubble,
                translateX: 0,
                translateY: 0,
                duration: 500,
                easing: 'easeInOutQuad'
              });
            }
          });
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Gradient Background */}
      <div className="absolute inset-0 yemaya-gradient opacity-10" />
      
      {/* Animated Waves */}
      <div className="absolute bottom-0 left-0 right-0 h-32">
        <svg 
          className="absolute bottom-0 w-full h-full" 
          viewBox="0 0 1440 120" 
          preserveAspectRatio="none"
        >
          <path 
            fill="rgba(74, 144, 184, 0.1)"
            d="M0,60 C360,100 720,20 1080,60 C1260,80 1380,40 1440,60 L1440,120 L0,120 Z"
          >
            <animate 
              attributeName="d" 
              dur="8s" 
              repeatCount="indefinite"
              values="
                M0,60 C360,100 720,20 1080,60 C1260,80 1380,40 1440,60 L1440,120 L0,120 Z;
                M0,60 C360,20 720,100 1080,60 C1260,40 1380,80 1440,60 L1440,120 L0,120 Z;
                M0,60 C360,100 720,20 1080,60 C1260,80 1380,40 1440,60 L1440,120 L0,120 Z
              "
            />
          </path>
        </svg>
        <svg 
          className="absolute bottom-0 w-full h-full" 
          viewBox="0 0 1440 120" 
          preserveAspectRatio="none"
        >
          <path 
            fill="rgba(135, 206, 235, 0.08)"
            d="M0,80 C480,40 960,120 1440,80 L1440,120 L0,120 Z"
          >
            <animate 
              attributeName="d" 
              dur="6s" 
              repeatCount="indefinite"
              values="
                M0,80 C480,40 960,120 1440,80 L1440,120 L0,120 Z;
                M0,80 C480,120 960,40 1440,80 L1440,120 L0,120 Z;
                M0,80 C480,40 960,120 1440,80 L1440,120 L0,120 Z
              "
            />
          </path>
        </svg>
      </div>
      
      {/* Bubbles Container */}
      <div ref={containerRef} className="absolute inset-0" />
      
      {/* Light Rays */}
      <div className="absolute top-0 left-1/4 w-1 h-3/4 bg-gradient-to-b from-white/20 to-transparent transform rotate-12 blur-xl" />
      <div className="absolute top-0 left-1/2 w-0.5 h-2/3 bg-gradient-to-b from-white/15 to-transparent transform -rotate-6 blur-xl" />
      <div className="absolute top-0 right-1/3 w-1 h-1/2 bg-gradient-to-b from-white/10 to-transparent transform rotate-6 blur-xl" />
    </div>
  );
}
