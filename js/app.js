// Renders the home page and case-study pages, and drives hash-based routing.
const YEAR = 2026;

const ICON_TARGET = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="0.9" fill="currentColor" stroke="none"/></svg>`;
const ICON_LOUPE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><line x1="15.3" y1="15.3" x2="20" y2="20"/></svg>`;
const ICON_OVERLAP = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/></svg>`;

const MARQUEE_WORDS = ['Open to new opportunities', 'Say hello', "Let's make something real"];
const MARQUEE_ITEMS = MARQUEE_WORDS.map(w => `<span>${escapeHtml(w)}</span><span class="marquee-dot">&#10022;</span>`).join('');

function escapeHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const FEATURED_IDS = ['scrapster', 'closet', 'jpmc', 'cafeminty'];
const CREATIVE_IDS = ['postcards', '3d'];
const PROJECT_ORDER = [...FEATURED_IDS, ...CREATIVE_IDS];
const COVERS = {
  scrapster: { tone: 'grocer', images: ['assets/scrapster/returning-home.webp', 'assets/scrapster/prototype-recipe-result.webp'], label: 'Scrapster home and recipe result' },
  closet: { tone: 'wardrobe', images: ['assets/closetmind/home.webp', 'assets/closetmind/wardrobe.webp'], label: 'ClosetMind home and wardrobe' },
  cafeminty: { tone: 'cafe', images: ['assets/cafeminty/screen-hero.webp'], label: 'Café Minty homepage' },
  postcards: { tone: 'travel', images: ['assets/postcards/home.webp'], label: 'Travel postcard collection' },
  '3d': { tone: 'bubbli', images: ['assets/3d/final-render-label.webp'], label: 'Bubblipop rendered can' },
};
function projectCover(p) {
  const cover = COVERS[p.id];
  if (!cover) return `<div aria-hidden="true" class="project-cover report-cover"><div class="report-graphic"><small>ENTERPRISE PRODUCT</small><strong>Making reporting easier to access.</strong><div class="report-steps"><span>Discover needs</span><span>Scope essentials</span><span>Deliver &amp; validate</span></div></div></div>`;
  return `<div aria-hidden="true" class="project-cover cover-${cover.tone} ${cover.images.length > 1 ? 'cover-pair' : 'cover-single'}">${cover.images.map((path,i) => `<img src="${path}" alt="${escapeHtml(cover.label)}${cover.images.length > 1 ? ` (${i+1})` : ''}" loading="lazy" decoding="async">`).join('')}</div>`;
}
function projectCard(p) {
  return `
    <a class="project-card" href="${p.page || `#/case/${p.id}`}">
      ${projectCover(p)}
      <div class="project-body">
        <span class="tag-chip">${escapeHtml(p.role)}</span>
        <h3>${escapeHtml(p.title)}</h3>
        <p class="blurb">${escapeHtml(p.blurb)}</p>
        <span class="view-link">View case study <span class="arrow">&rarr;</span></span>
      </div>
    </a>`;
}

function renderHome() {
  const cards = FEATURED_IDS.map(id => projectCard(PROJECTS.find(p => p.id === id))).join('');
  const creativeCards = CREATIVE_IDS.map(id => projectCard(PROJECTS.find(p => p.id === id))).join('');
  return `
    <section class="mesh-zone">
      <div class="hero wrap">
        <div class="hero-copy">
          <div class="badge"><span class="badge-dot"></span>Open to new opportunities</div>
          <h1>Hi, I'm Martha. I bring a product mindset to <span class="accent">human-centered design.</span></h1>
          <p class="hero-role">Senior Product Associate · Dallas, TX</p>
          <p class="hero-desc">Surrounded by people who design and code for a living, I caught the bug. Somewhere along the way, I realized I wanted to do more than manage products. I wanted to design and build them, too.</p>
          <div class="hero-cta">
            <a class="btn-primary" href="#work">See my work</a>
            <a class="btn-secondary" href="assets/resume.pdf" download="Martha-Nguyen-Le-Resume.pdf">Resume</a>
          </div>
        </div>
        <div class="hero-photo-wrap">
          <img class="hero-photo" src="assets/hero.webp" alt="Illustrated portrait of Martha Le">
        </div>
      </div>
    </section>

    <section id="work" class="work-section wrap">
      <div class="section-head">
        <p class="eyebrow">Selected Work</p>
        <h2>Selected design &amp; product work</h2>
        <p>Independent design explorations, collaborative coursework, and professional product experience.</p>
      </div>
      <div class="work-grid">${cards}</div>
      <div class="section-head creative-head"><h2>Creative explorations</h2><p>Other ways I explore visual storytelling, technology, and making things.</p></div>
      <div class="work-grid">${creativeCards}</div>
    </section>

    <section id="about" class="about-section">
      <div class="wrap about-inner">
        <img class="about-photo" src="assets/about.webp" alt="Martha Le">
        <div class="about-copy">
          <p class="eyebrow">About Me</p>
          <h2>A little more about me</h2>
          <p>Hi! I'm a Senior Product Associate in Dallas. I spend my days working with engineers and designers to turn complex requirements into real products. That experience sparked my interest in owning more of the creative process, from understanding what people need to exploring how an experience should work.</p>
          <p>Outside of work, I'm all about traveling. Switzerland and Japan are my favorites so far, and I can't pick a winner. If there's a chance to do something a little scary, like paragliding, I'm probably in. Ask me about it.</p>
          <p>I also like making content. When I travel, I love editing videos, and I'm really into photography and the aesthetics behind it.</p>
        </div>
      </div>
    </section>

    <div class="proposal"><div class="wrap"><section class="edition"><div class="lead"><p class="eyebrow">How I work</p><h2>Questions I ask as I design</h2><p>A few moments that shaped what I built and how I tested it.</p></div><div>
<a class="example" href="./closetmind.html#test"><span class="number">01</span><div><h3>What did they expect to happen?</h3><p>In a ClosetMind walkthrough, someone tapped the suggested outfit to see the pieces. My first prototype stopped there, so I added a detail view.</p><b>ClosetMind · Usability testing</b></div><span class="arrowlink">↗</span></a>
<a class="example" href="./scrapster.html#match"><span class="number">02</span><div><h3>What changes after the first use?</h3><p>In Scrapster, cooking one dinner can change what’s possible tomorrow. I checked the same fried rice recipe before and after using up the rice.</p><b>Scrapster · Interaction design</b></div><span class="arrowlink">↗</span></a>
<a class="example" href="./reporthub.html"><span class="number">03</span><div><h3>What needs to stay familiar?</h3><p>For Report Hub, I worked with UX to keep reports familiar as we moved them into a new platform. Before launch, I checked the build against Figma and tested the reporting flows.</p><b>Report Hub · Product & UX collaboration</b></div><span class="arrowlink">↗</span></a>
</div></section>
<section class="kit"><p class="eyebrow">My toolkit</p><div><div class="toolrow"><strong>Design & build</strong>Figma, Claude Design, Claude Code, HTML & CSS</div><div class="toolrow"><strong>Product delivery</strong>Jira, Confluence, User Acceptance Testing, Agile</div><div class="toolrow"><strong>Creative work</strong>Photography, Canva, Blender, Unreal Engine</div></div></section></div>
<footer id="contact" class="hello"><div class="wrap"><div class="hellomain"><div><p class="eyebrow">Dallas, TX &nbsp; · &nbsp; Open to design roles</p><h2>Let’s talk.</h2><a class="email" href="mailto:marthale2001@gmail.com">marthale2001@gmail.com ↗</a></div>
<svg class="card" viewBox="0 0 300 188" aria-hidden="true"><rect x="1" y="1" width="298" height="186" rx="5" fill="#faf1df"/><rect x="7" y="7" width="286" height="174" rx="2" stroke="#b67882" stroke-width="3" stroke-dasharray="9 7" fill="none"/><path d="M162 33v121m17-56h92m-92 21h92m-92 21h92" stroke="#b9ab9b"/><rect x="223" y="23" width="52" height="59" fill="#f1b8c8" stroke="#faf1df" stroke-dasharray="4 3" stroke-width="3"/><g fill="none" stroke="#5b4139" stroke-linecap="round" stroke-width="2"><circle cx="249" cy="52" r="17"/><path d="M243 45v4m11-4v4m-15 6q10 14 20 0"/></g><g fill="none" stroke="#875762" opacity=".7"><circle cx="215" cy="69" r="20"/><circle cx="215" cy="69" r="16"/><path d="M174 56q8-6 20 0t18 0m-38 6q8-6 20 0t18 0m-38 6q8-6 20 0t18 0"/></g><g fill="#4d3c36" class="sign"><text x="24" y="62" font-size="24">Thanks for</text><text x="24" y="89" font-size="24">stopping by!</text><text x="38" y="139" font-size="32" fill="#974f69">Martha</text></g><path d="M126 127 C114 114 110 131 127 140 C144 123 134 116 126 127Z" stroke="#974f69" stroke-width="1.6" fill="none"/></svg></div>
<div class="bottom"><span>© 2026 Martha Le</span><a href="https://www.linkedin.com/in/marthanle">LinkedIn ↗</a><a href="https://github.com/marthanle">GitHub ↗</a><a href="assets/resume.pdf" download="Martha-Nguyen-Le-Resume.pdf">Résumé ↗</a><a href="#top">Back to top ↑</a></div></div></footer></div>`;
}

// ---- Case-study block renderers ----

function blockStory(b) {
  return `
    <div class="blk">
      ${b.kicker ? `<p class="blk-kicker">${escapeHtml(b.kicker)}</p>` : ''}
      ${b.heading ? `<h3>${escapeHtml(b.heading)}</h3>` : ''}
      <p>${escapeHtml(b.body)}</p>
    </div>`;
}

function blockQuote(b) {
  const points = (b.points || []).map((p, i) => `
    <div>
      <p class="num">${String(i + 1).padStart(2, '0')}</p>
      <p class="text">${escapeHtml(p)}</p>
    </div>`).join('');
  return `
    <div class="blk blk-quote">
      <p class="blk-kicker">${escapeHtml(b.kicker || 'The Problem')}</p>
      <p class="blk-quote-text">"${escapeHtml(b.quote)}"</p>
      <div class="blk-points-grid">${points}</div>
    </div>`;
}

function blockAudience(b) {
  const cards = (b.cards || []).map(c => `
    <div class="audience-card">
      <p class="title">${escapeHtml(c.title)}</p>
      <p class="body">${escapeHtml(c.body)}</p>
    </div>`).join('');
  return `
    <div class="blk">
      <p class="blk-kicker">Who It's For</p>
      <h3>${escapeHtml(b.heading)}</h3>
      <div class="audience-grid">${cards}</div>
    </div>`;
}

function blockDivider(b) {
  return `
    <div class="blk-divider">
      ${b.num ? `<p class="num">${escapeHtml(b.num)}</p>` : ''}
      <div>
        <p class="kicker">${escapeHtml(b.kicker)}</p>
        <p class="title">${escapeHtml(b.title)}</p>
      </div>
    </div>`;
}

function blockImageNote(b) {
  const gallery = (b.images || []).length ? `
    <div class="imagenote-grid${b.wide ? ' imagenote-grid--wide' : ''}${b.cols3 ? ' imagenote-grid--cols3' : ''}${b.cols2 ? ' imagenote-grid--cols2' : ''}">
      ${b.images.map(img => `
        <figure>
          <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt || '')}">
          ${img.caption ? `<figcaption>${escapeHtml(img.caption)}</figcaption>` : ''}
        </figure>`).join('')}
    </div>` : '';
  return `
    <div class="blk blk-imagenote">
      <h3>${escapeHtml(b.heading)}</h3>
      <p class="note">${escapeHtml(b.note)}</p>
      ${gallery}
    </div>`;
}

function blockVideo(b) {
  return `
    <div class="blk blk-video">
      ${b.heading ? `<h3>${escapeHtml(b.heading)}</h3>` : ''}
      ${b.note ? `<p class="note">${escapeHtml(b.note)}</p>` : ''}
      <video class="blk-video-player" src="${escapeHtml(b.src)}" controls playsinline preload="metadata"${b.poster ? ` poster="${escapeHtml(b.poster)}"` : ''}></video>
    </div>`;
}

function blockColumns(b) {
  const items = (b.items || []).map(it => `
    <div>
      <p class="title">${escapeHtml(it.title)}</p>
      <p class="body">${escapeHtml(it.body)}</p>
    </div>`).join('');
  return `
    <div class="blk">
      <h3>${escapeHtml(b.heading)}</h3>
      <div class="columns-grid">${items}</div>
    </div>`;
}

function blockFeatures(b) {
  const items = (b.items || []).map(it => `
    <div class="feature-card">
      <p class="title">${escapeHtml(it.title)}</p>
      <p class="body">${escapeHtml(it.body)}</p>
    </div>`).join('');
  return `
    <div class="blk">
      <h3>${escapeHtml(b.heading)}</h3>
      <div class="features-grid">${items}</div>
    </div>`;
}

function blockBeforeAfter(b) {
  const gallery = (b.beforeSrc || b.afterSrc) ? `
    <div class="beforeafter-grid">
      <div>
        <p class="col-label">Before</p>
        ${b.beforeSrc ? `<img src="${escapeHtml(b.beforeSrc)}" alt="${escapeHtml(b.beforeAlt || 'Before')}">` : imgSlot('No before image')}
      </div>
      <div>
        <p class="col-label">After</p>
        ${b.afterSrc ? `<img src="${escapeHtml(b.afterSrc)}" alt="${escapeHtml(b.afterAlt || 'After')}">` : imgSlot('No after image')}
      </div>
    </div>` : '';
  return `
    <div class="blk">
      <h3>${escapeHtml(b.heading)}</h3>
      <p class="beforeafter-sub" style="${gallery ? '' : 'margin-bottom:0;'}">${escapeHtml(b.title)}</p>
      ${gallery}
    </div>`;
}

function imgSlot(placeholder) {
  return `<div class="img-slot">${escapeHtml(placeholder)}</div>`;
}

function blockReflection(b) {
  return `
    <div class="reflection-block">
      <p class="blk-kicker accent">Reflection</p>
      <p class="quote">"${escapeHtml(b.quote)}"</p>
      <div class="two-col">
        <div>
          <p class="head">If I Kept Going</p>
          <p class="body">${escapeHtml(b.keepGoing)}</p>
        </div>
        <div>
          <p class="head">What I'd Do Differently</p>
          <p class="body">${escapeHtml(b.differently)}</p>
        </div>
      </div>
    </div>`;
}

function blockWorkingWithAI(b) {
  const helped = (b.helped || []).map(h => `<li>${escapeHtml(h)}</li>`).join('');
  const fellShort = (b.fellShort || []).map(f => `<li>${escapeHtml(f)}</li>`).join('');
  return `
    <div class="blk">
      <p class="blk-kicker">Process, Honestly</p>
      <h3>${escapeHtml(b.heading)}</h3>
      <div class="two-col">
        <div>
          <p class="head">Where It Helped</p>
          <ul>${helped}</ul>
        </div>
        <div>
          <p class="head">Where It Fell Short</p>
          <ul>${fellShort}</ul>
        </div>
      </div>
    </div>`;
}

function blockStyleDirections(b) {
  const dirs = (b.directions || []).map(d => {
    const swatches = (d.palette || []).map(c => `<div class="sw" style="background:${c};"></div>`).join('');
    return `
      <div class="direction-card">
        <div class="head-row">
          <p class="title">${escapeHtml(d.title)}</p>
          ${d.chosen ? `<span class="chosen-badge">Final Direction</span>` : ''}
        </div>
        <p class="sub">${escapeHtml(d.sub)}</p>
        <div class="direction-meta">
          <div class="palette-swatches">${swatches}</div>
          <p class="type">${escapeHtml(d.type)}</p>
        </div>
        <p class="verdict">${escapeHtml(d.verdict)}</p>
      </div>`;
  }).join('');
  return `
    <div class="blk">
      <p class="blk-kicker accent">${escapeHtml(b.kicker || 'Style Directions')}</p>
      <h3>${escapeHtml(b.heading)}</h3>
      <div class="style-directions">${dirs}</div>
      <p class="blend-logic">${escapeHtml(b.blendLogic)}</p>
    </div>`;
}

function blockColorDecision(b) {
  const options = (b.options || []).map(o => {
    const swatches = (o.swatches || []).map(sw => `
      <div class="swatch-item">
        <div class="bar" style="background:${sw.color};"></div>
        <p class="label">${escapeHtml(sw.label)}</p>
      </div>`).join('');
    return `
      <div class="color-option">
        <div class="head-row">
          <p class="title">${escapeHtml(o.title)}</p>
          ${o.chosen ? `<span class="chosen-badge">Chosen</span>` : ''}
        </div>
        <p class="sub">${escapeHtml(o.sub)}</p>
        <div class="swatch-grid">${swatches}</div>
        <p class="verdict">${escapeHtml(o.verdict)}</p>
      </div>`;
  }).join('');
  return `
    <div class="blk">
      <p class="blk-kicker accent">The Color Decision</p>
      <h3>${escapeHtml(b.heading)}</h3>
      <p>${escapeHtml(b.intro)}</p>
      <div class="color-decision-options">${options}</div>
      <div class="two-col">
        <div>
          <p class="head">Why This One</p>
          <p class="body">${escapeHtml(b.criteria)}</p>
        </div>
        <div>
          <p class="head">The Tradeoff I Accepted</p>
          <p class="body">${escapeHtml(b.tradeoff)}</p>
        </div>
      </div>
      <p class="color-decision-close">${escapeHtml(b.close)}</p>
    </div>`;
}

const BLOCK_RENDERERS = {
  story: blockStory,
  quote: blockQuote,
  audience: blockAudience,
  divider: blockDivider,
  imageNote: blockImageNote,
  video: blockVideo,
  columns: blockColumns,
  features: blockFeatures,
  beforeAfter: blockBeforeAfter,
  reflectionBlock: blockReflection,
  workingWithAI: blockWorkingWithAI,
  styleDirections: blockStyleDirections,
  colorDecision: blockColorDecision,
};

function renderCase(project) {
  const idx = PROJECT_ORDER.indexOf(project.id);
  const next = PROJECTS.find(p => p.id === PROJECT_ORDER[(idx + 1) % PROJECT_ORDER.length]);
  const hasBlocks = !!(project.blocks && project.blocks.length);

  const blocksHtml = hasBlocks
    ? project.blocks.map((b, i) => (BLOCK_RENDERERS[b.type] || (() => ''))(b, project.id, i)).join('')
    : '';

  const genericSectionsHtml = !hasBlocks && project.sections
    ? project.sections.map(sec => `
        <div class="case-section">
          <h3>${escapeHtml(sec.heading)}</h3>
          <p>${escapeHtml(sec.body)}</p>
        </div>`).join('')
    : '';

  const learnedHtml = !hasBlocks ? `
    <div class="learned-box">
      <p class="eyebrow">What I Learned</p>
      <p class="body">${escapeHtml(project.reflection)}</p>
    </div>` : '';

  const liveLinkHtml = project.liveUrl ? `
    <a class="case-live-link" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener">${escapeHtml(project.liveLabel || 'View Live Site')} &#8599;</a>` : '';
  const repoLinkHtml = project.repoUrl ? `
    <a class="case-live-link case-live-link--ghost" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener">View Code &#8599;</a>` : '';
  const extraLinksHtml = (project.extraLinks || []).map(l => `
    <a class="case-live-link case-live-link--ghost" href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.label)} &#8599;</a>`).join('');
  const linksHtml = (liveLinkHtml || extraLinksHtml || repoLinkHtml) ? `<div class="case-links">${liveLinkHtml}${extraLinksHtml}${repoLinkHtml}</div>` : '';

  return `
    <div class="case-page">
      <a class="case-back" href="#/">&larr; All projects</a>
      <span class="tag-chip" style="margin-bottom:16px;display:inline-block;">${escapeHtml(project.tag)}</span>
      <h1>${escapeHtml(project.title)}</h1>
      <div class="case-meta">
        <div><p class="label">Role</p><p class="value">${escapeHtml(project.role)}</p></div>
        <div><p class="label">Timeline</p><p class="value">${escapeHtml(project.timeline)}</p></div>
        <div><p class="label">Tools</p><p class="value">${escapeHtml(project.tools)}</p></div>
      </div>
      ${linksHtml}
      <p class="case-overview">${escapeHtml(project.overview)}</p>
      ${COVERS[project.id] ? `<div class="case-preview">${projectCover(project)}</div>` : ''}
      ${blocksHtml}
      ${genericSectionsHtml}
      ${learnedHtml}
      <div class="next-project">
        <p class="label">Next Project</p>
        <a href="${next.page || `#/case/${next.id}`}">${escapeHtml(next.title)} &rarr;</a>
      </div>
    </div>`;
}

// ---- Router ----

const app = document.getElementById('app');
const navHome = document.getElementById('nav-home');
const navBack = document.getElementById('nav-back');

// In-page anchors (#work, #about, #contact, ...) should scroll natively,
// not trigger a route re-render that would replace the target mid-scroll.
const ROUTE_HASH = /^#\/(?:case\/[\w-]+)?$/;

function render() {
  const hash = window.location.hash || '#/';
  if (app.childElementCount > 0 && !ROUTE_HASH.test(hash)) return;
  const caseMatch = hash.match(/^#\/case\/([\w-]+)/);
  if (caseMatch) {
    const project = PROJECTS.find(p => p.id === caseMatch[1]);
    // Keep incoming links to the original hash-based case studies working.
    if (project?.page) {
      window.location.replace(project.page);
      return;
    }
    if (project) {
      app.innerHTML = renderCase(project);
      navHome.classList.add('hidden');
      navBack.classList.remove('hidden');
      window.scrollTo(0, 0);
      document.title = `${project.title} | Martha Le`;
      return;
    }
  }
  app.innerHTML = renderHome();
  navHome.classList.remove('hidden');
  navBack.classList.add('hidden');
  document.title = 'Martha Le | Product Design Portfolio';
}

window.addEventListener('hashchange', () => { render(); updateScrollProgress(); });
render();

// ---- Scroll progress underline ----

const scrollProgress = document.getElementById('scroll-progress');

function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
}

window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);
updateScrollProgress();

// ---- Magnetic nav pill ----

const navPill = document.getElementById('nav-pill');
const navPillLinks = document.querySelectorAll('#nav-home a:not(.nav-resume)');

navPillLinks.forEach((link) => {
  link.addEventListener('mouseenter', () => {
    navPill.style.width = `${link.offsetWidth}px`;
    navPill.style.transform = `translateX(${link.offsetLeft}px)`;
    navPill.style.opacity = '1';
  });
});
navHome.addEventListener('mouseleave', () => { navPill.style.opacity = '0'; });

// ---- Sparkle burst (logo + resume links) ----

function spawnSparkles(x, y) {
  const chars = ['✦', '✧', '❁'];
  const colors = ['var(--accent)', 'oklch(70% 0.09 260)', 'oklch(72% 0.08 150)'];
  for (let i = 0; i < 8; i++) {
    const el = document.createElement('span');
    el.className = 'sparkle-particle';
    el.textContent = chars[Math.floor(Math.random() * chars.length)];
    el.style.color = colors[Math.floor(Math.random() * colors.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = 36 + Math.random() * 40;
    el.style.setProperty('--sx', `${x}px`);
    el.style.setProperty('--sy', `${y}px`);
    el.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    el.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 700);
  }
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('.brand, a[href="assets/resume.pdf"]');
  if (trigger) spawnSparkles(e.clientX, e.clientY);
});
