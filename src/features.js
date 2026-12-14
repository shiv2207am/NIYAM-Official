import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  createIcons, Flame, Beef, Wheat,
  Droplets, Droplet, Activity,
  ChartPie, Utensils, ListChecks, HeartPulse
} from 'lucide';

gsap.registerPlugin(ScrollTrigger);

export function initFeatures() {

  if (document.querySelector('#features')) return;

  const features = [
    ['01','flame','Smart Calorie Tracking',
     'Understand your daily calorie intake and stay consistent with your nutrition goals.','orange'],

    ['02','chart-pie','Nutrition Analytics',
     'Understand your protein, carbohydrates and fat intake.','blue'],

    ['03','utensils','Meal Planning',
     'Build a more balanced daily eating routine.','blue'],

    ['04','activity','Fitness Tracking',
     'Stay active and keep track of your fitness progress.','orange'],

    ['05','list-checks','Daily Habits',
     'Build discipline through small, consistent daily actions.','blue'],

    ['06','droplets','Water Intake',
     'Stay mindful of your everyday hydration.','blue'],

    ['07','heart-pulse','Everyday Wellness',
     'Bring your nutrition, activity and healthy habits together.','orange']
  ];

  const section = document.createElement('section');

  section.id = 'features';
  section.className = 'niyam-features';

  section.innerHTML = `
    <div class="features-intro">

      <div class="features-eyebrow">
        <span></span> THE NIYAM EXPERIENCE
      </div>

      <h2>Small habits.<br>
        <em>Stronger you.</em>
      </h2>

      <p>
        Everything you need to build a healthier,
        more disciplined lifestyle.
      </p>

    </div>

    <div class="features-grid">

      ${features.map(([num,icon,title,desc,color],i) => `
        <article class="feature-card feature-${i+1} accent-${color}">

          <div class="feature-top">
            <div class="feature-icon">
              <i data-lucide="${icon}"></i>
            </div>
            <span class="feature-number">${num}</span>
          </div>

          <div class="feature-body">
            <h3>${title}</h3>
            <p>${desc}</p>
          </div>

        </article>
      `).join('')}

    </div>
  `;

  document.querySelector('main').appendChild(section);

// NIYAM_SIGNATURE_V13

const cards = section.querySelectorAll('.feature-card');

section.classList.add('signature-v13');

const captions = [
  'Know what fuels you.',
  'Understand your nutrition.',
  'Eat better, every day.',
  'Move. Improve. Repeat.',
  'Consistency changes everything.',
  'Stay refreshed.',
  'A healthier lifestyle starts with you.'
];

const visuals = [

`<div class="sig-fire">
<svg viewBox="0 0 100 130">
<defs>
<clipPath id="sig-fire-clip">
<path d="M51 5 C60 36 91 43 89 81 C88 108 71 122 49 122 C22 122 8 104 10 82 C11 62 25 49 32 37 C31 56 41 59 43 46 C48 31 48 19 51 5Z"/>
</clipPath>
<linearGradient id="sig-fire-color" x1="0" y1="1" x2="0" y2="0">
<stop offset="0" stop-color="#FFCE38"/>
<stop offset=".5" stop-color="#FF7900"/>
<stop offset="1" stop-color="#E83B17"/>
</linearGradient>
</defs>
<path d="M51 5 C60 36 91 43 89 81 C88 108 71 122 49 122 C22 122 8 104 10 82 C11 62 25 49 32 37 C31 56 41 59 43 46 C48 31 48 19 51 5Z" fill="#FFFFFF65" stroke="#E87527" stroke-width="2"/>
<g clip-path="url(#sig-fire-clip)">
<g class="sig-fire-level">
<rect width="100" height="130" fill="url(#sig-fire-color)"/>
<path d="M50 53 C53 79 70 81 69 100 C68 114 57 123 46 121 C25 117 27 96 38 85 C38 97 47 92 50 53Z" fill="#FFE690"/>
</g>
</g>
</svg>
<div class="sig-calories">
<strong>1,640</strong> <small>kcal</small>
<div class="sig-track"><i></i></div>
</div>
</div>`,

`<div class="sig-nutrition">
<svg viewBox="0 0 100 100">
<g fill="none" stroke-width="12" transform="rotate(-90 50 50)">
<circle cx="50" cy="50" r="36" stroke="#FFFFFF80"/>
<circle cx="50" cy="50" r="36" stroke="#4169E1" stroke-dasharray="94 226"/>
<circle cx="50" cy="50" r="36" stroke="#FF8C32" stroke-dasharray="65 226" stroke-dashoffset="-99"/>
<circle cx="50" cy="50" r="36" stroke="#7165B8" stroke-dasharray="52 226" stroke-dashoffset="-169"/>
</g>
</svg>
<div class="sig-legend">
<span><i style="background:#4169E1"></i>Protein</span>
<span><i style="background:#FF8C32"></i>Carbs</span>
<span><i style="background:#7165B8"></i>Fats</span>
</div>
</div>`,

``,

`<div class="sig-bars">
${[35,52,43,68,54,76,65].map((h,i) =>
`<i style="--h:${h}px;--d:${[-.4,-1,-.7,-1.5,-.3,-1.8,-.9][i]}s"></i>`
).join('')}
</div>`,

`<div class="sig-tasks">
${[0,.5,1].map(d =>
`<div class="sig-task">
<span class="sig-check" style="--d:${d}s">&#10003;</span>
<i></i>
</div>`
).join('')}
</div>`,

`<div class="sig-water">
<div class="sig-glass">
<div class="sig-fill">
<div class="sig-wave"></div>
</div>
</div>
<strong>1.8L</strong>
</div>`,

`<svg class="sig-heart-svg" viewBox="0 0 100 90">
<g class="sig-heart">
<path d="M50 79 C35 65 5 45 10 25 C15 4 40 3 50 23 C60 3 85 4 90 25 C95 45 65 65 50 79Z" fill="#E99BAD"/>
<path class="sig-pulse"
d="M12 43 H32 L40 26 L51 58 L61 37 L69 43 H88"
stroke="white" stroke-width="3" fill="none"
stroke-linejoin="round" stroke-linecap="round"/>
</g>
</svg>`

];

cards.forEach((card,i) => {

  const body = card.querySelector('.feature-body');
  const paragraph = body.querySelector('p');

  paragraph.textContent = captions[i];

  if (i === 1 || i === 2) {
    card.classList.add('sig-static');
  }

  if (visuals[i]) {
    const visual = document.createElement('div');
    visual.className = 'sig-visual';
    visual.setAttribute('aria-hidden','true');
    visual.innerHTML = visuals[i];
    body.insertBefore(visual,paragraph);
  }

});

const signatureObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    entry.target.classList.toggle(
      'sig-visible',entry.isIntersecting
    );
  });
},{threshold:.1});

