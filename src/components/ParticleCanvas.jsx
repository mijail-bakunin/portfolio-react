import React, { useRef, useEffect } from 'react';
import { SphereParticle, DustParticle } from '../utils/particles';

const ParticleCanvas = ({ theme, animationState, cardTargets, eventSourceRef }) => {
  const canvasRef = useRef(null);
  
  const logicRef = useRef({
    particles: [],
    dust: [],
    mouse: { x: 0, y: 0, isOver: false },
    rotationY: 0,
    animationFrameId: null,
    canvasRect: { left: 0, top: 0 },
  });

  const propsRef = useRef({ animationState, cardTargets });
  useEffect(() => {
    propsRef.current = { animationState, cardTargets };
  }, [animationState, cardTargets]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const logic = logicRef.current;
    const eventSource = eventSourceRef.current;

    const resizeHandler = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      logic.canvasRect = canvas.getBoundingClientRect();
    };

    const animate = () => {
      logic.animationFrameId = requestAnimationFrame(animate);
      
      const { width, height } = canvas;
      if (width === 0) return;
      
      const centerX = width / 2;
      const centerY = height / 2;
      const { animationState: currentAnimationState, cardTargets: currentCardTargets } = propsRef.current;

      if (currentCardTargets.length > 0) {
        logic.particles.forEach((p, i) => {
            const targetCard = currentCardTargets[i % currentCardTargets.length];
            const canvasCenterX = logic.canvasRect.left + centerX;
            const canvasCenterY = logic.canvasRect.top + centerY;
            p.targetX = (targetCard.left + (Math.random() * targetCard.width)) - canvasCenterX;
            p.targetY = (targetCard.top + (Math.random() * targetCard.height)) - canvasCenterY;
            p.targetZ = (Math.random() - 0.5) * 50;
        });
      }

      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = 1;
      logic.dust.forEach(p => { p.update(width, height); p.draw(ctx); });

      const cycle = (Date.now() % 30000) / 30000;
      const dispersal = (Math.sin(cycle * Math.PI * 2) + 1) / 2;
      logic.rotationY += 0.0005;

      logic.particles.forEach(p => {
        p.project(centerX, centerY);
        p.update(dispersal, logic.rotationY, logic.mouse, currentAnimationState);
        p.draw(ctx);
      });
      ctx.globalAlpha = 1;
    };

    resizeHandler();
    animate();

    const handleMouseMove = (e) => {
        logic.mouse.x = e.clientX - logic.canvasRect.left;
        logic.mouse.y = e.clientY - logic.canvasRect.top;
        logic.mouse.isOver = true;
    };
    const handleMouseLeave = () => { logic.mouse.isOver = false; };
    
    const resizeObserver = new ResizeObserver(resizeHandler);
    if (canvas) resizeObserver.observe(canvas);
    
    if (eventSource) {
      eventSource.addEventListener('mousemove', handleMouseMove);
      eventSource.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      cancelAnimationFrame(logic.animationFrameId);
      resizeObserver.disconnect();
      if (eventSource) {
        eventSource.removeEventListener('mousemove', handleMouseMove);
        eventSource.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [eventSourceRef]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;

    const logic = logicRef.current;
    logic.particles = [];
    logic.dust = [];
    
    for (let i = 0; i < 3000; i++) {
        logic.particles.push(new SphereParticle(theme));
    }
    for (let i = 0; i < 200; i++) {
        logic.dust.push(new DustParticle(canvas.width, canvas.height, theme));
    }
  }, [theme]);

  return <canvas ref={canvasRef} id="particleCanvas" />;
};

export default ParticleCanvas;