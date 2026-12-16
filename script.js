/* ================================================================
   Content lives here. Edit these arrays to update the site.
   ================================================================ */

const GH = 'https://github.com/zk19604/';

const PROJECTS = [
  {
    id: 'storagehub', ref: 'ZK-01', name: 'StorageHub', cats: ['mac'], tag: 'macOS app',
    glyph: 'disk', lang: 'SWIFT',
    one: 'A native macOS menu bar app that frees disk space safely, shows per-app memory and CPU, and watches the Mac’s health.',
    desc: 'A Mac menu bar app that frees up disk space and shows you exactly what it will remove first.',
    metrics: [['0', 'Network calls'], ['Trash', 'Never rm by default']],
    stats: [['Preview', 'Before any delete'], ['Trash', 'Default, logged'], ['0', 'Telemetry'], ['14+', 'macOS, Intel + Apple silicon']],
    stack: ['Swift', 'SwiftUI', 'macOS', 'Homebrew tap'],
    sections: [
      ['Problem', '<p>Caches, build folders and leftovers (Xcode DerivedData, simulators, node_modules, Docker, Homebrew, model caches) fill a developer’s disk without anyone noticing. Most cleaners delete first and explain later.</p>'],
      ['Approach', '<p>Deletion safety is the core of the product. There is only one way to remove anything: <code>Scan → Preview → Confirm → Trash → Log</code>. Every target comes from a registry with a safety tier (safe, review, manual only) instead of a guess.</p>'],
      ['Also', '<p>Per-app memory and CPU, thermal state, checks for unusual processes and startup items, and a weekly report. It has light and dark modes and is styled like a printed spec sheet (that design is where this site’s look comes from).</p>'],
    ],
    links: [['Website', 'https://mac-os-storage-hub.vercel.app/'], ['Download', GH + 'mac-storage-hub/releases/latest'], ['GitHub', GH + 'mac-storage-hub']],
  },
  {
    id: 'island', ref: 'ZK-02', name: 'Dynamic Island', cats: ['mac'], tag: 'macOS app',
    glyph: 'island', lang: 'SWIFT',
    one: 'A Dynamic Island for the Mac notch, with Now Playing, clipboard history and quick notes.',
    desc: 'A Dynamic Island for the MacBook notch, with music controls, clipboard history and notes.',
    metrics: [['~300ms', 'Collapse delay'], ['0', 'Network access']],
    stats: [['Now Playing', 'Any source'], ['Clipboard', '5 recent + pinned'], ['Notes', '6, autosaved']],
    stack: ['Swift', 'AppKit', 'SwiftUI'],
    sections: [
      ['What it does', '<p>A black pill sits around the notch. Hover over it and it springs open with artwork, a live scrubber and playback controls for whatever is playing. While music plays, the collapsed island shows an animated waveform.</p>'],
      ['Details', '<ul><li>Clipboard tab: the 5 most recent items, with pinning, search and “clear all” (pinned items stay).</li><li>It stays open while you type and collapses about 300 ms after the pointer leaves.</li><li>Everything stays on the Mac: no network, no analytics, no accounts.</li></ul>'],
    ],
    links: [['Website', 'https://dynamic-island-mac-os.vercel.app/'], ['GitHub', GH + 'dynamic-island']],
  },
  {
    id: 'deflake', ref: 'ZK-03', name: 'Deflake', cats: ['ai', 'backend'], tag: 'AI agent', caseStudy: true,
    glyph: 'flaky', lang: 'PY',
    one: 'A multi-agent service that works out why a pytest test is flaky, proposes a fix, proves it in a sandbox and only then opens a pull request.',
    desc: 'An agent that finds why CI tests are flaky, then proves its fix before it opens a PR.',
    metrics: [['10×', 'Samples per failure'], ['20×', 'Reruns per patch']],
    stats: [['10×', 'Samples per failing test'], ['20×', 'Reruns of each patch'], ['≥0.7', 'Diagnosis confidence to open a PR'], ['256MB / 1 CPU', 'Sandbox, no network']],
    stack: ['Python', 'FastAPI', 'LangGraph', 'Docker', 'PostgreSQL', 'pgvector', 'GitHub API', 'MCP'],
    sections: [
      ['Problem', '<p>Flaky tests teach teams to hit “re-run” and move on. The real cause (ordering, timing, shared state, a dependency) stays buried, and an LLM that guesses at a fix only adds noise unless something checks it.</p>'],
      ['Approach', '<p>I built a LangGraph pipeline: <code>detect → ingest context → diagnose → dependency research → suggest fix → review gate → verify → PR or escalate</code>.</p><ul><li>The detector samples a failing test 10 times to confirm it really is flaky.</li><li>Diagnosis reasons over the source, the diff and the run history (indexed with pgvector), and every claim has to be backed by a tool result.</li><li>The proposed patch is rerun 20 times in a scratch copy before anything reaches GitHub.</li></ul>'],
      ['Hard parts', '<ul><li><b>Running untrusted code safely.</b> Verification runs in network-isolated, read-only Docker containers capped at 256 MB and 1 CPU.</li><li><b>Webhooks under load.</b> The GitHub Actions handler checks HMAC signatures, drops duplicate deliveries, rate-limits per installation, and returns a 202 straight away while jobs wait in a bounded queue.</li><li><b>Knowing when to stop.</b> A PR is opened only when the patched test is stable and diagnosis confidence is at least 0.7. Otherwise the run escalates to a human.</li></ul>'],
      ['Result', '<p>An end-to-end service with an SSE dashboard, a webhook path and MCP tools for diagnosis. The README says it plainly: a verified result is evidence, not a mathematical proof of stability.</p>'],
    ],
    links: [['GitHub', GH + 'deflake']],
  },
  {
    id: 'rpa', ref: 'ZK-04', name: 'Research Paper Analyser', cats: ['ai', 'backend'], tag: 'RAG', caseStudy: true,
    glyph: 'pages', lang: 'PY',
    one: 'A reading assistant for academic PDFs. Its answers cite page numbers, it fact-checks itself, and it builds a knowledge graph across papers.',
    desc: 'Ask questions about a research paper and get answers with page citations that are checked against the source.',
    metrics: [['[p.N]', 'Inline citations'], ['13', 'Graph relations']],
    stats: [['Hybrid', 'Vector + BM25, RRF'], ['2-pass', 'Claim checking'], ['13', 'Relations in ontology'], ['Live', 'Hugging Face Spaces']],
    stack: ['Python', 'FastAPI', 'ChromaDB', 'BM25', 'PyMuPDF', 'Tesseract', 'Docker'],
    sections: [
      ['Problem', '<p>Generic “chat with your PDF” tools lose a paper’s structure, can’t say where an answer came from, and state made-up claims with full confidence. With research papers, you need to be able to check every answer.</p>'],
      ['Approach', '<ul><li><b>Layout-aware ingestion:</b> PyMuPDF reads font size and weight to find real section headers, and scanned pages fall back to Tesseract OCR.</li><li><b>Section-aware chunking:</b> tables, figure captions and individual references become their own chunks, each tagged with its page and section.</li><li><b>Hybrid retrieval:</b> ChromaDB vector search and BM25 are merged with Reciprocal Rank Fusion, then reranked by an LLM.</li></ul>'],
      ['Hard parts', '<ul><li><b>Grounding:</b> every answer carries inline <code>[p.N]</code> citations, and a second pass flags any claim the cited chunks don’t support.</li><li><b>Knowledge graphs:</b> extraction is limited to a 13-relation schema with confidence scores and human review. Graphs from different papers are merged through fuzzy entity resolution, so shared methods and datasets connect the papers that use them.</li></ul>'],
      ['Result', '<p>Deployed and usable on Hugging Face Spaces: upload a paper, ask questions, and look through the graph.</p>'],
    ],
    links: [['Live demo', 'https://zk19604-research-paper-analyser.hf.space/'], ['GitHub', GH + 'research-paper-analyser']],
  },
  {
    id: 'orbit', ref: 'ZK-05', name: 'or-bit', cats: ['ai', 'web', 'backend'], tag: 'Hackathon', caseStudy: true,
    glyph: 'nodes', lang: 'TS',
    one: 'A multi-tenant visual workflow builder. Teams connect trigger and action nodes, and a browser agent runs them as a durable job.',
    desc: 'Drag nodes into a graph and a browser agent runs it, with live status for every node.',
    metrics: [['DAG', 'Topo-sort executor'], ['SSRF', 'Guarded URLs']],
    stats: [['Multi-tenant', 'Clerk organisations'], ['Durable', 'Trigger.dev runs'], ['Live', 'Per-node status'], ['Hardened', 'SSRF + prompt injection']],
    stack: ['TypeScript', 'Next.js 16', 'Trigger.dev', 'Stagehand', 'Clerk', 'Zod', 'Railway'],
    sections: [
      ['Problem', '<p>Browser automation usually means writing brittle scripts and selectors. I wanted anyone on a team to be able to give a browser agent a job by drawing a graph.</p>'],
      ['Approach', '<p>I made the architecture decisions and used Codex to turn each one into typed code:</p><ul><li>Multi-tenant isolation with Clerk organisations and a tenant-scoped query layer.</li><li>One shared Chromium session per durable run, driven by Stagehand.</li><li>Template tokens as the data contract between nodes.</li></ul>'],
      ['Hard parts', '<ul><li><b>A deterministic executor:</b> a topological sort that rejects cycles and graphs with more than one trigger before any browser work starts.</li><li><b>SSRF guard:</b> “Open URL” targets are resolved through DNS, and private, loopback and link-local ranges are rejected, including IPv6 and IPv4-mapped forms.</li><li><b>Prompt-injection hardening:</b> user instructions and scraped page data are wrapped in <code>&lt;untrusted-data&gt;</code> delimiters, so a page can’t hijack the agent.</li></ul>'],
      ['Result', '<p>Shipped and live on Railway, with a demo video in the repo.</p>'],
    ],
    links: [['Live', 'https://or-bit-production.up.railway.app'], ['GitHub', GH + 'or-bit']],
  },
  {
    id: 'resuflow', ref: 'ZK-06', name: 'ResuFlow', cats: ['web', 'ai'], tag: 'Full-stack',
    glyph: 'resume', lang: 'TS',
    one: 'Turns a PDF or DOCX resume into a deployed portfolio site, with selectable layouts and a QR code.',
    desc: 'Upload a resume as PDF or DOCX and get back a live portfolio site.',
    metrics: [['Gemini', 'Schema-valid JSON'], ['1-click', 'Deploy']],
    stats: [['PDF / DOCX', 'Input'], ['JSON', 'Schema-validated'], ['Vercel / Netlify', 'Deploy targets']],
    stack: ['TypeScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Gemini API'],
    sections: [
      ['What it does', '<p>The Gemini API parses the resume into JSON that is validated against a schema, so a bad parse never reaches the template. From there you pick a layout and deploy a portfolio to Vercel or Netlify, with a QR code to share it.</p>'],
    ],
    links: [['Live demo', 'https://resuflow-three.vercel.app'], ['GitHub', GH + 'resuflow']],
  },
];

