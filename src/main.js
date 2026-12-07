import Reveal from 'reveal.js';
import 'reveal.js/reveal.css';
import { gsap } from 'gsap';
import { tsParticles } from '@tsparticles/engine';
import { loadSlim } from '@tsparticles/slim';
import './style.css';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const initializeParticles = async () => {
  if (prefersReducedMotion || !document.querySelector('#tsparticles')) return;

  await loadSlim(tsParticles);
  await tsParticles.load({
    id: 'tsparticles',
    options: {
      fpsLimit: 30,
      detectRetina: true,
      fullScreen: { enable: false },
      background: { color: { value: 'transparent' } },
      particles: {
        number: { value: 32, density: { enable: true, width: 1200, height: 800 } },
        color: { value: ['#00A6FF', '#1E3A8A', '#FFD54D'] },
        links: {
          enable: true,
          distance: 145,
          color: '#1E3A8A',
          opacity: 0.24,
          width: 1,
        },
        opacity: { value: { min: 0.12, max: 0.34 } },
        size: { value: { min: 1, max: 2.4 } },
        move: {
          enable: true,
          speed: 0.35,
          direction: 'none',
          random: true,
          straight: false,
          outModes: { default: 'out' },
        },
      },
      interactivity: {
        events: { onHover: { enable: false }, onClick: { enable: false } },
      },
    },
  });
};

const animateSlide = (slide) => {
  if (!slide || prefersReducedMotion) return;

  const heading = slide.querySelector(':scope > h1, :scope > h2, .cover-copy h1');
  const visuals = [...slide.querySelectorAll(
    'article, figure, .cover-logos img, .cover-rule, .people, .location, .objective-index, .verification-wheel, .data-evolution-arrow, .closing-mark',
  )];
  const targets = [heading, ...visuals].filter(Boolean);

  gsap.killTweensOf(targets);
  if (heading) {
    gsap.fromTo(heading,
      { autoAlpha: 0, y: 12 },
      { autoAlpha: 1, y: 0, duration: 0.52, ease: 'power2.out', overwrite: true },
    );
  }
  if (visuals.length) {
    gsap.fromTo(visuals,
      { autoAlpha: 0, y: 14 },
      { autoAlpha: 1, y: 0, duration: 0.48, stagger: 0.055, delay: 0.08, ease: 'power2.out', overwrite: true },
    );
  }
};

await Reveal.initialize({
  width: '100%',
  height: '100%',
  margin: 0,
  minScale: 1,
  maxScale: 1,
  hash: true,
  controls: true,
  progress: true,
  slideNumber: 'c/t',
  transition: prefersReducedMotion ? 'none' : 'fade',
  transitionSpeed: 'default',
  backgroundTransition: 'fade',
  center: false,
  overview: true,
  keyboard: true,
});

animateSlide(Reveal.getCurrentSlide());
Reveal.on('slidechanged', ({ currentSlide }) => animateSlide(currentSlide));
initializeParticles().catch((error) => {
  console.error('No se pudo iniciar el fondo de partículas:', error);
});

