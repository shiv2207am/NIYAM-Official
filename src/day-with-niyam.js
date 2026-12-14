import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './day-with-niyam.css';

gsap.registerPlugin(ScrollTrigger);

export function initDayWithNiyam() {

  if (document.querySelector('#day-with-niyam')) return;

  const routine = [
    ['07:00 AM','Morning Routine',
     'Start fresh with hydration and daily goals.',
     '☀','morning'],

    ['09:00 AM','Smart Nutrition',
     'Track your breakfast and calorie intake.',
     '🍊','nutrition'],

    ['01:00 PM','Stay Balanced',
     'Stay mindful of nutrition and hydration.',
     '💧','balance'],

    ['06:00 PM','Stay Active',
     'Track your activity and fitness progress.',
     '⚡','fitness'],

    ['10:00 PM','Daily Reflection',
     'Review your progress and daily habits.',
     '☾','night']
  ];

  const section = document.createElement('section');

  section.id = 'day-with-niyam';
  section.className = 'niyam-day';

  section.innerHTML = `
    <div class="day-intro">
      <div class="day-eyebrow">
        <span></span> LIVE THE NIYAM WAY
      </div>

      <h2>One day.<br>
        <em>Better every day.</em>
      </h2>

      <p>From your first meal to your last daily habit.</p>
    </div>

    <div class="day-timeline">

      ${routine.map(([time,title,desc,icon,theme],i) => `
        <article class="day-card day-${theme}">

          <div class="day-time">${time}</div>

          <div class="day-art" aria-hidden="true">
            <div class="day-orbit"></div>
            <span>${icon}</span>
          </div>

          <div class="day-content">
            <span class="day-number">0${i+1}</span>
            <h3>${title}</h3>
            <p>${desc}</p>
          </div>

        </article>
      `).join('')}

    </div>
  `;

  const journey = document.querySelector('#how-it-works');

  if (journey) {
    journey.after(section);
  } else {
    document.querySelector('main').appendChild(section);
  }

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {

    gsap.from(section.querySelectorAll('.day-card'), {
      opacity: 0,
      y: 24,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section.querySelector('.day-timeline'),
        start: 'top 90%',
        once: true
      }
    });

  }

}