/* Smaller projects shown in the "Also built" index. [name, one line, stack, github repo, live url?] */
const ALL = [
  ['LeetCode Sync', 'A Chrome extension that commits each accepted LeetCode solution to GitHub.', 'JavaScript', 'leetcode-extension'],
  ['Home Service App', 'An Android app for booking home services, with roles for users, providers and admins.', 'Java · Android', 'home-service-app'],
  ['Developer SaaS', 'A rate-limited API platform: API keys, a metered gateway, and usage streamed live to a dashboard.', 'TypeScript', 'developer-saas', 'https://developer-saas.vercel.app'],
  ['DropTheDB', 'A music social platform on the Spotify API, with playlists, friends and recommendations.', 'JavaScript · SQL', 'dropthedb'],
  ['Console Solitaire', 'Klondike Solitaire in the terminal, built on custom data structures.', 'C++', 'console-solitaire'],
  ['Console Social Media', 'A social media simulation in the console, built to practise OOP.', 'C++', 'console-social-media'],
  ['12 Beads', 'A twelve-beads board game in the console.', 'C++', '12-beads-board-game'],
  ['Sudoku', 'Sudoku written in Assembly.', 'Assembly', 'sudoku-game'],
];

const JOBS = [
  { when: 'Sep 2026 – Present', now: true, role: 'Software Engineer', org: 'InfoTech Group', where: 'Lahore', bullets: [], stack: [] },
  {
    when: 'Jun – Aug 2026', role: 'Software Engineering Intern', org: 'Tintash', where: 'Remote',
    bullets: [
      'Built the Merit Heartbeat Portal from scratch, with authentication and a Platforms Overview dashboard that runs live health checks for 6 app groups across 3 environments.',
      'Mapped 6 Travel Shop dependencies (Payment, Loyalty, Autologin, Vendors API, CDN, Web) into monitoring and fixed shared status-cache bugs that skewed health reports.',
      'Added 3 purchase-funnel analytics events, built a storefront product page, shipped a Figma-designed tenant switcher (v4) in 2 top bars, and wrote Playwright E2E tests and a KYB onboarding script.',
    ],
    stack: ['Monitoring', 'Playwright', 'Analytics', 'Figma'],
  },
  {
    when: 'Jan – May 2026', role: 'Software Engineer Intern', org: 'AICE XPERT', where: 'Lahore',
    bullets: [
      'Shipped card management, QR customisation and NFC features for a live B2B SaaS platform used by 5,000+ professionals.',
      'Replaced third-party QR tooling with a live-preview component that renders QR codes with 20+ dot shapes, gradients and logos.',
      'Built a REST pipeline of 10+ endpoints for stakeholder analytics, working in a 4-person Agile team.',
    ],
    stack: ['Next.js', 'Express', 'Supabase', 'REST'],
  },
  {
    when: 'Jan 2026 – Present', now: true, role: 'Teaching Assistant', org: 'FAST NUCES', where: 'Lahore',
    bullets: ['Database Systems (CS2005), Spring 2026.', 'Computer Networks (CS3001), Fall 2026.'],
    stack: ['SQL', 'Networking'],
  },
  {
    when: 'Jul – Aug 2025', role: 'Software Engineering Intern', org: 'InfoTech Group', where: 'Lahore',
    bullets: [
      'Split a monolith into 5+ independently deployable Spring Boot microservices, following SOLID and clean architecture.',
      'Set up Netflix Eureka service discovery and an API Gateway that brought 10+ endpoints together, for fault tolerance and observability.',
    ],
    stack: ['Java', 'Spring Boot', 'Eureka', 'API Gateway'],
  },
];

