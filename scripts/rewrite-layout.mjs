import { BOOKING_URL, PRACTICE } from '../site-routes.js';
import { FAQ } from '../content/faq.js';
import { CONSULTATION_PREP, WORKING_TOGETHER } from '../content/working-together.js';
import { PRACTICE_PAGES } from '../content/practice-pages.js';
import { escapeHtml as esc } from './site-layout.mjs';

const paras = values => values.map(v => `<p>${v}</p>`).join('');
export const practicalFacts = () => `<section class="rw-practical" id="session-details" aria-label="Fees and online format"><div class="rw-wrap"><dl class="rw-facts"><div><dt>Online counselling</dt><dd>Adults 18+ in British Columbia</dd></div><div><dt>Free consultation</dt><dd>20 minutes · phone or video</dd></div><div><dt>Individual session</dt><dd>CAD $145 · 50 minutes</dd></div><div><dt>Extended session</dt><dd>CAD $190 · 90 minutes</dd></div></dl><p class="rw-fee-note">Limited low-cost or sliding-scale options may be available. <a href="/low-cost-counselling-bc/">Fees and insurance information</a></p></div></section>`;
const homeArt = (name, { eager = false, className = 'rw-scene' } = {}) => `<picture class="${className}" aria-hidden="true"><source type="image/webp" srcset="/assets/art/${name}-640.webp 640w, /assets/art/${name}-1024.webp 1024w" sizes="100vw"><img src="/assets/art/${name}-1024.webp" width="1024" height="1024" alt="" loading="${eager ? 'eager' : 'lazy'}" decoding="async"${eager ? ' fetchpriority="high"' : ''}></picture>`;
export const closingSection = (h = 'Talk with me before you decide.', p = 'Book a free 20-minute phone or video consultation to ask about counselling, fees and availability.', landscape = false, links = []) => `<section class="rw-closing${landscape ? ' rw-closing-landscape' : ''}">${landscape ? homeArt('home-davies-mountains') : ''}<div class="rw-wrap rw-closing-inner"><div><p class="rw-kicker">YOUR NEXT STEP</p><h2>${esc(h)}</h2><p>${esc(p)}${links.map(([label, href]) => ` <a href="${esc(href)}">${esc(label)}</a>.`).join('')}</p></div><a class="rw-button" href="${BOOKING_URL}">Book a free consultation</a></div></section>`;
const portrait = (eager = false) => `<picture class="rw-portrait"><source type="image/avif" srcset="/therapist-headshot-480.avif 480w, /therapist-headshot-840.avif 840w" sizes="(max-width:700px) 280px, 33vw"><source type="image/webp" srcset="/therapist-headshot-480.webp 480w, /therapist-headshot-840.webp 840w" sizes="(max-width:700px) 280px, 33vw"><img src="/therapist-headshot-480.webp" width="1122" height="1402" loading="${eager ? 'eager' : 'lazy'}"${eager ? ' fetchpriority="high"' : ''} decoding="async" alt="Theekshitha Vadladi, counsellor at Unravel Counselling"></picture>`;
const hero = (label, h, lead, aside = '', secondary = null, availabilityNote = '') => `<section class="rw-hero"><div class="rw-wrap ${aside ? 'rw-hero-grid' : ''}"><div><p class="rw-kicker">${label}</p><h1>${h}</h1><p class="rw-lead">${lead}</p><div class="rw-actions"><a class="rw-button" href="${BOOKING_URL}">Book a free 20-minute consultation</a>${secondary ? `<a class="rw-text-link" href="${esc(secondary[1])}">${esc(secondary[0])}</a>` : ''}</div>${availabilityNote ? `<p class="rw-availability-note">${esc(availabilityNote)}</p>` : ''}</div>${aside}</div></section>`;
export function editorialBody({ paragraphs = [], items = [], subsections = [], after = [] }) {
  const list = items.length ?
    `<ul class="rw-list">${items.map(item => `<li>${item}</li>`).join('')}</ul>` : '';
  const blocks = subsections.map(section =>
    `<div class="rw-editorial-subsection"><h3>${esc(section.heading)}</h3>${paras(section.paragraphs)}</div>`);
  return paras(paragraphs) + list + blocks.join('') + paras(after);
}

const homeFaq = () => `<div class="rw-faq home-faq">${FAQ.map(({ question, answer, link }) =>
  `<details><summary>${esc(question)}</summary><div><p>${esc(answer)}${link ? ` <a href="${esc(link[1])}">${esc(link[0])}</a>.` : ''}</p></div></details>`
).join('')}</div>`;

