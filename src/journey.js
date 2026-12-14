import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initJourney() {

  if (document.querySelector('#how-it-works')) return;

  const base = import.meta.env.BASE_URL + 'assets/screens/';

  const steps = [
    {
      title: 'Set your goals.',
      description: 'Start with what matters to you.',
      label: 'YOUR DAILY GOALS',
      value: '01 / 04',
      position: 0
    },
    {
      title: 'Track your day.',
      description: 'Keep your daily nutrition in focus.',
      label: 'DAILY NUTRITION',
      value: '02 / 04',
      position: 435
    },
    {
      title: 'See your progress.',
      description: 'Understand your everyday wellness.',
      label: 'DAILY WELLNESS',
      value: '03 / 04',
      position: 2297
    },
    {
      title: 'Stay consistent.',
      description: 'Build discipline, one day at a time.',
      label: 'DAILY ROUTINE',
      value: '04 / 04',
      position: 3250
    }
  ];

  const section = document.createElement('section');

  section.id = 'how-it-works';
  section.className = 'niyam-journey';

  section.innerHTML = `
    <div class="journey-intro">
      <div class="journey-eyebrow">
        <span></span> THE NIYAM JOURNEY
      </div>

      <h2>Your routine.<br>
        <em>Reimagined.</em>
      </h2>

      <p>Small steps towards a healthier lifestyle.</p>
    </div>

    <div class="journey-layout">

      <div class="journey-steps">

        <div class="journey-path">
          <div class="journey-path-fill"></div>
        </div>

        ${steps.map((step,i) => `
          <article class="journey-step ${i === 0 ? 'is-active' : ''}"
            data-step="${i}">

            <span class="journey-number">
              0${i+1}
            </span>

            <div class="journey-copy">
              <span class="journey-step-label">
                STEP 0${i+1}
              </span>

              <h3>${step.title}</h3>

              <p>${step.description}</p>
            </div>

          </article>
        `).join('')}

      </div>

      <div class="journey-showcase">

        <div class="journey-sticky">

          <div class="journey-halo"></div>

          <div class="journey-orbit orbit-one"></div>
          <div class="journey-orbit orbit-two"></div>

          <div class="journey-phone">

            <div class="journey-screen">

              <img class="journey-status"
                src="${base}scroll-status.png"
                alt="">

              <div class="journey-viewport">
                <img class="journey-content"
                  src="${base}scroll-content.png"
                  alt="NIYAM application dashboard">
              </div>

              <img class="journey-nav"
                src="${base}scroll-nav.png"
                alt="">

            </div>

          </div>

          <div class="journey-widget journey-widget-left">
            <span class="journey-widget-dot"></span>
            <small>YOUR JOURNEY</small>
            <strong class="journey-widget-label">
              YOUR DAILY GOALS
            </strong>
          </div>

          <div class="journey-widget journey-widget-right">
            <small>STEP</small>
            <strong class="journey-counter">01 / 04</strong>

            <div class="journey-widget-track">
              <i></i>
            </div>
          </div>

        </div>

      </div>

    </div>
  `;

  document.querySelector('main').appendChild(section);

  const cards = [...section.querySelectorAll('.journey-step')];
  const content = section.querySelector('.journey-content');
  const viewport = section.querySelector('.journey-viewport');
  const counter = section.querySelector('.journey-counter');
  const label = section.querySelector('.journey-widget-label');
  const progress = section.querySelector('.journey-path-fill');
  const widgetProgress = section.querySelector('.journey-widget-track i');

  const reduced = matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  let active = 0;

  function updateStep(index, immediate = false) {

    active = index;

    cards.forEach((card,i) => {
      card.classList.toggle('is-active',i === index);
    });

    counter.textContent = steps[index].value;
    label.textContent = steps[index].label;

    const scale = content.clientWidth / 720;

    const maxScroll = Math.max(
      0, content.offsetHeight - viewport.clientHeight
    );

    const offset = Math.min(
      maxScroll, steps[index].position * scale
    );

    const duration = reduced || immediate ? 0 : .85;

    gsap.to(content,{
      y: -offset,
      duration,
      ease: 'power3.inOut',
      overwrite: true
    });

    gsap.to(progress,{
      height: `${index / 3 * 100}%`,
      duration,
      overwrite: true
    });

    gsap.to(widgetProgress,{
      width: `${(index+1)*25}%`,
      duration,
      overwrite: true
    });

  }

  cards.forEach((card,index) => {

    ScrollTrigger.create({
      trigger: card,
      start: 'top 55%',
      end: 'bottom 55%',
      onEnter: () => updateStep(index),
      onEnterBack: () => updateStep(index)
    });

  });

  const resizeObserver = new ResizeObserver(() => {
    updateStep(active,true);
  });

  resizeObserver.observe(viewport);

  if (!content.complete) {
    content.addEventListener('load',() => {
      updateStep(active,true);
      ScrollTrigger.refresh();
    },{once:true});
  }

  updateStep(0,true);

}