/* [code, category, stack, used in] */
const SKILLS = [
  ['01', 'Languages', ['Python', 'TypeScript', 'JavaScript', 'Java', 'C++', 'SQL', 'Swift'], ['Deflake', 'or-bit', 'StorageHub']],
  ['02', 'Frontend', ['React', 'Next.js', 'three.js', 'Figma to code'], ['AICE XPERT', 'Tintash', 'ResuFlow']],
  ['03', 'Backend', ['Node.js', 'Express', 'Fastify', 'FastAPI', 'Spring Boot', 'REST', 'GraphQL', 'WebSockets'], ['InfoTech', 'Developer SaaS']],
  ['04', 'AI / LLM', ['RAG', 'LangGraph', 'BM25 + RRF', 'LLM reranking', 'MCP', 'Gemini', 'Groq'], ['Paper Analyser', 'Deflake']],
  ['05', 'Data', ['PostgreSQL', 'pgvector', 'Redis', 'MongoDB', 'Supabase', 'ChromaDB'], ['Deflake', 'AICE XPERT']],
  ['06', 'Infra & test', ['Docker', 'BullMQ', 'Playwright', 'GitHub Actions', 'Vercel', 'Railway'], ['Deflake', 'Tintash']],
  ['07', 'Native', ['SwiftUI', 'AppKit', 'Chrome MV3'], ['StorageHub', 'Dynamic Island']],
];