const editorial = s => `<section class="rw-section" id="${s.id}"><div class="rw-wrap rw-editorial"><p class="rw-kicker">${s.label}</p><div class="rw-prose"><h2>${s.title}</h2>${editorialBody(s)}${s.training ? '<!-- training-details:start --><div class="training-list"></div><!-- training-details:end -->' : ''}${s.faqs ? `<div class="rw-faq">${s.faqs.map(([q,a]) => `<details><summary>${q}</summary><div><p>${a}</p></div></details>`).join('')}</div>` : ''}</div></div></section>`;

export function homePageMain() {
  const [individualSession, extendedSession] = PRACTICE.sessions;
  return `<main id="main" class="rw-page rw-home">
  <section class="rw-hero rw-sky-hero" aria-labelledby="home-title">
    ${homeArt('home-surface', { eager: true, className: 'rw-home-art' })}
    <div class="rw-wrap rw-sky-copy">
      <p class="home-service-area">Adults 18+ in Vancouver and across BC</p>
      <h1 id="home-title">Online counselling for OCD and anxiety</h1>
      <p class="rw-lead">I’m <a href="/counsellor/">Theekshitha Vadladi</a>, a mental health counsellor. We can look at how intrusive thoughts, checking or worry affect your day and decide together where to start.</p>
      <div class="rw-actions">
        <a class="rw-button" href="${BOOKING_URL}">Book a free 20-minute consultation</a>
        <a class="rw-text-link" href="#getting-started">What to expect</a>
      </div>
      <p class="rw-hero-note" id="session-details"><strong>${PRACTICE.currency} $${individualSession.price}</strong> for ${individualSession.minutes} minutes <span class="home-fee-divider" aria-hidden="true">·</span> <strong>${PRACTICE.currency} $${extendedSession.price}</strong> for ${extendedSession.minutes} minutes <span class="home-fee-divider" aria-hidden="true">·</span> <a href="/low-cost-counselling-bc/">Fees and insurance</a></p>
    </div>
  </section>

  <section class="rw-section home-paths" id="possibilities" aria-labelledby="care-title">
    <div class="rw-wrap">
      <div class="rw-section-heading"><h2 id="care-title">Explore counselling</h2></div>
      <div class="rw-service-grid">
        <article class="home-care-card">
          <h3>OCD counselling</h3>
          <p>You might check, ask for reassurance or replay something in your head to settle a doubt, only to feel the urge to do it again. We can look at this pattern together and use exposure and response prevention (ERP) to practise a different response.</p>
          <a class="rw-text-link" href="/ocd-therapy-vancouver/">Explore OCD counselling</a>
        </article>
        <article class="home-care-card">
          <h3>Anxiety counselling</h3>
          <p>Worry might lead you to prepare for every outcome, put off a decision or turn down things you want to do. I use acceptance and commitment therapy (ACT) to help you make choices that reflect what matters to you.</p>
          <a class="rw-text-link" href="/anxiety-counselling-bc/">Explore anxiety counselling</a>
        </article>
      </div>
      <p class="home-unsure"><strong>Unsure where to start?</strong> <a href="/blog/ocd-vs-anxiety/">Read about how OCD and anxiety can overlap</a>, or bring what you’ve noticed to the consultation.</p>
    </div>
  </section>

  <section class="rw-section home-process" id="getting-started" aria-labelledby="process-title">
    <div class="rw-wrap">
      <div class="rw-section-heading"><h2 id="process-title">What happens when we begin</h2></div>
      <p>Paid sessions are live video appointments. You’ll need to be physically in British Columbia when we meet.</p>
      <div class="rw-step-grid">
        <article>
          <h3>Free consultation</h3>
          <p>In a 20-minute phone or video call, we’ll talk about what you’re looking for, how I work and what you’d like to know before deciding whether to book.</p>
        </article>
        <article>
          <h3>First paid session</h3>
          <p>We’ll look at how this affects your day, what you’ve tried and what you’d like to change. If a thought is hard to share, you can start with what happens after it or how much time it takes up.</p>
        </article>
        <article>
          <h3>Ongoing sessions</h3>
          <p>We’ll agree on what to try and review what happens in your week. Progress might mean a shorter morning routine or going ahead with a plan you’ve been avoiding. We can adjust the work together as we learn more.</p>
        </article>
      </div>
      <a class="rw-text-link home-process-link" href="/about/#first-session">Read about the first session</a>
      <a class="rw-text-link home-prep-link" href="/about/#consultation-prep">Prepare for the free consultation</a>
    </div>
  </section>

  <section class="rw-section rw-home-person" id="your-counsellor" aria-labelledby="counsellor-title">
    <div class="rw-wrap rw-introduction">
      <figure class="rw-person">
        ${portrait()}
      </figure>
      <div class="rw-prose">
        <h2 id="counsellor-title">Meet Theekshitha</h2>
        <p>I’m a South Asian woman and a first-generation immigrant. I bring that experience to my work, and I’ll ask what family, faith, culture or identity mean in your life.</p>
        <p>If doubt starts making a religious practice difficult, I’d want to understand what that practice means to you and when it begins to feel driven by a need for certainty.</p>
        <div class="home-counsellor-links">
          <a class="rw-text-link" href="/ocd-therapy-vancouver/#culture-and-family">Read an example about faith and OCD</a>
          <a class="rw-text-link" href="/counsellor/">Read about my background and training</a>
        </div>
      </div>
    </div>
  </section>

  <section class="rw-section home-examples" id="approach" aria-labelledby="examples-title">
    <div class="rw-wrap rw-illustrated">
      <div class="rw-prose">
        <h2 id="examples-title">What we might work on together</h2>
        <h3>When you keep going back to check</h3>
        <p>Imagine closing an email after sending it, then spending lunch reconstructing what you wrote. An ERP plan can change when we discover that the checking has moved from the inbox into your head.</p>
        <p><a class="rw-text-link" href="/erp-therapy-bc/#email-example">Follow this example across two ERP appointments</a></p>
        <p>You can also read about <a href="/blog/mental-compulsions-ocd/">what mental compulsions can look like</a> and <a href="/blog/reassurance-seeking-ocd/">why reassurance may only help for a moment</a>.</p>
        <h3>When you want to help and need a break</h3>
        <p>Say your sister asks you to pick up groceries for a parent on the evening you’d planned to rest. If guilt makes it hard to reply, we can talk through what your family needs, what you can offer and what you want to say.</p>
        <p><a class="rw-text-link" href="/act-therapy-bc/#act-in-sessions">See an example of ACT in a session</a></p>
      </div>
      ${homeArt('home-how-we-treat')}
    </div>
  </section>

  <section class="rw-section rw-home-faq" id="questions" aria-labelledby="questions-title">
    <div class="rw-wrap">
      <div class="rw-section-heading"><h2 id="questions-title">Before you book</h2></div>
      <!-- faq:start -->${homeFaq()}<!-- faq:end -->
    </div>
  </section>

  <section class="rw-closing rw-closing-landscape" aria-labelledby="contact-title">
    ${homeArt('home-davies-mountains')}
    <div class="rw-wrap rw-closing-inner">
      <div>
        <h2 id="contact-title">Start with a conversation</h2>
        <p>Tell me what you’re looking for and ask what you need to know. You can take time after the call to decide whether you’d like to work together.</p>
      </div>
      <a class="rw-button" href="${BOOKING_URL}">Book a free 20-minute consultation</a>
    </div>
  </section>
</main>`;
}

