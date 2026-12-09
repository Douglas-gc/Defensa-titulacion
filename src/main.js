import Reveal from 'reveal.js';
import 'reveal.js/reveal.css';
import { gsap } from 'gsap';
import { tsParticles } from '@tsparticles/engine';
import { loadSlim } from '@tsparticles/slim';
import './style.css';

const revealRoot = document.querySelector('.reveal');
const circuitBackground = document.querySelector('#circuit-background');
const particlesBackground = document.querySelector('#tsparticles');
if (revealRoot) {
  if (circuitBackground) revealRoot.prepend(circuitBackground);
  if (particlesBackground) revealRoot.prepend(particlesBackground);
}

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
        number: { value: 40, density: { enable: true, width: 1200, height: 800 } },
        color: { value: ['#00A6FF', '#1E3A8A', '#FFD54D'] },
        links: {
          enable: true,
          distance: 145,
          color: '#00A6FF',
          opacity: 0.34,
          width: 1.15,
        },
        opacity: { value: { min: 0.2, max: 0.52 } },
        size: { value: { min: 1.5, max: 3.2 } },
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

const presentationImages = [...document.querySelectorAll('.reveal .slides img')];
if (presentationImages.length) {
  const imageViewer = document.createElement('div');
  imageViewer.className = 'image-viewer';
  imageViewer.setAttribute('role', 'dialog');
  imageViewer.setAttribute('aria-modal', 'true');
  imageViewer.setAttribute('aria-label', 'Vista ampliada de imagen');
  imageViewer.innerHTML = `
    <button class="image-viewer-close" type="button" aria-label="Cerrar imagen ampliada">×</button>
    <img class="image-viewer-content" alt="">
  `;
  document.body.append(imageViewer);

  const enlargedImage = imageViewer.querySelector('.image-viewer-content');
  const closeButton = imageViewer.querySelector('.image-viewer-close');
  let activeImage = null;
  let previousBodyOverflow = '';

  const closeImageViewer = () => {
    if (!imageViewer.classList.contains('is-open')) return;
    imageViewer.classList.remove('is-open');
    imageViewer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = previousBodyOverflow;
    activeImage?.focus();
    activeImage = null;
  };

  imageViewer.setAttribute('aria-hidden', 'true');
  closeButton.addEventListener('click', closeImageViewer);
  imageViewer.addEventListener('click', (event) => {
    if (event.target === imageViewer) closeImageViewer();
    event.stopPropagation();
  });

  presentationImages.forEach((image) => {
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-haspopup', 'dialog');
    image.setAttribute('aria-label', `Ampliar imagen: ${image.alt || 'imagen'}`);
    image.classList.add('image-zoomable');

    const openImageViewer = (event) => {
      event.preventDefault();
      event.stopPropagation();
      activeImage = image;
      enlargedImage.src = image.currentSrc || image.src;
      enlargedImage.alt = image.alt;
      imageViewer.setAttribute('aria-label', image.alt || 'Vista ampliada de imagen');
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      imageViewer.classList.add('is-open');
      imageViewer.setAttribute('aria-hidden', 'false');
      closeButton.focus();
    };

    image.addEventListener('click', openImageViewer);
    image.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') openImageViewer(event);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (!imageViewer.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeImageViewer();
    event.stopPropagation();
  }, true);
}