/* ================================================================
   Rendering
   ================================================================ */

const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const GLYPHS = {
  flaky: () => {
    const red = new Set([3, 7, 12]);
    return `<div class="glyph g-flaky">${Array.from({ length: 15 }, (_, i) =>
      `<i class="${red.has(i) ? 'f' : ''}" style="animation-delay:${(i % 5) * .12}s"></i>`).join('')}</div>`;
  },
  pages: () => `<div class="glyph g-pages"><i></i><i></i><i></i><b>[p.7]</b></div>`,
  nodes: () => `<svg class="glyph g-nodes" viewBox="0 0 150 70">
      <path d="M34 35 H58 M92 35 C104 35 104 14 116 14 M92 35 C104 35 104 56 116 56"/>
      <rect x="2" y="25" width="32" height="20"/><rect x="58" y="25" width="34" height="20"/>
      <rect x="116" y="4" width="32" height="20"/><rect x="116" y="46" width="32" height="20"/>
      <circle r="3"><animateMotion dur="2.4s" repeatCount="indefinite" path="M34 35 H58 M92 35 C104 35 104 14 116 14"/></circle>
    </svg>`,
  disk: () => `<div class="glyph g-disk">
      <div><span>DerivedData</span><span>8.2G</span></div><span class="bar safe" style="--w:70%"></span>
      <div><span>node_modules</span><span>4.1G</span></div><span class="bar" style="--w:42%"></span>
    </div>`,
  island: () => `<div class="glyph g-island"><i></i><i></i><i></i></div>`,
  resume: () => `<div class="glyph g-resume"><span class="doc"></span><span class="ar">→</span><span class="site"><i></i><i></i><i></i><i></i></span></div>`,
  svc: () => `<div class="glyph g-svc"><i></i><i></i><i></i><i></i></div>`,
  stack: () => `<div class="glyph g-stack">${Array.from({ length: 5 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>`,
};

