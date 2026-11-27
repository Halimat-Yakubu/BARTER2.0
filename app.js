(function () {
  const CATEGORY_OPTIONS = ['All', 'Design', 'Tech', 'Art', 'Business', 'Finance'];

  const INITIAL_MARKET_PANELS = [
    {
      id: 'zero',
      sidebarLabel: 'Design Feedback',
      wanted: 'UI/UX Design Feedback',
      offered: 'Advanced Excel Modeling',
      category: 'Design',
      memberName: 'Nadia Patel',
      memberRole: 'Financial Analyst',
      deliverableSummary: 'Three-statement forecast workbook for a 2-hour Figma flow critique',
      estimatedHours: 6,
    },
    {
      id: 'one',
      sidebarLabel: 'Language Practice',
      wanted: 'Spanish Conversation Practice',
      offered: 'WordPress Site Setup',
      category: 'Tech',
      memberName: 'Marcus Vance',
      memberRole: 'Front-End Freelancer',
      deliverableSummary: 'Complete responsive WordPress launch for eight 45-min Spanish sessions',
      estimatedHours: 8,
    },
    {
      id: 'two',
      sidebarLabel: 'Copyediting',
      wanted: 'Blog Post Editing',
      offered: 'Google Ads Campaign Setup',
      category: 'Business',
      memberName: 'Elena Rostova',
      memberRole: 'Performance Strategist',
      deliverableSummary: 'Search campaign structure & keyword plan for 4 edited long-form posts',
      estimatedHours: 5,
    },
    {
      id: 'three',
      sidebarLabel: 'Video Editing',
      wanted: 'Video Editing',
      offered: 'Email Marketing',
      category: 'Art',
      memberName: 'Devon Brooks',
      memberRole: 'Lifecycle Marketer',
      deliverableSummary: 'Five-part automated welcome sequence for two 90-second edited reels',
      estimatedHours: 6,
    },
  ];

  const INITIAL_CATEGORY_LISTINGS = [
    {
      id: 'cat-design-1',
      category: 'Design',
      offered: '5-page Figma website wireframe',
      wanted: '10 hours of German conversation lessons',
      member: 'Clara Lindqvist',
      deliverable: 'Interactive prototype + component library',
      hours: 10,
    },
    {
      id: 'cat-design-2',
      category: 'Design',
      offered: 'Brand identity & logo system',
      wanted: 'React & TypeScript code review',
      member: 'Tariq Mansour',
      deliverable: 'SVG mark suite + typography spec',
      hours: 8,
    },
    {
      id: 'cat-tech-1',
      category: 'Tech',
      offered: '1-on-1 Python training (10 hours)',
      wanted: '5 researched technical blog articles',
      member: 'Kenji Takahashi',
      deliverable: 'Weekly live pairing & pandas exercises',
      hours: 10,
    },
    {
      id: 'cat-tech-2',
      category: 'Tech',
      offered: 'WordPress site setup & SEO config',
      wanted: 'Spanish conversation practice',
      member: 'Marcus Vance',
      deliverable: 'Deployed theme + speed optimization',
      hours: 8,
    },
    {
      id: 'cat-art-1',
      category: 'Art',
      offered: 'Custom editorial illustrations (4 spots)',
      wanted: 'Portfolio copywriting & case studies',
      member: 'Soraia Mendes',
      deliverable: 'Print-ready vector & layered PSD files',
      hours: 7,
    },
    {
      id: 'cat-art-2',
      category: 'Art',
      offered: 'Short-form documentary video editing',
      wanted: 'Email newsletter onboarding sequence',
      member: 'Julian Mercer',
      deliverable: 'Color-graded cuts + captions',
      hours: 6,
    },
    {
      id: 'cat-business-1',
      category: 'Business',
      offered: 'Google Ads campaign architecture',
      wanted: 'Long-form blog post copyediting',
      member: 'Elena Rostova',
      deliverable: 'Ad groups, negative lists & conversion tags',
      hours: 5,
    },
    {
      id: 'cat-business-2',
      category: 'Business',
      offered: 'Pitch deck narrative & investor prep',
      wanted: 'Motion graphics title sequence',
      member: 'Hannah Cho',
      deliverable: '14-slide deck rewrite + dry-run notes',
      hours: 6,
    },
    {
      id: 'cat-finance-1',
      category: 'Finance',
      offered: 'Advanced Excel SaaS financial model',
      wanted: 'UI/UX design system feedback',
      member: 'Nadia Patel',
      deliverable: '36-month cashflow & unit economics sheet',
      hours: 6,
    },
    {
      id: 'cat-finance-2',
      category: 'Finance',
      offered: 'Freelance tax & bookkeeping workflow',
      wanted: 'Portrait photography for studio site',
      member: 'David Okafor',
      deliverable: 'Quarterly ledger template + walkthrough',
      hours: 4,
    },
  ];

  const STORY_CARDS = [
    {
      id: 'old-way',
      title: 'The Old Way:',
      body: 'You need to learn Python for a new gig.',
      positive: false,
      delay: 80,
      visualKey: 'old-way',
    },
    {
      id: 'problem-1',
      title: 'Problem #1:',
      body: 'That course costs $300 which you don’t have.',
      positive: false,
      delay: 140,
      visualKey: 'problem-1',
    },
    {
      id: 'problem-2',
      title: 'Problem #2:',
      body: 'Your writing skills can’t pay for tuition.',
      positive: false,
      delay: 200,
      visualKey: 'problem-2',
    },
    {
      id: 'barter-way',
      title: 'The Barter Way:',
      body: 'You match with a coder who needs writing.',
      positive: true,
      delay: 100,
      visualKey: 'barter-way',
    },
    {
      id: 'solution',
      title: 'The Solution:',
      body: 'You trade 5 articles for 10 Python hours.',
      positive: true,
      delay: 160,
      visualKey: 'solution',
    },
    {
      id: 'cost',
      title: 'The Cost?',
      body: '$0 paid. Real skills gained on both sides.',
      positive: true,
      delay: 220,
      visualKey: 'cost',
    },
  ];

  const HOW_STEPS = [
    {
      title: 'Build your profile',
      description:
        'List what you offer, what you want to learn, and link your portfolio (GitHub, Behance, or your own site) to build trust.',
    },
    {
      title: 'Find a trade',
      description:
        'Search by skill, category, or keyword. Our matching suggests members who want what you offer. Then send a request.',
    },
    {
      title: 'Agree on a contract',
      description:
        'Chat securely and set the deliverables in writing, for example: one 5-page Figma website for ten 1-hour German lessons.',
    },
    {
      title: 'Trade and review',
      description:
        'Deliver your work and receive theirs. Both of you mark the trade done and leave a public review.',
    },
  ];

  const BARTER_FAQS = [
    {
      question: 'How does Barter enforce fairness without money?',
      answer:
        'Every trade begins with a mutually signed written contract specifying exact deliverables, milestones, and target completion dates. Neither side marks a trade complete until both deliverables are received.',
    },
    {
      question: 'Do both people have to trade the exact same number of hours?',
      answer:
        'Not necessarily. You agree on equivalent value in writing—for instance, one 5-page Figma prototype in exchange for ten 1-hour language lessons.',
    },
    {
      question: 'What happens if one person delays delivery?',
      answer:
        'Written contracts include clear milestone dates. Members can request a deadline adjustment in chat or escalate to Barter mediation before any public review is posted.',
    },
    {
      question: 'Is there any platform fee or subscription cost?',
      answer:
        'Joining Barter, browsing listings, and signing standard written trade contracts is completely free ($0).',
    },
  ];

  const ICONS = {
    sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    menu: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    close: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    terminal: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>',
    lock: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    fileText: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>',
    users: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    swapHoriz: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg>',
    checkCircle: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
    fileCheck: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/></svg>',
    mail: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  };

  const state = {
    theme: 'dark',
    currentUser: null,
    activeMarketId: 'zero',
    selectedCategory: 'All',
    categorySearch: '',
    mobileNavOpen: false,
    marketPanels: INITIAL_MARKET_PANELS.slice(),
    categoryListings: INITIAL_CATEGORY_LISTINGS.slice(),
  };

  let fadeObserver = null;
  let marketObserver = null;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function observeFadeElements(root) {
    const scope = root || document;
    const targets = scope.querySelectorAll('.fade-up');
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (!fadeObserver) {
      fadeObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              fadeObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 },
      );
    }

    targets.forEach((el) => {
      if (el.hasAttribute('data-immediate')) {
        requestAnimationFrame(() => el.classList.add('is-visible'));
      } else if (!el.classList.contains('is-visible')) {
        fadeObserver.observe(el);
      }
    });
  }

  function renderThemeButton() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const isDark = state.theme === 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.innerHTML = isDark
      ? `<span class="theme-icon-sun">${ICONS.sun}</span>`
      : `<span class="theme-icon-moon">${ICONS.moon}</span>`;
  }

  function renderHeaderAuth() {
    const navCta = document.getElementById('nav-cta');
    const drawerAuth = document.getElementById('mobile-drawer-auth');
    if (navCta) {
      const existingAuth = navCta.querySelectorAll('[data-auth-item]');
      existingAuth.forEach((el) => el.remove());

      const frag = document.createDocumentFragment();
      if (state.currentUser) {
        const nameEl = document.createElement('span');
        nameEl.className = 'nav-user-label';
        nameEl.setAttribute('data-auth-item', 'true');
        nameEl.textContent = state.currentUser;

        const makeBtn = document.createElement('button');
        makeBtn.type = 'button';
        makeBtn.className = 'btn btn-primary nav-cta-mobile-menu';
        makeBtn.setAttribute('data-auth-item', 'true');
        makeBtn.textContent = 'Make a Barter';
        makeBtn.addEventListener('click', () => openTradeModal(null));

        const signOutBtn = document.createElement('button');
        signOutBtn.type = 'button';
        signOutBtn.className = 'btn btn-ghost nav-cta-mobile-menu';
        signOutBtn.setAttribute('data-auth-item', 'true');
        signOutBtn.textContent = 'Sign out';
        signOutBtn.addEventListener('click', () => {
          state.currentUser = null;
          renderHeaderAuth();
        });

        frag.append(nameEl, makeBtn, signOutBtn);
      } else {
        const loginBtn = document.createElement('button');
        loginBtn.type = 'button';
        loginBtn.className = 'btn btn-ghost nav-cta-mobile-menu';
        loginBtn.setAttribute('data-auth-item', 'true');
        loginBtn.textContent = 'Log in';
        loginBtn.addEventListener('click', () => openInfoModal('login'));

        const startBtn = document.createElement('button');
        startBtn.type = 'button';
        startBtn.className = 'btn btn-primary nav-cta-mobile-menu';
        startBtn.setAttribute('data-auth-item', 'true');
        startBtn.textContent = 'Get started';
        startBtn.addEventListener('click', () => openTradeModal(null));

        frag.append(loginBtn, startBtn);
      }
      navCta.insertBefore(frag, document.getElementById('theme-toggle'));
    }

    if (drawerAuth) {
      if (state.currentUser) {
        drawerAuth.innerHTML = `
          <span class="mobile-drawer-user">Signed in as ${escapeHtml(state.currentUser)}</span>
          <div class="mobile-drawer-actions">
            <button type="button" class="btn btn-primary" data-drawer-action="trade">Make a Barter</button>
            <button type="button" class="btn btn-ghost" data-drawer-action="signout">Sign out</button>
          </div>
        `;
      } else {
        drawerAuth.innerHTML = `
          <div class="mobile-drawer-actions">
            <button type="button" class="btn btn-primary" data-drawer-action="trade">Get started</button>
            <button type="button" class="btn btn-ghost" data-drawer-action="login">Log in</button>
          </div>
        `;
      }
    }
  }

  function setMobileNavOpen(open) {
    state.mobileNavOpen = open;
    const drawer = document.getElementById('mobile-nav-drawer');
    const menuBtn = document.getElementById('mobile-menu-btn');
    if (!drawer || !menuBtn) return;

    drawer.classList.toggle('hidden', !open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    menuBtn.innerHTML = open ? ICONS.close : ICONS.menu;
  }

  function buildStoryVisualHtml(visualKey) {
    switch (visualKey) {
      case 'old-way':
        return `
          <div class="ph" aria-hidden="true">
            <div class="story-vis-inner">
              <div class="story-vis-icon">${ICONS.terminal}</div>
              <span class="story-vis-title">learn_python.py</span>
              <span class="story-vis-sub tabular-nums">Target skill · 10 hrs</span>
            </div>
          </div>`;
      case 'problem-1':
        return `
          <div class="ph" aria-hidden="true">
            <div class="story-vis-inner">
              <div class="story-vis-icon story-vis-icon--accent">${ICONS.lock}</div>
              <span class="story-vis-figure tabular-nums">$300.00</span>
              <span class="story-vis-sub">Paywalled bootcamps</span>
            </div>
          </div>`;
      case 'problem-2':
        return `
          <div class="ph" aria-hidden="true">
            <div class="story-vis-inner">
              <div class="story-vis-icon">${ICONS.fileText}</div>
              <span class="story-vis-title">5 Articles Drafted</span>
              <span class="story-vis-sub">Unaccepted as tuition</span>
            </div>
          </div>`;
      case 'barter-way':
        return `
          <div class="ph" aria-hidden="true">
            <div class="story-vis-inner">
              <div class="story-vis-icon story-vis-icon--brand">${ICONS.users}</div>
              <span class="story-vis-title story-vis-title--brand">Direct Member Match</span>
              <span class="story-vis-sub">Writer ↔ Developer</span>
            </div>
          </div>`;
      case 'solution':
        return `
          <div class="ph" aria-hidden="true">
            <div class="story-vis-inner">
              <div class="story-vis-pills">
                <span class="story-vis-pill">Writing</span>
                <span class="story-vis-arrow">${ICONS.swapHoriz}</span>
                <span class="story-vis-pill">Python</span>
              </div>
              <span class="story-vis-sub">Agreed in written scope</span>
            </div>
          </div>`;
      case 'cost':
        return `
          <div class="ph" aria-hidden="true">
            <div class="story-vis-inner">
              <div class="story-vis-icon story-vis-icon--brand">${ICONS.checkCircle}</div>
              <span class="story-vis-figure story-vis-figure--brand tabular-nums">$0</span>
              <span class="story-vis-sub">Mutual value exchanged</span>
            </div>
          </div>`;
      default:
        return '';
    }
  }

  function renderStoryCards() {
    const grid = document.getElementById('story-grid');
    if (!grid) return;

    const cardsHtml = STORY_CARDS.map(
      (card) => `
        <div class="${card.positive ? 'short pos' : 'short'} fade-up interactive-card" style="--fade-delay: ${card.delay}ms">
          <h2>${escapeHtml(card.title)}</h2>
          <p>${escapeHtml(card.body)}</p>
          <div class="buzz">${buildStoryVisualHtml(card.visualKey)}</div>
        </div>
      `,
    ).join('');

    grid.insertAdjacentHTML('beforeend', cardsHtml);
    observeFadeElements(grid);
  }

  function renderMarketplace() {
    const listEl = document.getElementById('market-scrollpart');
    const sidebarLinksEl = document.getElementById('sidebar-links');
    if (!listEl || !sidebarLinksEl) return;

    listEl.innerHTML = state.marketPanels
      .map(
        (panel, index) => `
          <div class="panel" id="${escapeHtml(panel.id)}">
            <div class="imagecontainer fade-up interactive-card" style="--fade-delay: 40ms">
              <div class="logoph">
                <div class="logoph-top">
                  <span class="logoph-cat">${escapeHtml(panel.category)}</span>
                  <span class="tabular-nums">${panel.estimatedHours} hrs est.</span>
                </div>
                <div class="logoph-center">
                  <div class="logoph-brand">Barter</div>
                  <div class="logoph-slots">
                    <div class="logoph-slot">
                      <div class="logoph-slot-label">Offering</div>
                      <div class="logoph-slot-val">${escapeHtml(panel.offered)}</div>
                    </div>
                    <div class="logoph-arrow" aria-hidden="true">${ICONS.swapHoriz}</div>
                    <div class="logoph-slot">
                      <div class="logoph-slot-label">Seeking</div>
                      <div class="logoph-slot-val">${escapeHtml(panel.wanted)}</div>
                    </div>
                  </div>
                </div>
                <div class="logoph-foot">
                  <span class="logoph-member">${escapeHtml(panel.memberName)}</span>
                  <span>${escapeHtml(panel.memberRole)}</span>
                </div>
              </div>
            </div>

            <div class="market-side fade-up" style="--fade-delay: 120ms">
              <h2>What’s on the Market?</h2>
              <p><span>WANTED:</span> ${escapeHtml(panel.wanted)}</p>
              <p><span>OFFERED:</span> ${escapeHtml(panel.offered)}</p>
              <p class="market-summary">${escapeHtml(panel.deliverableSummary)}</p>
              <button type="button" class="btn btn-ghost" data-market-propose="${index}">
                Make a Barter
              </button>
            </div>
          </div>
        `,
      )
      .join('');

    sidebarLinksEl.innerHTML = state.marketPanels
      .map(
        (panel) => `
          <p class="options">
            <a href="#${escapeHtml(panel.id)}" class="${state.activeMarketId === panel.id ? 'active-link' : ''}">
              ${escapeHtml(panel.sidebarLabel)}
            </a>
          </p>
        `,
      )
      .join('');

    observeFadeElements(listEl);
    observeMarketPanels();
  }

  function updateSidebarActive(activeId) {
    state.activeMarketId = activeId;
    const links = document.querySelectorAll('#sidebar-links a');
    links.forEach((link) => {
      const targetId = (link.getAttribute('href') || '').slice(1);
      link.classList.toggle('active-link', targetId === activeId);
    });
  }

  function observeMarketPanels() {
    if (marketObserver) {
      marketObserver.disconnect();
    }
    if (!('IntersectionObserver' in window)) return;

    const panelEls = state.marketPanels
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (panelEls.length === 0) return;

    marketObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0] && visible[0].target.id) {
          updateSidebarActive(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -40% 0px', threshold: [0.2, 0.5] },
    );

    panelEls.forEach((el) => marketObserver.observe(el));
  }

  function renderSteps() {
    const stepsEl = document.getElementById('how-steps');
    if (!stepsEl) return;

    stepsEl.innerHTML = HOW_STEPS.map(
      (step, index) => `
        <div class="step fade-up interactive-card" style="--fade-delay: ${index * 80}ms">
          <h3>${escapeHtml(step.title)}</h3>
          <p>${escapeHtml(step.description)}</p>
        </div>
      `,
    ).join('');

    observeFadeElements(stepsEl);
  }

  function renderCategoryTabs() {
    const tabsEl = document.getElementById('category-tabs');
    if (!tabsEl) return;

    tabsEl.innerHTML = CATEGORY_OPTIONS.map((cat) => {
      const isActive = state.selectedCategory === cat;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive ? 'true' : 'false'}"
          class="cat ${isActive ? 'active' : ''}"
          data-cat-tab="${escapeHtml(cat)}"
        >
          ${escapeHtml(cat)}
        </button>
      `;
    }).join('');
  }

  function renderCategoryGrid() {
    const gridEl = document.getElementById('category-grid');
    if (!gridEl) return;

    const query = state.categorySearch.trim().toLowerCase();
    const filtered = state.categoryListings.filter((item) => {
      const matchesCat = state.selectedCategory === 'All' || item.category === state.selectedCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        item.offered.toLowerCase().includes(query) ||
        item.wanted.toLowerCase().includes(query) ||
        item.member.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    });

    if (filtered.length === 0) {
      gridEl.innerHTML = `
        <div class="cat-empty fade-up" data-immediate="true">
          <p class="cat-empty-title">No matching swaps found for &ldquo;${escapeHtml(state.categorySearch)}&rdquo;.</p>
          <p class="cat-empty-sub">Post your own skill request and let members come to you.</p>
          <button type="button" class="btn btn-primary" data-open-trade="true">Post a Custom Barter</button>
        </div>
      `;
      observeFadeElements(gridEl);
      return;
    }

    gridEl.innerHTML = filtered
      .map(
        (listing, index) => `
          <div class="cat-card fade-up" style="--fade-delay: ${Math.min(index * 50, 250)}ms">
            <div>
              <div class="cat-card-meta">
                <span>${escapeHtml(listing.category)} · ${escapeHtml(listing.member)}</span>
                <span class="tabular-nums">${listing.hours} hrs est.</span>
              </div>
              <h3 class="cat-card-title">${escapeHtml(listing.offered)}</h3>
              <p class="cat-card-seeking"><strong>Seeking:</strong> ${escapeHtml(listing.wanted)}</p>
              <p class="cat-card-desc">${escapeHtml(listing.deliverable)}</p>
            </div>
            <div class="cat-card-foot">
              <span class="cat-card-badge tabular-nums">$0 · Written contract</span>
              <button
                type="button"
                class="btn btn-ghost btn-sm"
                data-cat-propose="${escapeHtml(listing.id)}"
              >
                Propose Swap
              </button>
            </div>
          </div>
        `,
      )
      .join('');

    observeFadeElements(gridEl);
  }

  /* Trade Modal */
  function openTradeModal(draft) {
    const modal = document.getElementById('trade-modal');
    const titleEl = document.getElementById('trade-modal-title');
    const bodyEl = document.getElementById('trade-modal-body');
    if (!modal || !titleEl || !bodyEl) return;

    titleEl.textContent = draft ? 'Propose a Barter Trade' : 'Make a Barter';

    const initialOffered = draft ? draft.offered : '';
    const initialWanted = draft ? draft.wanted : '';
    const initialCategory = draft ? draft.category : 'Tech';
    const initialHours = draft && draft.hours ? draft.hours : 6;
    const initialDeliverables = draft
      ? `Proposing a direct skill swap: ${draft.offered} in exchange for ${draft.wanted}.`
      : '';

    bodyEl.innerHTML = `
      <form id="trade-form" class="modal-body" novalidate>
        <div class="form-grid-2">
          <div>
            <label for="barter-offered" class="field-label">Skill you offer</label>
            <input id="barter-offered" type="text" class="field-input" value="${escapeHtml(initialOffered)}" placeholder="e.g. Freelance writing: 5 articles" required />
          </div>
          <div>
            <label for="barter-wanted" class="field-label">Skill you want to learn or receive</label>
            <input id="barter-wanted" type="text" class="field-input" value="${escapeHtml(initialWanted)}" placeholder="e.g. 1-on-1 Python training: 10 hours" required />
          </div>
        </div>

        <div class="form-grid-3">
          <div>
            <label for="barter-category" class="field-label">Category</label>
            <select id="barter-category" class="field-input">
              ${['Design', 'Tech', 'Art', 'Business', 'Finance']
                .map(
                  (cat) =>
                    `<option value="${cat}" ${cat === initialCategory ? 'selected' : ''}>${cat}</option>`,
                )
                .join('')}
            </select>
          </div>
          <div>
            <label for="barter-hours" class="field-label">Estimated scope (hours)</label>
            <input id="barter-hours" type="number" min="1" max="80" class="field-input tabular-nums" value="${initialHours}" />
          </div>
          <div>
            <label for="barter-name" class="field-label">Your name</label>
            <input id="barter-name" type="text" class="field-input" value="${escapeHtml(state.currentUser || '')}" placeholder="e.g. Alex Rivera" />
          </div>
        </div>

        <div>
          <label for="barter-portfolio" class="field-label">Portfolio link (GitHub, Behance, or personal site)</label>
          <input id="barter-portfolio" type="url" class="field-input" placeholder="https://github.com/your-handle" />
        </div>

        <div>
          <label for="barter-deliverables" class="field-label">Written contract deliverables</label>
          <textarea id="barter-deliverables" rows="2" class="field-input" placeholder="Describe exact deliverables and target completion milestones...">${escapeHtml(initialDeliverables)}</textarea>
        </div>

        <div class="contract-box">
          <div class="contract-preview-title">
            ${ICONS.fileCheck}
            <span>Live Written Contract Preview</span>
          </div>
          <div class="contract-preview-row">
            <span id="preview-offered" class="contract-preview-strong">${escapeHtml(initialOffered || 'Your offered skill')}</span>
            <span class="story-vis-arrow">${ICONS.swapHoriz}</span>
            <span id="preview-wanted" class="contract-preview-strong">${escapeHtml(initialWanted || 'Requested skill')}</span>
            <span aria-hidden="true">·</span>
            <span class="tabular-nums">$0 cash fee</span>
          </div>
        </div>

        <label class="checkbox-row">
          <input id="barter-agree" type="checkbox" checked />
          <span>I agree that both sides will confirm completion in writing before leaving public reviews, with zero invoices or course fees.</span>
        </label>

        <p id="trade-form-error" class="form-error hidden" role="alert"></p>

        <div class="modal-actions">
          <button type="button" class="btn btn-ghost" data-close-modal="trade-modal">Cancel</button>
          <button type="submit" class="btn btn-primary">Publish Trade &amp; Contract</button>
        </div>
      </form>
    `;

    const offeredInput = document.getElementById('barter-offered');
    const wantedInput = document.getElementById('barter-wanted');
    const previewOffered = document.getElementById('preview-offered');
    const previewWanted = document.getElementById('preview-wanted');

    offeredInput.addEventListener('input', () => {
      previewOffered.textContent = offeredInput.value.trim() || 'Your offered skill';
    });
    wantedInput.addEventListener('input', () => {
      previewWanted.textContent = wantedInput.value.trim() || 'Requested skill';
    });

    const form = document.getElementById('trade-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const offered = offeredInput.value.trim();
      const wanted = wantedInput.value.trim();
      const category = document.getElementById('barter-category').value;
      const hoursVal = Number(document.getElementById('barter-hours').value) || 4;
      const hours = Math.max(1, Math.min(80, hoursVal));
      const memberName = document.getElementById('barter-name').value.trim() || 'Community Member';
      const portfolioUrl = document.getElementById('barter-portfolio').value.trim();
      const deliverables = document.getElementById('barter-deliverables').value.trim();
      const agreed = document.getElementById('barter-agree').checked;
      const errorEl = document.getElementById('trade-form-error');

      if (!offered || !wanted) {
        errorEl.textContent = 'Please enter both the skill you offer and the skill you want to receive.';
        errorEl.classList.remove('hidden');
        return;
      }
      if (!agreed) {
        errorEl.textContent = 'Please confirm the written trade agreement terms before publishing.';
        errorEl.classList.remove('hidden');
        return;
      }

      const newPanel = {
        id: `trade-${Date.now()}`,
        sidebarLabel: wanted.length > 22 ? `${wanted.slice(0, 20)}…` : wanted,
        wanted,
        offered,
        category,
        memberName,
        memberRole: portfolioUrl ? 'Verified Portfolio' : 'Barter Member',
        deliverableSummary:
          deliverables || `${offered} delivered in full for ${wanted} (${hours} hours estimated).`,
        estimatedHours: hours,
      };

      state.marketPanels.unshift(newPanel);
      state.categoryListings.unshift({
        id: `cat-${newPanel.id}`,
        category: newPanel.category,
        offered: newPanel.offered,
        wanted: newPanel.wanted,
        member: newPanel.memberName,
        deliverable: newPanel.deliverableSummary,
        hours: newPanel.estimatedHours,
      });
      state.activeMarketId = newPanel.id;

      renderMarketplace();
      renderCategoryGrid();

      bodyEl.innerHTML = `
        <div class="modal-success">
          <div class="modal-success-row">
            ${ICONS.checkCircle}
            <div>
              <h3>Trade proposal published to Marketplace</h3>
              <p class="modal-sub">Your written barter contract is active and visible in the Marketplace &amp; ${escapeHtml(newPanel.category)} category.</p>
            </div>
          </div>
          <div class="contract-box">
            <div class="contract-box-head">
              <span>Written Contract Summary</span>
              <span class="cat-card-badge tabular-nums">Cost: $0 · ${newPanel.estimatedHours} hrs est.</span>
            </div>
            <div class="form-grid-2">
              <div class="contract-slot">
                <div class="contract-slot-label">You offer</div>
                <div class="contract-slot-val">${escapeHtml(newPanel.offered)}</div>
              </div>
              <div class="contract-slot">
                <div class="contract-slot-label">You receive</div>
                <div class="contract-slot-val">${escapeHtml(newPanel.wanted)}</div>
              </div>
            </div>
            <p class="modal-sub">${escapeHtml(newPanel.deliverableSummary)}</p>
          </div>
          <div class="modal-actions modal-actions--plain">
            <a href="#${escapeHtml(newPanel.id)}" class="btn btn-primary" data-close-modal="trade-modal">View in Marketplace</a>
            <button type="button" class="btn btn-ghost" data-close-modal="trade-modal">Done</button>
          </div>
        </div>
      `;
    });

    modal.classList.remove('hidden');
  }

  /* Info Modal */
  function openInfoModal(type) {
    const modal = document.getElementById('info-modal');
    const titleEl = document.getElementById('info-modal-title');
    const bodyEl = document.getElementById('info-modal-body');
    if (!modal || !titleEl || !bodyEl) return;

    const titles = {
      login: 'Log in to Barter',
      about: 'About Barter',
      contact: 'Contact Barter',
      faqs: 'Frequently Asked Questions',
      contracts: 'Written Trade Contracts',
      chat: 'Need a hand? Message our team',
    };

    titleEl.textContent = titles[type] || 'Barter';

    if (type === 'login') {
      bodyEl.innerHTML = `
        <form id="login-form" class="modal-body" novalidate>
          <p class="modal-text">Access your skill profile, active trade contracts, and saved listings.</p>
          <div>
            <label for="login-name" class="field-label">Display name</label>
            <input id="login-name" type="text" class="field-input" placeholder="e.g. Jordan Lee" />
          </div>
          <div>
            <label for="login-email" class="field-label">Email address</label>
            <input id="login-email" type="email" class="field-input" placeholder="you@example.com" required />
          </div>
          <p id="login-error" class="form-error hidden" role="alert"></p>
          <div class="modal-actions modal-actions--plain">
            <button type="button" class="btn btn-ghost" data-close-modal="info-modal">Cancel</button>
            <button type="submit" class="btn btn-primary">Continue</button>
          </div>
        </form>
      `;

      document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value.trim();
        const name = document.getElementById('login-name').value.trim();
        const errorEl = document.getElementById('login-error');
        if (!email || !email.includes('@')) {
          errorEl.textContent = 'Enter a valid email address to continue.';
          errorEl.classList.remove('hidden');
          return;
        }
        state.currentUser = name || email.split('@')[0];
        renderHeaderAuth();
        closeModal('info-modal');
      });
    } else if (type === 'about') {
      bodyEl.innerHTML = `
        <div class="modal-body">
          <p class="modal-text">Barter was built on a simple conviction: ambition should never be gated by a $300 course paywall when you already hold valuable skills someone else needs.</p>
          <p class="modal-text">Whether you write documentation, design interfaces, model spreadsheets, or speak a second language fluently, Barter pairs you directly with peers and backs every exchange with a clear, plain-English written contract.</p>
          <div class="info-note">
            <span class="logoph-cat">${ICONS.shield}</span>
            <div>
              <strong>Zero invoices. Zero fees.</strong>
              Every member joins free and confirms completion mutually before public reviews are published.
            </div>
          </div>
        </div>
      `;
    } else if (type === 'contracts') {
      bodyEl.innerHTML = `
        <div class="modal-body">
          <p class="modal-text">Every barter is backed by a lightweight, mutually confirmed written agreement so both parties know exact deliverables and timelines upfront.</p>
          <div class="contract-box">
            <div class="contract-box-head">
              <span class="contract-slot-val modal-text-icon">${ICONS.fileText} Sample Agreement · BT-1042</span>
              <span class="logoph-cat">Agreed</span>
            </div>
            <div class="form-grid-2">
              <div>
                <span class="contract-slot-label">Party A Deliverable</span>
                <div class="contract-slot-val">5 researched blog articles (1,200 words each)</div>
              </div>
              <div>
                <span class="contract-slot-label">Party B Deliverable</span>
                <div class="contract-slot-val">10 hours of 1-on-1 Python mentoring</div>
              </div>
            </div>
            <p class="modal-sub">Completion rule: Both parties confirm milestone delivery before mutual ratings are published. Cash consideration: $0.00.</p>
          </div>
        </div>
      `;
    } else if (type === 'faqs') {
      bodyEl.innerHTML = `
        <div class="faq-list">
          ${BARTER_FAQS.map(
            (item) => `
              <div class="faq-item">
                <h3>${escapeHtml(item.question)}</h3>
                <p>${escapeHtml(item.answer)}</p>
              </div>
            `,
          ).join('')}
        </div>
      `;
    } else {
      bodyEl.innerHTML = `
        <form id="support-form" class="modal-body" novalidate>
          <p class="modal-text modal-text-icon">
            <span class="logoph-cat">${ICONS.mail}</span>
            Questions about setting up a skill trade or contract scope? Send us a note.
          </p>
          <div>
            <label for="support-email" class="field-label">Your email</label>
            <input id="support-email" type="email" class="field-input" placeholder="you@example.com" required />
          </div>
          <div>
            <label for="support-message" class="field-label">How can we help?</label>
            <textarea id="support-message" rows="3" class="field-input" placeholder="Tell us what skill you're looking to trade or ask about contract terms..." required></textarea>
          </div>
          <p id="support-error" class="form-error hidden" role="alert"></p>
          <div class="modal-actions modal-actions--plain">
            <button type="button" class="btn btn-ghost" data-close-modal="info-modal">Cancel</button>
            <button type="submit" class="btn btn-primary">Send message</button>
          </div>
        </form>
      `;

      document.getElementById('support-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('support-email').value.trim();
        const message = document.getElementById('support-message').value.trim();
        const errorEl = document.getElementById('support-error');
        if (!email || !email.includes('@') || !message) {
          errorEl.textContent = 'Please enter a valid email address and your message.';
          errorEl.classList.remove('hidden');
          return;
        }
        bodyEl.innerHTML = `
          <div class="modal-success modal-success--centered">
            <span class="logoph-cat">${ICONS.checkCircle}</span>
            <h3>Message received</h3>
            <p class="modal-sub">We've logged your note for <strong>${escapeHtml(email)}</strong> and our trade support team will respond shortly.</p>
            <button type="button" class="btn btn-primary" data-close-modal="info-modal">Close</button>
          </div>
        `;
      });
    }

    modal.classList.remove('hidden');
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add('hidden');
  }

  function initEvents() {
    document.getElementById('theme-toggle').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      renderThemeButton();
    });

    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
      setMobileNavOpen(!state.mobileNavOpen);
    });

    document.getElementById('mobile-nav-drawer').addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (link) {
        setMobileNavOpen(false);
        return;
      }
      const actionBtn = e.target.closest('[data-drawer-action]');
      if (!actionBtn) return;
      const action = actionBtn.getAttribute('data-drawer-action');
      setMobileNavOpen(false);
      if (action === 'trade') openTradeModal(null);
      if (action === 'login') openInfoModal('login');
      if (action === 'signout') {
        state.currentUser = null;
        renderHeaderAuth();
      }
    });

    document.getElementById('category-search').addEventListener('input', (e) => {
      state.categorySearch = e.target.value;
      renderCategoryGrid();
    });

    document.getElementById('category-tabs').addEventListener('click', (e) => {
      const tab = e.target.closest('[data-cat-tab]');
      if (!tab) return;
      state.selectedCategory = tab.getAttribute('data-cat-tab');
      renderCategoryTabs();
      renderCategoryGrid();
    });

    document.addEventListener('click', (e) => {
      const openTradeBtn = e.target.closest('[data-open-trade]');
      if (openTradeBtn) {
        openTradeModal(null);
        return;
      }

      const marketPropose = e.target.closest('[data-market-propose]');
      if (marketPropose) {
        const panel = state.marketPanels[Number(marketPropose.getAttribute('data-market-propose'))];
        if (panel) {
          openTradeModal({
            offered: panel.wanted,
            wanted: panel.offered,
            category: panel.category,
            hours: panel.estimatedHours,
          });
        }
        return;
      }

      const catPropose = e.target.closest('[data-cat-propose]');
      if (catPropose) {
        const id = catPropose.getAttribute('data-cat-propose');
        const listing = state.categoryListings.find((item) => item.id === id);
        if (listing) {
          openTradeModal({
            offered: listing.wanted,
            wanted: listing.offered,
            category: listing.category,
            hours: listing.hours,
          });
        }
        return;
      }

      const infoTrigger = e.target.closest('[data-info-modal]');
      if (infoTrigger) {
        openInfoModal(infoTrigger.getAttribute('data-info-modal'));
        return;
      }

      const closeTrigger = e.target.closest('[data-close-modal]');
      if (closeTrigger) {
        closeModal(closeTrigger.getAttribute('data-close-modal'));
        return;
      }

      if (e.target.classList && e.target.classList.contains('modal-backdrop')) {
        e.target.classList.add('hidden');
      }
    });

    document.getElementById('newsletter-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletter-email');
      const msg = document.getElementById('newsletter-msg');
      const email = input.value.trim();
      if (!email || !email.includes('@')) {
        msg.textContent = 'Please enter a valid email address.';
        msg.className = 'news-msg news-msg--error';
        msg.classList.remove('hidden');
        return;
      }
      msg.textContent = `Subscribed ${email} to weekly updates.`;
      msg.className = 'news-msg news-msg--ok';
      msg.classList.remove('hidden');
    });

    document.getElementById('newsletter-email').addEventListener('input', () => {
      document.getElementById('newsletter-msg').classList.add('hidden');
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (state.mobileNavOpen) setMobileNavOpen(false);
        closeModal('trade-modal');
        closeModal('info-modal');
      }
    });

    if (window.matchMedia) {
      const mq = window.matchMedia('(min-width: 821px)');
      mq.addEventListener('change', (ev) => {
        if (ev.matches && state.mobileNavOpen) setMobileNavOpen(false);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderThemeButton();
    renderHeaderAuth();
    setMobileNavOpen(false);
    renderStoryCards();
    renderMarketplace();
    renderSteps();
    renderCategoryTabs();
    renderCategoryGrid();
    observeFadeElements(document);
    initEvents();
  });
})();
