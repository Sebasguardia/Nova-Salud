import gsap from 'gsap';
import { Flip } from 'gsap/Flip';

// Registrar plugins de GSAP
gsap.registerPlugin(Flip);

// Configuración global de GSAP
gsap.config({
  nullTargetWarn: false,
});

// Exportar GSAP y plugins
export { gsap, Flip };

// Utilidades de animación reutilizables
export const animations = {
  // Animación de entrada con stagger
  staggerIn: (targets: gsap.TweenTarget, delay: number = 0.1) => {
    return gsap.from(targets, {
      opacity: 0,
      y: 20,
      scale: 0.8,
      duration: 0.6,
      stagger: delay,
      ease: 'back.out(1.7)',
    });
  },

  // Animación de fade in
  fadeIn: (targets: gsap.TweenTarget, duration: number = 0.4) => {
    return gsap.from(targets, {
      opacity: 0,
      duration,
      ease: 'power2.out',
    });
  },

  // Animación de contador numérico
  counterUp: (target: HTMLElement, endValue: number, duration: number = 1) => {
    const obj = { value: 0 };
    return gsap.to(obj, {
      value: endValue,
      duration,
      ease: 'power2.out',
      onUpdate: () => {
        target.textContent = Math.round(obj.value).toString();
      },
    });
  },
};
