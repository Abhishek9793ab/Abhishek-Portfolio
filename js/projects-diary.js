
/* 3D PROJECT DIARY — load after main.js and premium.js */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);

  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));

  const D = window.PORTFOLIO || {};
  const host = $('#projects .container');

  if (!host) return;

  const existing = Array.isArray(D.projects) ? D.projects : [];

  const prop = existing.find(p =>
    /propworth|house price/i.test(p.title || '')
  ) || {
    title: 'PropWorth – House Price Predictor',
    desc: 'House-price prediction project using Python and Scikit-Learn regression on the Ames dataset.',
    tags: ['Python', 'Scikit-Learn', 'Machine Learning'],
    github: 'https://github.com/Abhishek9793ab/PropWorth-1-',
    highlights: [
      '49 input variables',
      '1,460 records analysed',
      'R² score of about 0.80'
    ]
  };

  // Portfolio projects
  const projects = [
    {
      title: 'TravelMate AI',
      image: 'img/projects/travelmate.svg',
      sub: 'Conversational Indian train search & booking',
      category: 'AI / ML & GenAI',
      desc: 'AI-powered Indian train search and booking assistant built with Django, APIs and conversational AI. Includes train discovery, booking flows and ticket handling.',
      tags: [
        'Python',
        'Django',
        'Gemini API',
        'RAG',
        'APIs'
      ],
      highlights: [
        'Indian train search assistant',
        'Conversational train discovery and follow-up flow',
        'Booking, ticket history and PDF workflow'
      ]
    },
    {
      title: 'VideoMind AI',
      image: 'img/projects/videomind.svg',
      sub: 'Chat with any YouTube video using RAG',
      category: 'AI / ML & GenAI',
      desc: 'YouTube transcript RAG chatbot that helps users ask questions about video content and receive context-grounded answers.',
      tags: [
        'Python',
        'Django',
        'Gemini API',
        'LangChain',
        'ChromaDB'
      ],
      highlights: [
        'YouTube transcript-based knowledge retrieval',
        'RAG-powered question answering',
        'Context-aware responses'
      ]
    },
    {
      title: 'DocuMind – AI Document RAG Chatbot',
      image: 'img/projects/documind.svg',
      sub: 'Ask questions to your PDFs, get grounded answers',
      category: 'AI / ML & GenAI',
      desc: 'PDF question-answering application using retrieval-augmented generation to find relevant document context before generating answers.',
      tags: [
        'Python',
        'RAG',
        'Gemini API',
        'ChromaDB',
        'HuggingFace Embeddings'
      ],
      highlights: [
        'PDF document ingestion',
        'Semantic retrieval with embeddings',
        'Grounded document question answering'
      ]
    },
    {
      ...prop,
      image: 'img/projects/propworth.svg',
      sub: 'House price prediction with regression on the Ames dataset',
      category: 'Data Science'
    },
    {
      title: 'AI SQL Data Analytics Assistant',
      image: 'img/projects/sqlassistant.svg',
      sub: 'Plain-English questions to SQL, charts & insights',
      category: 'Data Analytics',
      desc: 'Natural-language data analytics assistant that converts user questions into SQL, presents charts and generates AI-powered insights.',
      tags: [
        'Python',
        'Django',
        'Gemini API',
        'SQL',
        'Chart.js'
      ],
      highlights: [
        'Natural language to SQL',
        'Interactive charts and visual analytics',
        'AI-generated data insights'
      ]
    }
  ];

  // Bring back the earlier projects from data.js into the right folders
  const imgFix = { 'Sales & Revenue Dashboard': 'img/projects/salesdash.svg' };
  existing.filter(p => !/propworth|house price/i.test(p.title || '')).forEach(p => projects.push({
    ...p,
    image: p.image || imgFix[p.title] || 'img/projects/propworth.svg',
    sub: (p.desc || '').split(/\.\s/)[0].slice(0, 90),
    category: p.category === 'Power BI' ? 'Data Analytics' : 'Data Science'
  }));
  const METRICS = {
    'PropWorth': [['0.80', 'R² score'], ['49', 'Input variables'], ['1460', 'Records']],
    'RealtyMind': [['4', 'Core features'], ['Live', 'Predictions'], ['ML', 'Django app']],
    'Movie': [['5000', 'TMDB films'], ['TF-IDF', 'Vectors'], ['Cosine', 'Similarity']],
    'TravelMate': [['AI', 'Assistant'], ['RAG', 'Retrieval'], ['PDF', 'Tickets']],
    'VideoMind': [['RAG', 'Pipeline'], ['Chroma', 'Vector DB'], ['Gemini', 'LLM']],
    'DocuMind': [['PDF', 'Ingestion'], ['HF', 'Embeddings'], ['RAG', 'Answers']],
    'AI SQL': [['NL→SQL', 'Queries'], ['Chart.js', 'Visuals'], ['AI', 'Insights']],
    'PhonePe': [['3', 'Analysis views'], ['SQL', 'Data layer'], ['BI', 'Dashboard']],
    'Sales': [['4', 'KPI areas'], ['DAX', 'Measures'], ['BI', 'Report']],
    'Automobile': [['5', 'Top models'], ['3', 'KPI types'], ['BI', 'Dashboard']]
  };
  const metricsOf = p => (Object.entries(METRICS).find(([k]) => (p.title || '').includes(k)) || [, []])[1];

  const categories = [
    {
      id: 'aiml',
      title: 'AI / ML & GenAI',
      sub: 'Intelligent applications and RAG projects',
      icon: 'uil-brain',
      items: projects.filter(p =>
        p.category === 'AI / ML & GenAI'
      )
    },
    {
      id: 'science',
      title: 'Data Science',
      sub: 'Predictive modelling and machine learning',
      icon: 'uil-chart-line',
      items: projects.filter(p =>
        p.category === 'Data Science'
      )
    },
    {
      id: 'analytics',
      title: 'Data Analytics',
      sub: 'SQL, dashboards and business insights',
      icon: 'uil-analytics',
      items: projects.filter(p =>
        p.category === 'Data Analytics'
      )
    }
  ];

  const tones = {
    aiml: { t: 'blue', d: 'RAG, Agentic AI, Deep Learning & more...', ic: 'uil-processor', bg: 'uil-brain' },
    science: { t: 'green', d: 'ML Models, Predictions & Analytics...', ic: 'uil-chart-growth', bg: 'uil-chart-line' },
    analytics: { t: 'purple', d: 'Insights, Dashboards & Reports...', ic: 'uil-chart-pie', bg: 'uil-presentation-bar' }
  };
  const catCard = c => {
    const k = tones[c.id] || tones.aiml, n = c.items.length;
    return `<button class="diary-category dc-${k.t}" data-category="${c.id}">
      <span class="dc-folder"><i class="uil ${k.ic}"></i></span>
      <span class="dc-text"><strong>${esc(c.title)}</strong>
        <span class="dc-count"><b></b>${n} ${n === 1 ? 'Project' : 'Projects'}</span>
        <em>${k.d}</em></span>
      <i class="dc-art uil ${k.bg}"></i>
      <span class="dc-open">Open Folder <i class="uil uil-arrow-right"></i></span>
    </button>`;
  };

  // Hide the old project layout
  const oldTabs = $('#projTabs');
  const oldGrid = $('#projGrid');

  if (oldTabs) oldTabs.hidden = true;
  if (oldGrid) oldGrid.hidden = true;

  const sectionHead = $('#projects .section__head');

  if (sectionHead) {
    const sub = $('.section__sub', sectionHead);

    if (sub) {
      sub.textContent =
        'Open the diary, explore each discipline and turn the pages to discover my work.';
    }
  }

  // Create diary layout
  const wrap = document.createElement('div');
  wrap.className = 'diary-shell';

  wrap.innerHTML = `
    <div class="diary-glow"></div>

    <div class="diary-floaters" aria-hidden="true">

      <span class="diary-float">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="">
      </span>

      <span class="diary-float">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" alt="">
      </span>

      <span class="diary-float">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" alt="">
      </span>

      <span class="diary-float">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="">
      </span>

      <span class="diary-float">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="">
      </span>

    </div>

    <div class="diary-book">
      <div class="diary-rings" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class="diary-pill"><i class="uil uil-star"></i> Explore · Learn · Innovate</div>

      <!-- LEFT PAGE -->
      <article class="diary-page left">
        <span class="dl-ribbon"><i class="uil uil-star"></i></span>
        <h3 class="dl-title">My Projects</h3>
        <p class="dl-sub">Explore my work and innovations</p>
        <div class="dl-stage">
          <span class="dl-orbit"></span><span class="dl-orbit o2"></span><span class="dl-base"></span>
          <div class="diary-laptop"><span>&lt;/&gt;</span></div>
          <span class="dl-chip c1"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt=""></span>
          <span class="dl-chip c2"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" alt=""></span>
          <span class="dl-chip c3"><i class="uil uil-database"></i></span>
          <span class="dl-chip c4 ai">AI</span>
          <span class="dl-chip c5 ai">AI</span>
        </div>
        <p class="dl-tag">Turning Ideas<br>into Intelligent Solutions...</p>
      </article>

      <!-- RIGHT PAGE -->
      <article class="diary-page right" id="diaryRightPage">

        <div class="diary-page-head">

          <div>
            <small>CONTENTS</small>
            <h3 id="diaryPageTitle">Explore my work</h3>
          </div>

          <span class="dd-count"><i class="uil uil-cube"></i> ${projects.length} Projects</span>

        </div>

        <div class="diary-category-list" id="diaryCategories">

          ${categories.map(catCard).join('')}

        </div>

        <div class="diary-bottom">
          <span>Choose a chapter to open</span>
          <span>Page 01</span>
        </div>

      </article>

    </div>
  `;

  host.appendChild(wrap);

  // Project details popup
  const detail = document.createElement('div');

  detail.className = 'diary-detail';
  detail.setAttribute('role', 'dialog');
  detail.setAttribute('aria-modal', 'true');

  detail.innerHTML = `
    <div class="diary-detail-card"></div>
  `;

  document.body.appendChild(detail);

  const detailCard = $('.diary-detail-card', detail);

  let previousFocus = null;

  const openProject = p => {

    previousFocus = document.activeElement;

    detailCard.innerHTML = `

      <button class="diary-detail-close"
              aria-label="Close project details">
        <i class="uil uil-times"></i>
      </button>

      <div class="dd-hero">
        <img src="${esc(p.image)}" alt="${esc(p.title)} interface preview">
        <span class="dd-fade"></span>
      </div>

      <div class="dd-body">
      <span class="diary-kicker">
        ${esc(p.category || 'Project')}
      </span>

      <h3>${esc(p.title)}</h3>
      <p class="dd-sub">${esc(p.sub || '')}</p>

      <p>${esc(p.desc)}</p>

      ${
        p.highlights?.length
          ? `
            <h4>Project highlights</h4>
            <ul>
              ${p.highlights.map(x =>
                `<li>${esc(x)}</li>`
              ).join('')}
            </ul>
          `
          : ''
      }

      ${metricsOf(p).length ? `<div class="dd-metrics">${metricsOf(p).map(([v, l]) => `<div><b ${/^\d+(\.\d+)?$/.test(v) ? `data-to="${v}"` : ''}>${/^\d+(\.\d+)?$/.test(v) ? '0' : esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>` : ''}
      <div class="diary-detail-tags">
        ${(p.tags || []).map(t =>
          `<span>${esc(t)}</span>`
        ).join('')}
      </div>

      <div class="diary-detail-actions">

        ${
          p.github
            ? `
              <a class="btn btn--ghost btn--sm"
                 href="${esc(p.github)}"
                 target="_blank"
                 rel="noopener">
                <i class="uil uil-github"></i>
                View GitHub
              </a>
            `
            : ''
        }

        ${
          p.live
            ? `
              <a class="btn btn--primary btn--sm"
                 href="${esc(p.live)}"
                 target="_blank"
                 rel="noopener">
                <i class="uil uil-external-link-alt"></i>
                Live demo
              </a>
            `
            : ''
        }

      </div>
      </div>
    `;

    detail.classList.add('open');
    detailCard.querySelectorAll('[data-to]').forEach(el => {
      const to = parseFloat(el.dataset.to), dec = el.dataset.to.includes('.') ? 2 : 0, t0 = performance.now();
      const step = t => { const k = Math.min(1, (t - t0) / 1200), e = 1 - Math.pow(1 - k, 3);
        el.textContent = (to * e).toFixed(dec); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
    document.body.style.overflow = 'hidden';

    $('.diary-detail-close', detailCard).focus();
  };

  const closeDetail = () => {

    detail.classList.remove('open');
    document.body.style.overflow = '';

    previousFocus?.focus();
  };

  detail.addEventListener('click', e => {

    if (
      e.target === detail ||
      e.target.closest('.diary-detail-close')
    ) {
      closeDetail();
    }

  });

  document.addEventListener('keydown', e => {

    if (
      e.key === 'Escape' &&
      detail.classList.contains('open')
    ) {
      closeDetail();
    }

  });

  // Page turn and category rendering
  const right = $('#diaryRightPage');

  const renderCategory = c => {

    right.classList.remove('turning');
    void right.offsetWidth;
    right.classList.add('turning');

    $('#diaryPageTitle').textContent = c.title;

    const list = document.createElement('div');
    list.className = 'diary-projects';

    list.innerHTML = c.items.map((p, i) => `
      <button class="diary-project" data-project="${i}" style="--i:${i}">
        <span class="dp-media">
          <img src="${esc(p.image)}" alt="${esc(p.title)} interface preview" loading="lazy">
          <span class="dp-shine"></span>
          <span class="dp-badge">UI Preview</span>
        </span>
        <span class="dp-body">
          <strong>${esc(p.title)}</strong>
          <em>${esc(p.sub || '')}</em>
          <small>${(p.tags || []).slice(0, 4).map(t => `<i>${esc(t)}</i>`).join('')}</small>
        </span>
        <span class="dp-go"><i class="uil uil-arrow-up-right"></i></span>
      </button>`).join('');

    const old = $('#diaryCategories');

    old.replaceWith(list);
    list.id = 'diaryProjects';

    const bottom = $('.diary-bottom', right);

    if (bottom) {

      bottom.innerHTML = `
        <button class="diary-btn" id="diaryBack">
          <i class="uil uil-arrow-left"></i>
          Contents
        </button>

        <span>
          ${c.items.length}
          ${c.items.length === 1 ? 'project' : 'projects'}
        </span>
      `;

    }

    $('#diaryBack').addEventListener(
      'click',
      renderContents
    );

    list.addEventListener('click', e => {

      const b = e.target.closest('[data-project]');

      if (b) {
        openProject(c.items[Number(b.dataset.project)]);
      }

    });

  };

  // Return to contents page
  function renderContents() {

    right.classList.remove('turning');
    void right.offsetWidth;
    right.classList.add('turning');

    $('#diaryPageTitle').textContent = 'Explore my work';

    const old = $('#diaryProjects');

    const list = document.createElement('div');

    list.className = 'diary-category-list';
    list.id = 'diaryCategories';

    list.innerHTML = categories.map(catCard).join('');

    if (old) {
      old.replaceWith(list);
    }

    const bottom = $('.diary-bottom', right);

    if (bottom) {
      bottom.innerHTML = `
        <span>Choose a chapter to open</span>
        <span>Page 01</span>
      `;
    }

    list.addEventListener('click', e => {

      const b = e.target.closest('[data-category]');

      if (b) {

        const c = categories.find(
          x => x.id === b.dataset.category
        );

        if (c) renderCategory(c);
      }

    });

  }

  $('#diaryCategories').addEventListener('click', e => {

    const b = e.target.closest('[data-category]');

    if (b) {

      const c = categories.find(
        x => x.id === b.dataset.category
      );

      if (c) renderCategory(c);
    }

  });

  // Mouse-follow 3D tilt for the book
  const book = $('.diary-book', wrap);
  if (book && matchMedia('(hover: hover)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    wrap.addEventListener('mousemove', e => {
      const r = wrap.getBoundingClientRect();
      book.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 9).toFixed(2) + 'deg');
      book.style.setProperty('--rx', ((.5 - (e.clientY - r.top) / r.height) * 6).toFixed(2) + 'deg');
    });
    wrap.addEventListener('mouseleave', () => {
      book.style.setProperty('--ry', '0deg'); book.style.setProperty('--rx', '0deg');
    });
  }

})();