cards.forEach(card => signatureObserver.observe(card));

// NIYAM_INTERACTIVE_V14

const popupContent = [
  [
    'Know what fuels you.',
    'Understand your daily calorie intake at a glance.'
  ],
  [
    'Go beyond calories.',
    'Understand your protein, carbs and fats.'
  ],
  [
    'Eat with intention.',
    'Build a more balanced daily eating routine.'
  ],
  [
    'Every move matters.',
    'Keep your daily activity and fitness progress in focus.'
  ],
  [
    'Make consistency a habit.',
    'Build discipline through small daily actions.'
  ],
  [
    'Stay refreshed.',
    'Keep your everyday hydration in focus.'
  ],
  [
    'A better you, every day.',
    'Bring nutrition, activity and healthy habits together.'
  ]
];

const popup = document.createElement('dialog');

popup.className = 'niyam-feature-popup';

popup.setAttribute('aria-labelledby','niyam-popup-title');

popup.innerHTML = `
  <div class="niyam-popup-panel">

    <button class="niyam-popup-close"
      type="button" aria-label="Close">
      &times;
    </button>

    <div class="niyam-popup-label"></div>

    <div class="niyam-popup-visual"
      aria-hidden="true"></div>

    <h2 id="niyam-popup-title"></h2>

    <p class="niyam-popup-description"></p>

    <div class="niyam-popup-brand">
      NIYAM
    </div>

  </div>
`;

section.appendChild(popup);

const popupPanel = popup.querySelector('.niyam-popup-panel');
const popupVisual = popup.querySelector('.niyam-popup-visual');

let activeCard = null;
let previousOverflow = '';

function openFeature(card,index) {

  if (popup.open) return;

  activeCard = card;

  const styles = getComputedStyle(card);

  popupPanel.style.setProperty(
    '--popup-bg',styles.getPropertyValue('--sig-bg')
  );

  popupPanel.style.setProperty(
    '--popup-ink',styles.getPropertyValue('--sig-ink')
  );

  popup.querySelector('.niyam-popup-label').textContent =
    card.querySelector('h3').textContent;

  popup.querySelector('#niyam-popup-title').textContent =
    popupContent[index][0];

  popup.querySelector('.niyam-popup-description').textContent =
    popupContent[index][1];

  popupVisual.replaceChildren();

  const originalVisual = card.querySelector('.sig-visual')
    || card.querySelector('.feature-icon');

  if (originalVisual) {

    const clone = originalVisual.cloneNode(true);

    const idMap = new Map();

    clone.querySelectorAll('[id]').forEach(el => {
      const oldId = el.id;
      const newId = oldId + '-popup';
      idMap.set(oldId,newId);
      el.id = newId;
    });

    clone.querySelectorAll('*').forEach(el => {
      Array.from(el.attributes).forEach(attr => {
        let value = attr.value;

        idMap.forEach((newId,oldId) => {
          value = value.replaceAll(
            `url(#${oldId})`,`url(#${newId})`
          );

          if (value === `#${oldId}`) {
            value = `#${newId}`;
          }
        });

        if (value !== attr.value) {
          el.setAttribute(attr.name,value);
        }
      });
    });

    popupVisual.appendChild(clone);
  }

  previousOverflow = document.body.style.overflow;

  popup.showModal();

  document.body.style.overflow = 'hidden';

  section.classList.add('sig-paused');

  popup.querySelector('.niyam-popup-close').focus();
}

cards.forEach((card,index) => {

  card.setAttribute('role','button');
  card.setAttribute('tabindex','0');
  card.setAttribute('aria-haspopup','dialog');

  card.addEventListener('click',() => {
    openFeature(card,index);
  });

  card.addEventListener('keydown',event => {

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openFeature(card,index);
    }

  });

});

popup.querySelector('.niyam-popup-close')
  .addEventListener('click',() => popup.close());

popup.addEventListener('click',event => {
  if (event.target === popup) popup.close();
});

popup.addEventListener('close',() => {

  document.body.style.overflow = previousOverflow;

  section.classList.toggle('sig-paused',document.hidden);

  popupVisual.replaceChildren();

  if (activeCard) {
    activeCard.focus({preventScroll:true});
  }

});


document.addEventListener('visibilitychange',() => {
  section.classList.toggle('sig-paused',document.hidden);
});


  createIcons({
  icons: {
    Flame, Beef, Wheat, Droplets,
    Droplet, Activity, ChartPie,
    Utensils, ListChecks, HeartPulse
  }
});

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {

    gsap.from(section.querySelectorAll('.feature-card:not(.sig-static)'), {
      opacity: 0,
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section.querySelector('.features-grid'),
        start: 'top 90%',
        once: true
      }
    });

  }

}




