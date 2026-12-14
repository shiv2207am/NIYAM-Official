import { gsap } from 'gsap';
import {
  createIcons, Flame, Beef, Wheat,
  Droplets, Droplet, Activity,
  ChartPie, Utensils, ListChecks, HeartPulse
} from 'lucide';

export function initMetrics() {

  const host = document.querySelector('#hero-3d');

  if (!host || host.querySelector('.niyam-metrics')) return;

  const layer = document.createElement('div');
  layer.className = 'niyam-metrics';

  const data = [
    ['flame','Daily Calories','1,640','kcal',74,'#FF8C32'],
    ['beef','Protein Progress','86','g',68,'#FFC857'],
    ['wheat','Carbohydrates','192','g',76,'#A9BFFF'],
    ['droplets','Water Intake','1.8','L',72,'#B9E8FF'],
    ['droplet','Fat Progress','48','g',62,'#FFB875'],
    ['activity','Fitness Activity','7,840','steps',78,'#7798FF']
  ];

  layer.innerHTML = data.map(
    ([icon,name,value,unit,progress,color],i) => `
    <div class="niyam-metric metric-${i+1}"
         style="--accent:${color}">
      <div class="metric-glass">
        <div class="metric-heading">
          <i data-lucide="${icon}"></i>
          <span>${name}</span>
        </div>
        <div class="metric-value">
          ${value}<small>${unit}</small>
        </div>
        <div class="metric-track">
          <div style="width:${progress}%"></div>
        </div>
      </div>
    </div>
  `).join('');

  host.appendChild(layer);

  createIcons({
  icons: {
    Flame, Beef, Wheat, Droplets,
    Droplet, Activity, ChartPie,
    Utensils, ListChecks, HeartPulse
  }
});

  const cards = layer.querySelectorAll('.niyam-metric');
  const bars = layer.querySelectorAll('.metric-track > div');

  const reduced = matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (reduced) return;

  gsap.set(cards, {opacity:0, scale:0.75});
  gsap.set(bars, {scaleX:0, transformOrigin:'left'});

  const reveal = () => {

    gsap.to(cards, {
      opacity:1,
      scale:1,
      duration:0.8,
      stagger:0.12,
      ease:'power3.out'
    });

    gsap.to(bars, {
      scaleX:1,
      duration:1,
      stagger:0.12,
      ease:'power2.out'
    });

    cards.forEach((card,i) => {

      gsap.to(card.querySelector('.metric-glass'), {
        y:i%2 ? -8 : 8,
        duration:2.8+i*0.22,
        repeat:-1,
        yoyo:true,
        ease:'sine.inOut'
      });
    });
  };

  window.addEventListener(
    'niyam:dashboard-ready', reveal, {once:true}
  );
}