function card(p, i) {
  const el = document.createElement('article');
  el.className = 'card';
  el.dataset.id = p.id;
  el.style.animationDelay = `${i * 50}ms`;
  el.innerHTML = `
    <div class="card__top">
      <span>${p.ref}</span>
      ${p.caseStudy ? '<span class="card__case">CASE STUDY</span>' : ''}
      <span class="tag">${esc(p.tag)}</span>
    </div>
    <div class="card__stage">${GLYPHS[p.glyph]()}<span class="card__name">${esc(p.name)}</span><span class="card__grip" aria-hidden="true">⠿</span></div>
    <div class="card__src">
      <div><span>SUMMARY</span><span>${p.lang}</span></div>
      <p class="card__desc">${esc(p.desc)}</p>
    </div>
    <div class="card__metrics">
      ${p.metrics.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}
      <span class="arrow card__open" aria-hidden="true">→</span>
    </div>
    <button class="card__hit" data-open="${p.id}" aria-label="Open ${esc(p.name)} details"></button>`;
  return el;
}

/* the "also built" card opens the full project index */
const ALSO = {
  id: 'all', ref: 'ZK-++', name: 'Also built', tag: 'Index', glyph: 'stack', lang: `${ALL.length} PROJECTS`,
  desc: 'More projects, from Sudoku in Assembly to an Android booking app, each with a GitHub link.',
  metrics: [[String(ALL.length), 'More projects'], [String(new Set(ALL.flatMap(a => a[2].split(' · '))).size), 'Languages & stacks']],
  cats: ['ai', 'backend', 'mac', 'web'], stack: [],
};

const state = { filter: 'all', q: '', order: null };

function renderGrid() {
  const grid = $('#grid');
  const q = state.q.trim().toLowerCase();
  let list = [...PROJECTS, ALSO].filter(p =>
    (state.filter === 'all' || p.cats.includes(state.filter)) &&
    (!q || p === ALSO || [p.name, p.desc, p.tag, ...p.stack].join(' ').toLowerCase().includes(q)));
  if (q && list.length === 1) list = [];
  if (state.order) list.sort((a, b) => state.order.indexOf(a.id) - state.order.indexOf(b.id));
  grid.replaceChildren(...list.map(card));
  $('#empty').hidden = list.length > 0;
}

