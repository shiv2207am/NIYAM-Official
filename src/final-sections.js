import './final-sections.css';

export function initFinalSections() {

  if (document.querySelector('#niyam-final')) return;

  const wrapper = document.createElement('div');
  wrapper.id = 'niyam-final';

  const faqs = [
    ['What is NIYAM?',
     'NIYAM is a lifestyle companion designed to bring nutrition, fitness, wellness and daily habits together.'],

    ['Can I track my daily calories?',
     'NIYAM is designed to help you record food intake and understand your daily nutrition.'],

    ['Can I track my water intake?',
     'Yes. NIYAM includes hydration tracking to help you stay mindful of your water intake.'],

    ['Is NIYAM only for fitness?',
     'No. NIYAM brings together nutrition, wellness, daily habits and productivity.'],

    ['Where can I download NIYAM?',
     'Download availability will be announced on this official website.'],

    ['Does NIYAM provide medical advice?',
     'No. NIYAM is a lifestyle tracking tool and is not a substitute for professional medical advice.']
  ];

  wrapper.innerHTML = `

    <section id="about" class="final-about">

      <div class="final-about-brand">
        <span class="final-brand">Niyam</span>
        <span class="final-brand-divider"></span>
        <span class="final-hindi">&#2344;&#2367;&#2351;&#2350;</span>
      </div>

      <div class="final-eyebrow">THE PURPOSE BEHIND NIYAM</div>

      <h2>Discipline today.<br>
        <em>A better tomorrow.</em>
      </h2>

      <p class="final-description">
        NIYAM brings everyday nutrition, fitness,
        wellness and productivity into one thoughtful
        lifestyle experience.
      </p>

      <div class="final-pillars">

        <article>
          <span>01</span>
          <h3>Awareness</h3>
          <p>Understand your everyday choices.</p>
        </article>

        <article>
          <span>02</span>
          <h3>Consistency</h3>
          <p>Build habits that last.</p>
        </article>

        <article>
          <span>03</span>
          <h3>Balance</h3>
          <p>Make time for a healthier lifestyle.</p>
        </article>

      </div>

    </section>

    <section id="faq" class="final-faq">

      <div class="final-eyebrow">GOT QUESTIONS?</div>

      <h2>Everything you<br>
        <em>need to know.</em>
      </h2>

      <div class="final-faq-list">

        ${faqs.map(([question,answer]) => `
          <details class="final-faq-item">
            <summary>
              ${question}
              <span class="faq-plus"></span>
            </summary>
            <p>${answer}</p>
          </details>
        `).join('')}

      </div>

    </section>

    <section id="download" class="final-download">

      <div class="download-decoration decoration-one"></div>
      <div class="download-decoration decoration-two"></div>

      <div class="final-eyebrow">YOUR JOURNEY STARTS HERE</div>

      <h2>Eat smart.<br>
        Live strong.<br>
        <em>Stay NIYAM.</em>
      </h2>

      <p>
        Small steps. Better habits. A stronger you.
      </p>
      <button class="final-app-btn" type="button" disabled>Get the App</button>

      

    </section>

    <footer class="final-footer">

  <div class="footer-main">

    <div class="footer-brand-column">

      <div class="final-about-brand">
        <span class="final-brand">Niyam</span>
        <span class="final-brand-divider"></span>
        <span class="final-hindi">&#2344;&#2367;&#2351;&#2350;</span>
      </div>

      <h3>Small steps.<br>Extraordinary change.</h3>

      <p>Nutrition &middot; Fitness &middot;<br>
      Wellness &middot; Discipline</p>

    </div>

    <nav class="footer-column" aria-label="Explore">

      <h4>EXPLORE</h4>

      <a href="#home">Home</a>
      <a href="#how-it-works">How It Works</a>
      <a href="#day-with-niyam">Daily Routine</a>
      <a href="#about">About NIYAM</a>

    </nav>

    <nav class="footer-column" aria-label="Features">

      <h4>FEATURES</h4>

      <a href="#feature-calories">Calorie Tracking</a>
      <a href="#feature-nutrition">Nutrition Analytics</a>
      <a href="#feature-meals">Meal Planning</a>
      <a href="#feature-fitness">Fitness Tracking</a>
      <a href="#feature-water">Water Intake</a>
      <a href="#feature-habits">Daily Habits</a>
      <a href="#feature-wellness">Everyday Wellness</a>

    </nav>

    <nav class="footer-column" aria-label="Support">

      <h4>SUPPORT</h4>

      <a href="#faq">FAQs</a>
      <a href="#download">Download NIYAM</a>

    </nav>

  </div>

  <div class="footer-bottom">

    <span>&copy; ${new Date().getFullYear()} NIYAM. All rights reserved.</span>

    <span>Designed for a balanced lifestyle.</span>

  </div>

</footer>

  `;

  document.querySelector('main').appendChild(wrapper);

  const featureIds = [
    'feature-calories',
    'feature-nutrition',
    'feature-meals',
    'feature-fitness',
    'feature-habits',
    'feature-water',
    'feature-wellness'
  ];

  document.querySelectorAll('#features .feature-card')
    .forEach((card, index) => {
      if (featureIds[index]) card.id = featureIds[index];
    });


  const items = wrapper.querySelectorAll('.final-faq-item');

  items.forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        items.forEach(other => {
          if (other !== item) other.open = false;
        });
      }
    });
  });

}


