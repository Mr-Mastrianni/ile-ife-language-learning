import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimations() {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate sections on scroll
      const sections = gsap.utils.toArray<HTMLElement>('.scroll-section');
      
      sections.forEach((section, index) => {
        const trigger = ScrollTrigger.create({
          trigger: section,
          start: 'top 80%',
          end: 'bottom 20%',
          onEnter: () => {
            gsap.fromTo(section,
              { 
                opacity: 0, 
                y: 50,
                scale: 0.95
              },
              { 
                opacity: 1, 
                y: 0,
                scale: 1,
                duration: 0.8,
                ease: 'power3.out',
                delay: index * 0.1
              }
            );
          },
          once: true
        });
        triggersRef.current.push(trigger);
      });

      // Parallax effect for cards
      const cards = gsap.utils.toArray<HTMLElement>('.parallax-card');
      cards.forEach((card) => {
        const trigger = ScrollTrigger.create({
          trigger: card,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress;
            gsap.set(card, {
              y: progress * 30 - 15,
              rotation: progress * 2 - 1
            });
          }
        });
        triggersRef.current.push(trigger);
      });

      // Stagger animation for grid items
      const grids = gsap.utils.toArray<HTMLElement>('.stagger-grid');
      grids.forEach((grid) => {
        const items = grid.children;
        const trigger = ScrollTrigger.create({
          trigger: grid,
          start: 'top 75%',
          onEnter: () => {
            gsap.fromTo(items,
              { 
                opacity: 0, 
                y: 30,
                scale: 0.9
              },
              { 
                opacity: 1, 
                y: 0,
                scale: 1,
                duration: 0.5,
                stagger: 0.08,
                ease: 'back.out(1.7)'
              }
            );
          },
          once: true
        });
        triggersRef.current.push(trigger);
      });

      // Wave text animation
      const waveTexts = gsap.utils.toArray<HTMLElement>('.wave-text');
      waveTexts.forEach((text) => {
        const chars = text.textContent?.split('') || [];
        text.innerHTML = chars.map(char => 
          `<span class="inline-block">${char === ' ' ? '&nbsp;' : char}</span>`
        ).join('');
        
        const trigger = ScrollTrigger.create({
          trigger: text,
          start: 'top 80%',
          onEnter: () => {
            gsap.fromTo(text.querySelectorAll('span'),
              { y: 20, opacity: 0 },
              { 
                y: 0, 
                opacity: 1, 
                duration: 0.5,
                stagger: 0.03,
                ease: 'power2.out'
              }
            );
          },
          once: true
        });
        triggersRef.current.push(trigger);
      });

    }, containerRef);

    return () => {
      triggersRef.current.forEach(trigger => trigger.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, []);

  return containerRef;
}

export function useInteractiveAnimations() {
  useEffect(() => {
    // Magnetic button effect
    const magneticButtons = document.querySelectorAll('.magnetic');
    
    const handleMouseMove = (e: Event) => {
      const event = e as MouseEvent;
      const btn = e.currentTarget as HTMLElement;
      const rect = btn.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      
      gsap.to(btn, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: 'power2.out'
      });
    };

    const handleMouseLeave = (e: Event) => {
      const btn = e.currentTarget as HTMLElement;
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.5)'
      });
    };

    magneticButtons.forEach(btn => {
      btn.addEventListener('mousemove', handleMouseMove);
      btn.addEventListener('mouseleave', handleMouseLeave);
    });

    // Liquid fill effect on hover
    const liquidElements = document.querySelectorAll('.liquid-fill');
    
    const handleLiquidEnter = (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      gsap.to(el.querySelector('.liquid-bg'), {
        scaleY: 1,
        duration: 0.5,
        ease: 'power2.out'
      });
    };

    const handleLiquidLeave = (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      gsap.to(el.querySelector('.liquid-bg'), {
        scaleY: 0,
        duration: 0.5,
        ease: 'power2.out'
      });
    };

    liquidElements.forEach(el => {
      el.addEventListener('mouseenter', handleLiquidEnter);
      el.addEventListener('mouseleave', handleLiquidLeave);
    });

    return () => {
      magneticButtons.forEach(btn => {
        btn.removeEventListener('mousemove', handleMouseMove);
        btn.removeEventListener('mouseleave', handleMouseLeave);
      });
      liquidElements.forEach(el => {
        el.removeEventListener('mouseenter', handleLiquidEnter);
        el.removeEventListener('mouseleave', handleLiquidLeave);
      });
    };
  }, []);
}