/* ---------- drag to reorder (mouse / pen; touch keeps normal scrolling) ---------- */
function enableDrag(grid) {
  let d = null;            // { c, ox, oy, on, px, py }  ox/oy = grab point in page coords
  let raf = 0;
  const EDGE = 90, MAX_SPEED = 18;

  // where the card would sit with no drag transform (inline 'none' also beats :hover)
  const natural = el => { const t = el.style.transform; el.style.transform = 'none'; const r = el.getBoundingClientRect(); el.style.transform = t; return r; };
  const place = () => {
    const dx = d.px + scrollX - d.ox, dy = d.py + scrollY - d.oy;
    d.c.style.transform = `translate(${dx}px, ${dy}px) rotate(1.2deg)`;
  };

  function update() {
    place();
    d.c.style.visibility = 'hidden';
    const over = document.elementFromPoint(d.px, d.py)?.closest('.card');
    d.c.style.visibility = '';
    if (!over || over === d.c || over.parentNode !== grid) return;
    if (over.getAnimations().some(a => a.playState === 'running')) return; // still sliding into place

    const others = [...grid.children].filter(n => n !== d.c);
    const before = new Map(others.map(n => [n, n.getBoundingClientRect()]));
    const n0 = natural(d.c);
    const kids = [...grid.children];
    grid.insertBefore(d.c, kids.indexOf(d.c) < kids.indexOf(over) ? over.nextSibling : over);
    const n1 = natural(d.c);
    d.ox += n1.left - n0.left; d.oy += n1.top - n0.top;   // keep the card under the pointer
    place();
    others.forEach(n => {
      const a = before.get(n), b = n.getBoundingClientRect();
      if (a.left !== b.left || a.top !== b.top)
        n.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: 'none' }],
          { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' });
    });
  }

  // auto-scroll near the top / bottom edge while dragging
  function tick() {
    if (!d?.on) return;
    let v = 0;
    if (d.py < EDGE) v = -MAX_SPEED * (1 - d.py / EDGE);
    else if (d.py > innerHeight - EDGE) v = MAX_SPEED * (1 - (innerHeight - d.py) / EDGE);
    if (v) { scrollBy(0, v); update(); }
    raf = requestAnimationFrame(tick);
  }

  function start() {
    d.on = true;
    grid.querySelectorAll('.card').forEach(c => (c.style.animation = 'none')); // entrance animation would fight the drag
    d.c.classList.add('is-dragging');
    document.body.classList.add('is-dragging');
    raf = requestAnimationFrame(tick);
  }

  function end(cancelled) {
    if (!d) return;
    if (d.on) {
      cancelAnimationFrame(raf);
      const m = /translate\(([-\d.]+)px, ([-\d.]+)px\)/.exec(d.c.style.transform);
      d.c.style.transform = '';
      d.c.classList.remove('is-dragging');
      document.body.classList.remove('is-dragging');
      if (m) d.c.animate([{ transform: `translate(${m[1]}px, ${m[2]}px)` }, { transform: 'none' }], { duration: 200, easing: 'cubic-bezier(.2,.8,.2,1)' });
      const ids = [...grid.children].map(n => n.dataset.id);
      state.order = [...ids, ...[...PROJECTS, ALSO].map(p => p.id).filter(id => !ids.includes(id))];
      if (!cancelled) {
        // swallow the click that follows a drag so it doesn't open the card
        const swallow = ev => { ev.stopPropagation(); ev.preventDefault(); };
        window.addEventListener('click', swallow, { capture: true, once: true });
        setTimeout(() => window.removeEventListener('click', swallow, { capture: true }), 0);
      }
    }
    d = null;
  }

  grid.addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.pointerType === 'touch') return;
    const c = e.target.closest('.card');
    if (!c) return;
    e.preventDefault(); // no text selection / native drag
    d = { c, ox: e.clientX + scrollX, oy: e.clientY + scrollY, px: e.clientX, py: e.clientY, on: false };
  });
  window.addEventListener('pointermove', e => {
    if (!d) return;
    d.px = e.clientX; d.py = e.clientY;
    if (!d.on) {
      if (Math.hypot(e.clientX + scrollX - d.ox, e.clientY + scrollY - d.oy) < 6) return;
      start();
    }
    update();
  });
  window.addEventListener('scroll', () => { if (d?.on) update(); }, { passive: true });
  window.addEventListener('pointerup', () => end(false));
  window.addEventListener('pointercancel', () => end(true));
  window.addEventListener('blur', () => end(true));
  window.addEventListener('keydown', e => { if (e.key === 'Escape' && d?.on) end(true); });
}

