import './style.css';
import { initWaves } from './waves.js';

document.querySelector('#app').innerHTML = `
  <header class="site-header">

    <a class="brand" href="#home">
      <span class="brand-name">Niyam</span>
      <span class="brand-hindi">&#2344;&#2367;&#2351;&#2350;</span>
    </a>

    <nav class="glass-nav" id="navigation">
      <a href="#home" class="active">Home</a>
      <a href="#features">Features</a>
      <a href="#how-it-works">How it works</a>
      <a href="#about">About</a>
      <a href="#faq">FAQ</a>
    </nav>

    <a href="#download" class="download-btn">
      Get the App <span>&#8599;</span>
    </a>

    <button class="menu-toggle"
      aria-label="Toggle menu"
      aria-expanded="false"
      aria-controls="navigation">
      &#9776;
    </button>

  </header>

  <main id="home">

    <section class="hero">

      <div class="hero-content">

        <p class="hero-eyebrow">
          YOUR HEALTH. YOUR DISCIPLINE.
        </p>

        <h1 class="hero-title">
          <span class="title-white">EAT SMART.</span>
          <span class="title-blue">LIVE STRONG.</span>
          <span class="title-orange">STAY NIYAM.</span>
        </h1>

        <p class="hero-description">
          Build healthier habits. Track your nutrition.
          Take control of your everyday wellness.
          One day at a time.
        </p>

        <div class="hero-actions">

          <a href="#features" class="hero-primary">
            Discover NIYAM <span>&#8599;</span>
          </a>

          <a href="#how-it-works" class="hero-secondary">
            <span>&#9655;</span> See in Action
          </a>

        </div>

      </div>

      <div class="hero-visual" id="hero-3d">
        <canvas id="niyam-scene"></canvas>
      </div>

    </section>

  </main>
`;

const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.glass-nav');

menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.glass-nav a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.glass-nav .active')
      ?.classList.remove('active');

    link.classList.add('active');
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  });
});

try {
try {
try {
    initWaves();
} catch (error) {
    console.warn('NIYAM: 3D rendering unavailable', error);
}
} catch (error) {
    console.warn('NIYAM: 3D rendering unavailable', error);
}
} catch (error) {
  console.error('NIYAM waves:', error);
}

import { initScene } from './scene.js';

try {
try {
try {
    initScene();
} catch (error) {
    console.warn('NIYAM: 3D rendering unavailable', error);
}
} catch (error) {
    console.warn('NIYAM: 3D rendering unavailable', error);
}
} catch (error) {
  console.error('NIYAM 3D scene:', error);
}

import { initMetrics } from './health-metrics.js';
initMetrics();


import { initFeatures } from './features.js';
initFeatures();


import { initJourney } from './journey.js';
initJourney();


import { initDayWithNiyam } from './day-with-niyam.js';
initDayWithNiyam();


import { initFinalSections } from './final-sections.js';
initFinalSections();



/* NIYAM V23 WEBGL CONTEXT PROTECTION */

document.querySelectorAll('canvas').forEach(canvas => {

    canvas.addEventListener('webglcontextlost', event => {
        event.preventDefault();
        canvas.style.visibility = 'hidden';
        console.warn('NIYAM: GPU context temporarily lost');
    });

    canvas.addEventListener('webglcontextrestored', () => {
        canvas.style.visibility = 'visible';
        console.info('NIYAM: GPU context restored');
    });

});



/* NIYAM V23 WEBGL CONTEXT PROTECTION */

document.querySelectorAll('canvas').forEach(canvas => {

    canvas.addEventListener('webglcontextlost', event => {
        event.preventDefault();
        canvas.style.visibility = 'hidden';
        console.warn('NIYAM: GPU context temporarily lost');
    });

    canvas.addEventListener('webglcontextrestored', () => {
        canvas.style.visibility = 'visible';
        console.info('NIYAM: GPU context restored');
    });

});