export function practicePageMain(path) {
  if (path === '/about/') {
    const ids = ['consultation', 'first-session', 'philosophy', 'reviewing'];
    const labels = ['GETTING TO KNOW EACH OTHER', 'THE FIRST APPOINTMENT', 'AN INDIVIDUAL PLAN', 'FEEDBACK & ADJUSTMENTS'];
    const steps = WORKING_TOGETHER.map(({ title, body }, index) => ({
      id: ids[index], label: labels[index], title: esc(title), paragraphs: body
    }));
    steps.splice(1, 0, CONSULTATION_PREP);
    return `<main id="main" class="rw-page rw-process">${hero('HOW COUNSELLING WORKS', 'What to expect from counselling at Unravel.', 'The first appointments are a chance to understand what brings you here, ask questions and agree on a direction. I’m Theekshitha Vadladi, the counsellor behind Unravel.')}<div class="rw-wrap"><nav class="rw-jump rw-process-nav" aria-label="On this page">${steps.map(s => `<a href="#${s.id}">${s.title}</a>`).join('')}</nav></div>${practicalFacts()}${steps.map(editorial).join('')}${editorial({ id: 'the-practice', label: 'ABOUT UNRAVEL', title: 'What the name Unravel means.', paragraphs: ['To unravel something is to understand how its threads became tangled. In counselling, that can mean noticing a cycle of doubt and rituals, a familiar response to worry, or an expectation that has become difficult to carry.', 'Change can involve loosening those patterns while keeping the commitments that matter. The direction is personal: being more present with someone you love, completing a task without prolonged checking, or making a decision without waiting for complete confidence.', '<a href="/counsellor/">Read about my background and completed training</a>, or <a href="/low-cost-counselling-bc/">review fees and insurance information</a> before deciding on a consultation.'] })}${closingSection()}</main>`;
  }
  const p = PRACTICE_PAGES[path];
  if (!p) return null;
  return `<main id="main" class="rw-page">${hero(p.label, p.heading, p.lead, p.portrait ? `<figure class="rw-person">${portrait(true)}<figcaption>Theekshitha Vadladi · she/her</figcaption></figure>` : '', p.secondary, p.availabilityNote)}${p.earlyFacts ? practicalFacts() : ''}${p.sections.map(editorial).join('')}${p.earlyFacts ? '' : practicalFacts()}${closingSection(p.closing,p.closingText)}</main>`;
}