function renderJobs() {
  $('#timeline').innerHTML = JOBS.map(j => `
    <li class="job">
      <div class="job__when"><b>${j.when}</b>${esc(j.where)}${j.now ? '<br><span class="job__now">Current</span>' : ''}</div>
      <div class="job__head"><h3 class="job__role">${esc(j.role)}</h3><span class="job__org">@ ${esc(j.org)}</span></div>
      <div class="job__body">
        ${j.bullets.length ? `<ul>${j.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
        ${j.stack.length ? `<div class="stack">${j.stack.map(s => `<span class="tag">${esc(s)}</span>`).join('')}</div>` : ''}
      </div>
    </li>`).join('');
}

function renderSkills() {
  $('#skills').innerHTML = SKILLS.map(([n, k, v, used]) => `
    <tr>
      <td class="spec__no">${n}</td>
      <th scope="row">${esc(k)}</th>
      <td class="spec__stack">${v.map((s, i) => `<span>${esc(s)}${i < v.length - 1 ? '<i>/</i>' : ''}</span>`).join(' ')}</td>
      <td class="spec__used">${used.map(esc).join(', ')}</td>
    </tr>`).join('');
  const total = SKILLS.reduce((a, r) => a + r[2].length, 0);
  $('#specTotal').textContent = `${SKILLS.length} categories · ${total} entries`;
}

/* barcode generated from a string so it is stable between visits */
function barcode(el, seed, n = 46) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const rand = () => (h = (h * 1664525 + 1013904223) >>> 0) / 2 ** 32;
  el.innerHTML = Array.from({ length: n }, () =>
    `<i style="width:${1 + Math.floor(rand() * 3)}px;margin-right:${1 + Math.floor(rand() * 3)}px"></i>`).join('');
}

/* isometric block cluster, drawn back to front */
function iso(svg) {
  const s = 15, cx = .866;
  const P = (x, y, z) => [(x - y) * cx * s, (x + y) * .5 * s - z * s];
  const poly = pts => 'M' + pts.map(p => p.map(n => n.toFixed(1)).join(',')).join('L') + 'Z';
  const cubes = [[1, 0, 0], [0, 1, 0], [1, 1, 0], [2, 1, 0], [1, 2, 0], [1, 1, 1], [2, 2, 0]]
    .sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]));
  const out = cubes.map(([x, y, z]) => `
    <path class="face-top" d="${poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)])}"/>
    <path class="face-l" d="${poly([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)])}"/>
    <path class="face-r" d="${poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)])}"/>`).join('');
  svg.setAttribute('viewBox', '-48 -24 96 96');
  svg.innerHTML = `<g transform="translate(0 -6)">${out}</g>`;
}

/* ---------- dialog: case study or project index ---------- */
const dlg = $('#case');
let lastFocus = null;

function show(hash) {
  if (!dlg.open) { lastFocus = document.activeElement; dlg.showModal(); }
  dlg.scrollTop = 0;
  history.replaceState(null, '', hash);
}

function openCase(id) {
  if (id === 'all') return openIndex();
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;
  dlg.classList.remove('is-index');
  $('#case-ref').textContent = `REF: ${p.ref}`;
  $('#case-tag').textContent = p.tag;
  $('#case-title').textContent = p.name;
  $('#case-one').textContent = p.one;
  $('#case-links').innerHTML = p.links.map(([l, u], i) =>
    `<a class="btn ${i === 0 ? 'btn--solid' : ''}" href="${u}" target="_blank" rel="noopener">${l} ↗</a>`).join('');
  $('#case-stats').innerHTML = p.stats.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('');
  $('#case-sections').innerHTML = p.sections.map(([h, body], i) =>
    `<section class="case__sec"><h3><span>${String(i + 1).padStart(2, '0')}</span>${h}</h3><div>${body}</div></section>`).join('');
  $('#case-stack').innerHTML = p.stack.map(s => `<span class="tag">${esc(s)}</span>`).join('');
  show(`#p/${id}`);
}

function openIndex() {
  dlg.classList.add('is-index');
  $('#case-ref').textContent = 'REF: ZK-++';
  $('#case-tag').textContent = 'Index';
  $('#case-title').textContent = 'Also built';
  $('#case-one').textContent = `${ALL.length} more projects, newest first: side projects, coursework and things I built to learn.`;
  $('#case-links').innerHTML = `<a class="btn btn--solid" href="https://github.com/zk19604?tab=repositories" target="_blank" rel="noopener">All repos on GitHub ↗</a>`;
  $('#case-stats').innerHTML = '';
  $('#case-stack').innerHTML = '';
  $('#case-sections').innerHTML = `
    <ol class="index">${ALL.map(([name, line, stack, repo, live], i) => `
      <li>
        <span class="index__n">${String(i + 1).padStart(2, '0')}</span>
        <div class="index__main">
          <b>${esc(name)}</b>
          <span>${esc(line)}</span>
        </div>
        <span class="index__stack">${esc(stack)}</span>
        <span class="index__links">
          <a href="https://github.com/zk19604/${repo}" target="_blank" rel="noopener">GitHub ↗</a>
          ${live ? `<a href="${live}" target="_blank" rel="noopener">Live ↗</a>` : ''}
        </span>
      </li>`).join('')}
    </ol>`;
  show('#all');
}

dlg.addEventListener('close', () => {
  if (location.hash.startsWith('#p/') || location.hash === '#all') history.replaceState(null, '', location.pathname + location.search);
  lastFocus?.focus?.();
});
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
$('#case-close').addEventListener('click', () => dlg.close());

document.addEventListener('click', e => {
  const t = e.target.closest('[data-open]');
  if (t) openCase(t.dataset.open);
});

/* ---------- filters + search ---------- */
document.querySelectorAll('.chip').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.chip').forEach(b => { b.classList.toggle('is-on', b === btn); b.setAttribute('aria-pressed', b === btn); });
  state.filter = btn.dataset.filter;
  renderGrid();
}));
$('#search').addEventListener('input', e => { state.q = e.target.value; renderGrid(); });

/* ---------- theme ---------- */
$('#theme').addEventListener('click', () => {
  const root = document.documentElement;
  const dark = root.dataset.theme
    ? root.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  localStorage.setItem('zk-theme', root.dataset.theme);
});

/* ---------- copy email ---------- */
$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try {
    await navigator.clipboard.writeText(b.dataset.email);
    b.textContent = 'Copied ✓';
  } catch { b.textContent = b.dataset.email; }
  setTimeout(() => (b.textContent = 'Copy address'), 2200);
});

/* ---------- active nav link ---------- */
const navLinks = [...document.querySelectorAll('.nav__links a[href^="#"]')];
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
['work', 'experience', 'about'].forEach(id => io.observe(document.getElementById(id)));

/* ---------- boot ---------- */
renderGrid();
enableDrag($('#grid'));
renderJobs();
renderSkills();
barcode($('#barcode'), 'zainab-khalil-zk-00');
barcode($('#specBarcode'), 'zk-2027', 22);
iso($('#iso'));
$('#projCount').textContent = String(PROJECTS.length + ALL.length).padStart(2, '0');
if (location.hash === '#all') openIndex();
else if (location.hash.startsWith('#p/')) openCase(location.hash.slice(3));
