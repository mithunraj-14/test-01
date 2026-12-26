/**
 * Handiva — Client-Side App Logic
 * Offline-first Indian regional handicrafts explorer.
 */
(function () {
  'use strict';

  const STORAGE_SAVED = 'handiva_saved_v1';
  const STORAGE_THEME = 'handiva_theme_v1';
  const STORAGE_USERS = 'handiva_users_v1';
  const STORAGE_SESSION = 'handiva_session_v1';

  const db = window.HandivaDB || null;
  let crafts = window.HANDIVA_CRAFTS || [];
  const regions = window.HANDIVA_REGIONS || [];
  const categories = window.HANDIVA_CATEGORIES || [];
  const popularIds = window.HANDIVA_POPULAR_IDS || [];
  const featuredProducts = window.HANDIVA_FEATURED_PRODUCTS || [];
  const guide = window.HANDIVA_GUIDE || { giFacts: [], glossary: [], careTips: [] };

  const state = {
    activeTab: 'home',
    category: 'all',
    search: '',
    giOnly: false,
    activeRegion: 'south',
    activeState: 'all',
    selectedExplorerState: 'Tamil Nadu',
    savedFilter: 'all',
    savedSort: 'recent',
    savedIds: loadSaved(),
    quizIndex: 0,
    quizScore: 0,
    quizSelected: null,
    quizDone: false,
    theme: loadTheme(),
    openCraftId: null,
    detailTab: 'story',
    welcomeVisible: true,
    authVisible: false,
    authMode: 'login',
    user: loadSession()
  };

  let toastTimer = null;

  // ---------- Storage helpers ----------
  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function persistSaved() {
    try {
      localStorage.setItem(STORAGE_SAVED, JSON.stringify([...state.savedIds]));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  function activeDbOwner() {
    return state.user && state.user.email ? state.user.email : 'guest';
  }

  async function refreshDbStatusUI() {
    if (!db) return;
    const engineEl = document.getElementById('dbEngineText');
    const badgeEl = document.getElementById('dbStatusBadge');
    const uEl = document.getElementById('dbUsersCount');
    const cEl = document.getElementById('dbCraftsCount');
    const fEl = document.getElementById('dbFavsCount');

    try {
      const stats = await db.getStats();
      if (engineEl) {
        engineEl.textContent = `Connected via ${stats.engine} (HandivaDB v1) — stores users, crafts & favourites.`;
      }
      if (badgeEl) badgeEl.textContent = 'Connected';
      if (uEl) uEl.textContent = String(stats.users);
      if (cEl) cEl.textContent = String(stats.handicrafts);
      if (fEl) fEl.textContent = String(stats.favorites);
    } catch {
      if (engineEl) engineEl.textContent = 'Using local fallback storage.';
      if (badgeEl) badgeEl.textContent = 'Offline';
    }
  }

  async function syncFavoritesFromDB() {
    if (!db) return;
    try {
      const favIds = await db.getFavorites(activeDbOwner());
      // Migrate any pre-existing localStorage guest saves once when DB is empty
      if (!favIds.length && !state.user && state.savedIds.size > 0) {
        for (const id of state.savedIds) {
          await db.addFavorite('guest', id);
        }
      } else {
        state.savedIds = new Set(favIds);
        persistSaved();
      }
      renderExplore();
      renderRegions();
      renderStatesPage();
      renderSaved();
      refreshDbStatusUI();
    } catch {
      // Fallback keeps in-memory / localStorage set active
    }
  }

  function loadUsers() {
    try {
      const raw = localStorage.getItem(STORAGE_USERS);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveUsers(users) {
    try {
      localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
    } catch {
      // Ignore storage errors
    }
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(STORAGE_SESSION);
      const parsed = raw ? JSON.parse(raw) : null;
      return parsed && parsed.email ? parsed : null;
    } catch {
      return null;
    }
  }

  function saveSession(user) {
    state.user = user;
    try {
      if (user) localStorage.setItem(STORAGE_SESSION, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_SESSION);
    } catch {
      // Ignore storage errors
    }
    updateAccountUI();
  }

  function updateAccountUI() {
    const statusText = document.getElementById('accountStatusText');
    const actionBtn = document.getElementById('accountActionBtn');
    const profileName = document.getElementById('profileName');
    const profileUsername = document.getElementById('profileUsername');
    const profileRoleBadge = document.getElementById('profileRoleBadge');
    const profileAvatar = document.getElementById('profileAvatar');
    const homeGreeting = document.getElementById('homeGreeting');

    if (homeGreeting) {
      homeGreeting.textContent = state.user && state.user.name
        ? `Namaste, ${state.user.name.split(' ')[0]} · Living Heritage`
        : 'Handiva Home · Living Heritage';
    }

    if (profileName) {
      profileName.textContent = state.user && state.user.name
        ? state.user.name
        : 'Guest Explorer';
    }

    if (profileUsername) {
      if (state.user && state.user.name) {
        const handle = state.user.name.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 18) || 'explorer';
        profileUsername.textContent = `@${handle}`;
      } else {
        profileUsername.textContent = '@guest';
      }
    }

    if (profileRoleBadge) {
      profileRoleBadge.textContent = state.user ? 'Member' : 'Guest';
      profileRoleBadge.className = state.user ? 'badge badge--primary' : 'badge badge--soft';
    }

    if (profileAvatar) {
      const initial = state.user && state.user.name
        ? state.user.name.trim().charAt(0).toUpperCase()
        : 'G';
      profileAvatar.textContent = initial;
    }

    if (!statusText || !actionBtn) return;

    if (state.user) {
      statusText.textContent = state.user.email;
      actionBtn.textContent = 'Logout';
      actionBtn.classList.remove('btn--primary');
      actionBtn.classList.add('btn--secondary');
    } else {
      statusText.textContent = 'Not signed in';
      actionBtn.textContent = 'Login / Sign Up';
      actionBtn.classList.remove('btn--secondary');
      actionBtn.classList.add('btn--primary');
    }
  }

  function loadTheme() {
    try {
      const stored = localStorage.getItem(STORAGE_THEME);
      if (stored === 'light' || stored === 'dark') return stored;
    } catch {
      // Ignore
    }
    return 'light';
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#151210' : '#B84A2D');
    }
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch {
      // Ignore
    }
  }

  function toggleTheme() {
    const next = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    showToast(next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled');
  }

  // ---------- Safe HTML helper ----------
  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  }

  // ---------- SVG Icons ----------
  const ICON_HEART = `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>`;

  const ICON_CLOSE = `
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>`;

  const ICON_SHARE = `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="18" cy="5" r="3"/>
      <circle cx="6" cy="12" r="3"/>
      <circle cx="18" cy="19" r="3"/>
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
    </svg>`;

  const ICON_PIN = `
    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>`;

  // ---------- Filtering & Lookups ----------
  function getCraftById(id) {
    return crafts.find((c) => c.id === id) || null;
  }

  function getFeaturedCraft() {
    const featured = crafts.filter((c) => c.featured);
    if (!featured.length) return crafts[0] || null;
    const dayIndex = new Date().getDate() % featured.length;
    return featured[dayIndex];
  }

  function craftMatchesQuery(craft, rawQuery) {
    const q = (rawQuery || '').trim().toLowerCase();
    if (!q) return true;
    const linkedProducts = featuredProducts
      .filter((p) => p.craftId === craft.id)
      .map((p) => `${p.name} ${p.artisan} ${p.tag}`);

    const haystack = [
      craft.name,
      craft.subtitle,
      craft.category,
      craft.categoryLabel,
      craft.regionLabel,
      craft.state,
      craft.cluster,
      craft.materials,
      ...(craft.motifs || []),
      ...linkedProducts
    ].join(' ').toLowerCase();
    return haystack.includes(q);
  }

  function getFilteredCrafts() {
    return crafts.filter((craft) => {
      if (state.category !== 'all' && craft.category !== state.category) return false;
      if (state.giOnly && !craft.giTag) return false;
      return craftMatchesQuery(craft, state.search);
    });
  }

  function syncSearchInputs(value) {
    state.search = value;
    const homeInput = document.getElementById('searchInput');
    const homeClear = document.getElementById('clearSearchBtn');
    const exploreInput = document.getElementById('exploreSearchInput');
    const exploreClear = document.getElementById('clearExploreSearchBtn');

    if (homeInput && homeInput.value !== value) homeInput.value = value;
    if (homeClear) homeClear.hidden = !value.length;
    if (exploreInput && exploreInput.value !== value) exploreInput.value = value;
    if (exploreClear) exploreClear.hidden = !value.length;
  }

  // ---------- Card Template ----------
  function renderCraftCard(craft) {
    const isSaved = state.savedIds.has(craft.id);
    return `
      <article class="craft-card" data-open-craft="${escapeHtml(craft.id)}" tabindex="0" role="button" aria-label="View details for ${escapeHtml(craft.name)}">
        <div class="craft-card__media" style="background: ${escapeHtml(craft.fallbackGradient)};">
          <img
            src="${escapeHtml(craft.image)}"
            alt="${escapeHtml(craft.name)} from ${escapeHtml(craft.cluster)}, ${escapeHtml(craft.state)}"
            loading="lazy"
            onerror="this.style.opacity='0'"
          />
          <button
            type="button"
            class="save-btn ${isSaved ? 'is-saved' : ''}"
            data-toggle-save="${escapeHtml(craft.id)}"
            aria-label="${isSaved ? 'Remove' : 'Save'} ${escapeHtml(craft.name)}"
            aria-pressed="${isSaved}"
          >
            ${ICON_HEART}
          </button>
          ${craft.giTag ? '<span class="badge badge--gi craft-card__gi">GI Tagged</span>' : ''}
        </div>
        <div class="craft-card__body">
          <span class="craft-card__region">${escapeHtml(craft.regionLabel)}</span>
          <h3 class="craft-card__title">${escapeHtml(craft.name)}</h3>
          <p class="craft-card__location">${ICON_PIN}<span>${escapeHtml(craft.cluster)}, ${escapeHtml(craft.state)}</span></p>
          <div class="craft-card__footer">
            <span class="craft-card__price">${escapeHtml(craft.priceRange)}</span>
          </div>
        </div>
      </article>
    `;
  }

  // ---------- Render Functions ----------
  function renderHero() {
    const heroEl = document.getElementById('heroSpotlight');
    if (!heroEl) return;

    const showHero = !state.search.trim() && state.category === 'all' && !state.giOnly;
    heroEl.hidden = !showHero;
    if (!showHero) return;

    const craft = getFeaturedCraft();
    if (!craft) return;
    const isSaved = state.savedIds.has(craft.id);

    heroEl.innerHTML = `
      <div class="hero-card__media" style="background: ${escapeHtml(craft.fallbackGradient)};">
        <img
          src="${escapeHtml(craft.image)}"
          alt="${escapeHtml(craft.name)} featured handicraft"
          onerror="this.style.opacity='0'"
        />
        <div class="hero-card__badges">
          <span class="badge badge--dark">Featured Craft</span>
          ${craft.giTag ? '<span class="badge badge--gi">GI · ' + escapeHtml(craft.giYear) + '</span>' : ''}
        </div>
        <button
          type="button"
          class="save-btn hero-save-btn ${isSaved ? 'is-saved' : ''}"
          data-toggle-save="${escapeHtml(craft.id)}"
          aria-label="${isSaved ? 'Remove' : 'Save'} ${escapeHtml(craft.name)}"
          aria-pressed="${isSaved}"
        >
          ${ICON_HEART}
        </button>
      </div>
      <div class="hero-card__body">
        <span class="hero-card__meta">${escapeHtml(craft.regionLabel)} · ${escapeHtml(craft.state)}</span>
        <h2 class="hero-card__title">${escapeHtml(craft.name)}</h2>
        <p class="hero-card__subtitle">${escapeHtml(craft.subtitle)}. Crafted in ${escapeHtml(craft.cluster)} using ${escapeHtml(craft.materials.toLowerCase())}.</p>
        <div class="hero-card__footer">
          <span class="hero-card__cta">Explore craft story →</span>
          <span class="hero-card__cluster">${escapeHtml(craft.craftTime)}</span>
        </div>
      </div>
    `;
    heroEl.setAttribute('data-open-craft', craft.id);
    heroEl.setAttribute('tabindex', '0');
    heroEl.setAttribute('role', 'button');
  }

  function renderCategoryPills() {
    const container = document.getElementById('categoryPills');
    if (!container) return;
    container.innerHTML = categories.map((cat) => {
      const count = cat.id === 'all'
        ? crafts.length
        : crafts.filter((c) => c.category === cat.id).length;
      const isActive = state.category === cat.id;
      return `
        <button
          type="button"
          class="category-card ${isActive ? 'is-active' : ''}"
          role="tab"
          aria-selected="${isActive}"
          data-category="${escapeHtml(cat.id)}"
        >
          <span class="category-card__icon" aria-hidden="true">${escapeHtml(cat.icon || '✦')}</span>
          <span class="category-card__label">${escapeHtml(cat.label)}</span>
          <span class="category-card__count">${count} ${count === 1 ? 'craft' : 'crafts'}</span>
        </button>
      `;
    }).join('');
  }

  function renderPopularSection(showSections) {
    const section = document.getElementById('popularSection');
    const strip = document.getElementById('popularStrip');
    if (!section || !strip) return;

    section.hidden = !showSections;
    if (!showSections) return;

    const popularCrafts = popularIds
      .map((id) => getCraftById(id))
      .filter(Boolean);

    strip.innerHTML = popularCrafts.map((craft, idx) => {
      const isSaved = state.savedIds.has(craft.id);
      return `
        <article class="popular-card" data-open-craft="${escapeHtml(craft.id)}" tabindex="0" role="button" aria-label="View popular craft ${escapeHtml(craft.name)}">
          <div class="popular-card__media" style="background: ${escapeHtml(craft.fallbackGradient)};">
            <img src="${escapeHtml(craft.image)}" alt="${escapeHtml(craft.name)}" loading="lazy" onerror="this.style.opacity='0'" />
            <span class="popular-card__rank">#${idx + 1} Popular</span>
            <button
              type="button"
              class="save-btn ${isSaved ? 'is-saved' : ''}"
              data-toggle-save="${escapeHtml(craft.id)}"
              aria-label="${isSaved ? 'Remove' : 'Save'} ${escapeHtml(craft.name)}"
              aria-pressed="${isSaved}"
            >
              ${ICON_HEART}
            </button>
          </div>
          <div class="popular-card__body">
            <span class="craft-card__region">${escapeHtml(craft.state)}</span>
            <h3 class="popular-card__title">${escapeHtml(craft.name)}</h3>
            <p class="popular-card__meta">${escapeHtml(craft.categoryLabel)} · ${escapeHtml(craft.cluster)}</p>
            <div class="popular-card__foot">
              <span class="popular-card__price">${escapeHtml(craft.priceRange)}</span>
              ${craft.giTag ? '<span class="badge badge--gi">GI</span>' : ''}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderFeaturedProducts(showSections) {
    const section = document.getElementById('featuredProductsSection');
    const grid = document.getElementById('featuredProductsGrid');
    const countEl = document.getElementById('featuredProductCount');
    if (!section || !grid) return;

    section.hidden = !showSections;
    if (!showSections) return;

    if (countEl) {
      countEl.textContent = `${featuredProducts.length} pieces`;
    }

    grid.innerHTML = featuredProducts.map((prod) => {
      const isSaved = state.savedIds.has(prod.craftId);
      return `
        <article class="product-card" data-open-craft="${escapeHtml(prod.craftId)}" tabindex="0" role="button" aria-label="View featured product ${escapeHtml(prod.name)}">
          <div class="product-card__media" style="background: ${escapeHtml(prod.fallbackGradient)};">
            <img src="${escapeHtml(prod.image)}" alt="${escapeHtml(prod.name)}" loading="lazy" onerror="this.style.opacity='0'" />
            <span class="badge badge--gi product-card__tag">${escapeHtml(prod.tag)}</span>
            <button
              type="button"
              class="save-btn ${isSaved ? 'is-saved' : ''}"
              data-toggle-save="${escapeHtml(prod.craftId)}"
              aria-label="${isSaved ? 'Remove' : 'Save'} ${escapeHtml(prod.name)}"
              aria-pressed="${isSaved}"
            >
              ${ICON_HEART}
            </button>
          </div>
          <div class="product-card__body">
            <span class="product-card__artisan">${escapeHtml(prod.artisan)}</span>
            <h3 class="product-card__title">${escapeHtml(prod.name)}</h3>
            <p class="product-card__state">${escapeHtml(prod.state)}</p>
            <div class="product-card__foot">
              <span class="product-card__price">${escapeHtml(prod.price)}</span>
              <span class="product-card__rating">★ ${escapeHtml(prod.rating)}</span>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderGallery(showSections) {
    const section = document.getElementById('gallerySection');
    const grid = document.getElementById('galleryGrid');
    const countEl = document.getElementById('galleryCount');
    if (!section || !grid) return;

    section.hidden = !showSections;
    if (!showSections) return;

    if (countEl) {
      countEl.textContent = `${crafts.length} images`;
    }

    grid.innerHTML = crafts.map((craft) => {
      const isSaved = state.savedIds.has(craft.id);
      return `
      <figure
        class="gallery-tile"
        data-open-craft="${escapeHtml(craft.id)}"
        tabindex="0"
        role="button"
        aria-label="${escapeHtml(craft.name)} from ${escapeHtml(craft.state)}"
        style="background: ${escapeHtml(craft.fallbackGradient)};"
      >
        <img
          src="${escapeHtml(craft.image)}"
          alt="${escapeHtml(craft.name)} — traditional handicraft from ${escapeHtml(craft.state)}"
          loading="lazy"
          onerror="this.style.opacity='0'"
        />
        <button
          type="button"
          class="save-btn ${isSaved ? 'is-saved' : ''}"
          data-toggle-save="${escapeHtml(craft.id)}"
          aria-label="${isSaved ? 'Remove' : 'Save'} ${escapeHtml(craft.name)}"
          aria-pressed="${isSaved}"
        >
          ${ICON_HEART}
        </button>
        <div class="gallery-tile__scrim" aria-hidden="true"></div>
        <figcaption class="gallery-tile__caption">
          <span class="gallery-tile__state">${escapeHtml(craft.state)}</span>
          <span class="gallery-tile__name">${escapeHtml(craft.name)}</span>
        </figcaption>
      </figure>
    `;
    }).join('');
  }

  function renderExplore() {
    const isFiltering = Boolean(state.search.trim()) || state.category !== 'all' || state.giOnly;
    renderHero();
    renderCategoryPills();
    renderPopularSection(!isFiltering);
    renderFeaturedProducts(!isFiltering);
    renderGallery(!isFiltering);

    const filtered = getFilteredCrafts();
    const grid = document.getElementById('craftGrid');
    const empty = document.getElementById('exploreEmpty');
    const count = document.getElementById('resultCount');
    const statusBar = document.getElementById('searchStatusBar');
    const statusText = document.getElementById('searchStatusText');

    if (statusBar && statusText) {
      if (isFiltering) {
        const parts = [];
        if (state.search.trim()) parts.push(`“${state.search.trim()}”`);
        if (state.category !== 'all') {
          const catObj = categories.find((c) => c.id === state.category);
          if (catObj) parts.push(catObj.label);
        }
        if (state.giOnly) parts.push('GI Tagged');
        statusText.textContent = `${filtered.length} ${filtered.length === 1 ? 'match' : 'matches'} for ${parts.join(' · ')}`;
        statusBar.hidden = false;
      } else {
        statusBar.hidden = true;
      }
    }

    if (count) {
      count.textContent = `${filtered.length} ${filtered.length === 1 ? 'craft' : 'crafts'}`;
    }

    if (grid && empty) {
      if (filtered.length === 0) {
        grid.innerHTML = '';
        empty.hidden = false;
      } else {
        empty.hidden = true;
        grid.innerHTML = filtered.map(renderCraftCard).join('');
      }
    }
  }

  function getUniqueStates() {
    const priority = ['Tamil Nadu', 'Rajasthan', 'Kerala', 'Karnataka'];
    const found = [...new Set(crafts.map((c) => c.state))];
    return [
      ...priority.filter((s) => found.includes(s)),
      ...found.filter((s) => !priority.includes(s)).sort()
    ];
  }

  function renderStateChips() {
    const strip = document.getElementById('stateFilterStrip');
    const countEl = document.getElementById('stateResultCount');
    if (!strip) return;

    const stateList = ['all', ...getUniqueStates()];
    strip.innerHTML = stateList.map((st) => {
      const label = st === 'all' ? 'All States' : st;
      const isActive = state.activeState === st;
      const count = st === 'all'
        ? crafts.length
        : crafts.filter((c) => c.state === st).length;
      return `
        <button
          type="button"
          class="pill ${isActive ? 'is-active' : ''}"
          role="tab"
          aria-selected="${isActive}"
          data-select-state="${escapeHtml(st)}"
        ><span>${escapeHtml(label)}</span><span class="pill__count">${count}</span></button>
      `;
    }).join('');

    if (countEl) {
      const shown = state.activeState === 'all'
        ? crafts.filter((c) => c.region === state.activeRegion).length
        : crafts.filter((c) => c.state === state.activeState).length;
      countEl.textContent = state.activeState === 'all'
        ? `${crafts.length} crafts across ${getUniqueStates().length} states`
        : `${shown} ${shown === 1 ? 'craft' : 'crafts'} in ${state.activeState}`;
    }
  }

  // ---------- Local Artisans Spotlight (Prompt 13) ----------
  function renderArtisanSpotlights() {
    const grid = document.getElementById('artisanSpotlightGrid');
    if (!grid) return;
    const spotlightIds = ['banarasi-silk', 'jaipur-blue-pottery', 'aranmula-kannadi', 'madhubani-painting'];
    const items = spotlightIds.map((id) => getCraftById(id)).filter((c) => c && c.artisanProfile);

    grid.innerHTML = items.map((craft) => {
      const a = craft.artisanProfile;
      return `
        <article class="artisan-card" data-open-craft="${escapeHtml(craft.id)}" data-open-craft-tab="process" tabindex="0" role="button" aria-label="Explore ${escapeHtml(a.community)}">
          <div class="artisan-card__top">
            <span class="artisan-card__thumb" style="background: ${escapeHtml(craft.fallbackGradient)};">
              <img src="${escapeHtml(craft.image)}" alt="${escapeHtml(craft.name)}" loading="lazy" onerror="this.style.opacity='0'" />
            </span>
            <div>
              <h3 class="artisan-card__title">${escapeHtml(a.community)}</h3>
              <p class="artisan-card__meta">${escapeHtml(craft.cluster)}, ${escapeHtml(craft.state)}</p>
            </div>
          </div>
          <p class="artisan-card__desc">${escapeHtml(a.howCreated)}</p>
          <div class="artisan-skill-row">
            ${(a.skills || []).map((sk) => `<span class="skill-pill">${escapeHtml(sk)}</span>`).join('')}
          </div>
        </article>
      `;
    }).join('');
  }

  function renderRegions() {
    renderStateChips();
    renderArtisanSpotlights();

    const region = regions.find((r) => r.id === state.activeRegion) || regions[0];
    if (!region) return;

    const usingState = state.activeState !== 'all';

    // Highlight SVG map zones & labels
    document.querySelectorAll('.map-zone, .map-label, .map-sublabel').forEach((el) => {
      const isMatch = !usingState && el.getAttribute('data-region') === region.id;
      el.classList.toggle('is-active', isMatch);
    });

    // Region chips
    const chipsWrap = document.getElementById('regionChips');
    if (chipsWrap) {
      chipsWrap.innerHTML = regions.map((r) => `
        <button
          type="button"
          class="region-chip ${!usingState && r.id === region.id ? 'is-active' : ''}"
          data-select-region="${escapeHtml(r.id)}"
        >${escapeHtml(r.name)}</button>
      `).join('');
    }

    // Region or State summary & search filter (Prompt 10)
    const summaryEl = document.getElementById('regionSummary');
    const hasSearch = Boolean(state.search.trim());
    let filteredCrafts = usingState
      ? crafts.filter((c) => c.state === state.activeState)
      : crafts.filter((c) => c.region === region.id);

    if (hasSearch) {
      filteredCrafts = crafts.filter((c) => craftMatchesQuery(c, state.search));
    }

    if (summaryEl) {
      if (hasSearch) {
        summaryEl.innerHTML = `
          <p class="eyebrow">Search Results</p>
          <h2 class="region-summary__title">“${escapeHtml(state.search.trim())}”</h2>
          <p class="region-summary__states">${filteredCrafts.length} ${filteredCrafts.length === 1 ? 'matching handicraft' : 'matching handicrafts'}</p>
          <p class="region-summary__desc">Filtered by product name, state, or category across all Indian regions.</p>
        `;
      } else if (usingState) {
        const clusters = [...new Set(filteredCrafts.map((c) => c.cluster))].join(' · ');
        const regName = filteredCrafts[0] ? filteredCrafts[0].regionLabel : 'India';
        summaryEl.innerHTML = `
          <p class="eyebrow">${escapeHtml(regName)} · State Spotlight</p>
          <h2 class="region-summary__title">${escapeHtml(state.activeState)}</h2>
          <p class="region-summary__states">${escapeHtml(clusters)}</p>
          <p class="region-summary__desc">Showing ${filteredCrafts.length} curated ${filteredCrafts.length === 1 ? 'handicraft tradition' : 'handicraft traditions'} from ${escapeHtml(state.activeState)}.</p>
        `;
      } else {
        summaryEl.innerHTML = `
          <p class="eyebrow">${escapeHtml(region.tagline)}</p>
          <h2 class="region-summary__title">${escapeHtml(region.label)}</h2>
          <p class="region-summary__states">${escapeHtml(region.states)}</p>
          <p class="region-summary__desc">${escapeHtml(region.description)}</p>
        `;
      }
    }

    // Filtered craft list
    const grid = document.getElementById('regionCraftGrid');
    if (grid) {
      grid.innerHTML = filteredCrafts.map(renderCraftCard).join('');
    }
  }

  // ---------- Dedicated State Explorer Page (Prompt 11) ----------
  function renderStatesPage() {
    const dropdown = document.getElementById('stateDropdown');
    const cardGrid = document.getElementById('stateCardGrid');
    const totalCount = document.getElementById('statesTotalCount');
    const banner = document.getElementById('stateBanner');
    const heading = document.getElementById('stateShowcaseHeading');
    const showcaseCount = document.getElementById('stateShowcaseCount');
    const showcaseGrid = document.getElementById('stateShowcaseGrid');

    const states = getUniqueStates();
    if (!states.length) return;
    if (!states.includes(state.selectedExplorerState)) {
      state.selectedExplorerState = states[0];
    }

    if (totalCount) {
      totalCount.textContent = `${states.length} states`;
    }

    if (dropdown) {
      dropdown.innerHTML = states.map((st) => {
        const count = crafts.filter((c) => c.state === st).length;
        return `<option value="${escapeHtml(st)}" ${st === state.selectedExplorerState ? 'selected' : ''}>${escapeHtml(st)} (${count} ${count === 1 ? 'craft' : 'crafts'})</option>`;
      }).join('');
    }

    if (cardGrid) {
      cardGrid.innerHTML = states.map((st) => {
        const stCrafts = crafts.filter((c) => c.state === st);
        const lead = stCrafts[0];
        const isActive = st === state.selectedExplorerState;
        return `
          <button
            type="button"
            class="state-tile ${isActive ? 'is-active' : ''}"
            data-explorer-state="${escapeHtml(st)}"
            aria-pressed="${isActive}"
          >
            <span class="state-tile__thumb" style="background: ${escapeHtml(lead.fallbackGradient)};">
              <img src="${escapeHtml(lead.image)}" alt="" loading="lazy" onerror="this.style.opacity='0'" />
            </span>
            <span class="state-tile__info">
              <span class="state-tile__name">${escapeHtml(st)}</span>
              <span class="state-tile__meta">${stCrafts.length} ${stCrafts.length === 1 ? 'handicraft' : 'handicrafts'}</span>
            </span>
          </button>
        `;
      }).join('');
    }

    const activeCrafts = crafts.filter((c) => c.state === state.selectedExplorerState);
    const regionObj = regions.find((r) => r.id === (activeCrafts[0] && activeCrafts[0].region));
    const giCount = activeCrafts.filter((c) => c.giTag).length;
    const clusters = [...new Set(activeCrafts.map((c) => c.cluster))].join(' · ');
    const catLabels = [...new Set(activeCrafts.map((c) => c.categoryLabel))];

    if (banner) {
      banner.innerHTML = `
        <p class="eyebrow">${escapeHtml(regionObj ? regionObj.label : 'India')} · State Heritage</p>
        <h2 class="state-banner__title">${escapeHtml(state.selectedExplorerState)}</h2>
        <p class="state-banner__meta">${escapeHtml(clusters)}</p>
        <p class="state-banner__desc">${escapeHtml(regionObj ? regionObj.description : 'Explore authentic regional handicrafts from this Indian state.')}</p>
        <div class="state-banner__pills">
          <span class="badge badge--primary">${activeCrafts.length} ${activeCrafts.length === 1 ? 'Traditional Craft' : 'Traditional Crafts'}</span>
          ${giCount ? `<span class="badge badge--gi">${giCount} GI Tagged</span>` : ''}
          ${catLabels.map((lbl) => `<span class="badge badge--soft">${escapeHtml(lbl)}</span>`).join('')}
        </div>
      `;
    }

    if (heading) {
      heading.textContent = `Handicrafts of ${state.selectedExplorerState}`;
    }
    if (showcaseCount) {
      showcaseCount.textContent = `${activeCrafts.length} ${activeCrafts.length === 1 ? 'craft' : 'crafts'}`;
    }
    if (showcaseGrid) {
      showcaseGrid.innerHTML = activeCrafts.map(renderCraftCard).join('');
    }
  }

  function renderSaved() {
    const savedOrder = [...state.savedIds].reverse();
    const savedCrafts = savedOrder.map((id) => getCraftById(id)).filter(Boolean);
    const count = savedCrafts.length;

    // Update nav badges
    const desktopBadge = document.getElementById('desktopSavedCount');
    const mobileBadge = document.getElementById('mobileSavedBadge');
    if (desktopBadge) {
      desktopBadge.textContent = String(count);
      desktopBadge.hidden = count === 0;
    }
    if (mobileBadge) {
      mobileBadge.textContent = String(count);
      mobileBadge.hidden = count === 0;
    }

    const statsEl = document.getElementById('savedStats');
    const toolbarEl = document.getElementById('savedToolbar');
    const countTextEl = document.getElementById('savedCountText');
    const filterStrip = document.getElementById('savedFilterStrip');
    const sortSelect = document.getElementById('savedSortSelect');
    const gridEl = document.getElementById('savedGrid');
    const emptyEl = document.getElementById('savedEmpty');

    if (!statsEl || !gridEl || !emptyEl) return;

    const uniqueRegions = new Set(savedCrafts.map((c) => c.region)).size;
    const giCount = savedCrafts.filter((c) => c.giTag).length;

    const pSaved = document.getElementById('profileSavedCount');
    const pRegions = document.getElementById('profileRegionsCount');
    const pGi = document.getElementById('profileGiCount');
    if (pSaved) pSaved.textContent = String(count);
    if (pRegions) pRegions.textContent = String(uniqueRegions);
    if (pGi) pGi.textContent = String(giCount);

    // Sync Profile saved items preview (Prompt 18)
    const pPreview = document.getElementById('profileSavedPreview');
    const pSub = document.getElementById('profileSavedSubtitle');
    if (pSub) {
      pSub.textContent = count === 0
        ? 'No handicrafts saved yet'
        : `Showing ${Math.min(count, 4)} of ${count} saved ${count === 1 ? 'item' : 'items'}`;
    }
    if (pPreview) {
      if (count === 0) {
        pPreview.innerHTML = `<p class="profile-saved-empty">Tap the heart icon on any handicraft to see your favourites right here.</p>`;
      } else {
        pPreview.innerHTML = savedCrafts.slice(0, 4).map((craft) => `
          <div class="profile-saved-item" data-open-craft="${escapeHtml(craft.id)}" tabindex="0" role="button" aria-label="Open saved craft ${escapeHtml(craft.name)}">
            <span class="profile-saved-item__thumb" style="background: ${escapeHtml(craft.fallbackGradient)};">
              <img src="${escapeHtml(craft.image)}" alt="${escapeHtml(craft.name)}" loading="lazy" onerror="this.style.opacity='0'" />
            </span>
            <span class="profile-saved-item__body">
              <span class="profile-saved-item__name">${escapeHtml(craft.name)}</span>
              <span class="profile-saved-item__meta">${escapeHtml(craft.state)} · ${escapeHtml(craft.categoryLabel)}</span>
            </span>
            <button
              type="button"
              class="save-btn is-saved"
              style="position: static; flex: 0 0 34px; width: 34px; height: 34px; box-shadow: none;"
              data-toggle-save="${escapeHtml(craft.id)}"
              aria-label="Remove ${escapeHtml(craft.name)}"
              aria-pressed="true"
            >${ICON_HEART}</button>
          </div>
        `).join('');
      }
    }

    if (count === 0) {
      state.savedFilter = 'all';
      if (toolbarEl) toolbarEl.hidden = true;
      if (filterStrip) filterStrip.hidden = true;
      statsEl.hidden = true;
      gridEl.innerHTML = '';
      emptyEl.hidden = false;
      return;
    }

    if (toolbarEl) toolbarEl.hidden = false;
    if (countTextEl) {
      countTextEl.textContent = `${count} ${count === 1 ? 'favourite saved' : 'favourites saved'}`;
    }
    if (sortSelect && sortSelect.value !== state.savedSort) {
      sortSelect.value = state.savedSort;
    }

    // Dynamic category filters for saved crafts (Prompt 15)
    const presentCatIds = [...new Set(savedCrafts.map((c) => c.category))];
    if (state.savedFilter !== 'all' && !presentCatIds.includes(state.savedFilter)) {
      state.savedFilter = 'all';
    }
    if (filterStrip) {
      filterStrip.hidden = presentCatIds.length < 2;
      const chipList = ['all', ...presentCatIds];
      filterStrip.innerHTML = chipList.map((catId) => {
        const catObj = categories.find((c) => c.id === catId);
        const label = catId === 'all' ? 'All Saved' : (catObj ? catObj.label : catId);
        const catCount = catId === 'all' ? count : savedCrafts.filter((c) => c.category === catId).length;
        const isActive = state.savedFilter === catId;
        return `
          <button
            type="button"
            class="pill ${isActive ? 'is-active' : ''}"
            role="tab"
            aria-selected="${isActive}"
            data-saved-filter="${escapeHtml(catId)}"
          ><span>${escapeHtml(label)}</span><span class="pill__count">${catCount}</span></button>
        `;
      }).join('');
    }

    let displayed = state.savedFilter === 'all'
      ? [...savedCrafts]
      : savedCrafts.filter((c) => c.category === state.savedFilter);

    if (state.savedSort === 'name') {
      displayed.sort((a, b) => a.name.localeCompare(b.name));
    } else if (state.savedSort === 'state') {
      displayed.sort((a, b) => a.state.localeCompare(b.state) || a.name.localeCompare(b.name));
    }

    statsEl.hidden = false;
    statsEl.innerHTML = `
      <div class="stat-tile">
        <span class="stat-tile__value">${count}</span>
        <span class="stat-tile__label">Saved</span>
      </div>
      <div class="stat-tile">
        <span class="stat-tile__value">${uniqueRegions}</span>
        <span class="stat-tile__label">Regions</span>
      </div>
      <div class="stat-tile">
        <span class="stat-tile__value">${giCount}</span>
        <span class="stat-tile__label">GI Tagged</span>
      </div>
    `;

    emptyEl.hidden = true;
    gridEl.innerHTML = displayed.map(renderCraftCard).join('');
  }

  function renderQuiz() {
    const body = document.getElementById('quizBody');
    const badge = document.getElementById('quizProgressBadge');
    const questions = guide.quiz || [];
    if (!body || !questions.length) return;

    if (state.quizDone) {
      if (badge) badge.textContent = 'Done';
      const pct = Math.round((state.quizScore / questions.length) * 100);
      const msg = pct === 100
        ? 'Brilliant! You know India’s living craft traditions well.'
        : pct >= 50
          ? 'Great job! Explore more craft cards to master the rest.'
          : 'Fun start! Browse the quick lessons above and try again.';
      body.innerHTML = `
        <div class="quiz-result">
          <span class="quiz-result__score">${state.quizScore} / ${questions.length}</span>
          <p>${escapeHtml(msg)}</p>
          <button type="button" class="btn btn--primary" id="quizRestartBtn">Try Again</button>
        </div>
      `;
      return;
    }

    const q = questions[state.quizIndex];
    if (!q) return;
    if (badge) badge.textContent = `${state.quizIndex + 1} / ${questions.length}`;

    const answered = state.quizSelected !== null;
    body.innerHTML = `
      <p class="quiz-question">${escapeHtml(q.question)}</p>
      <div class="quiz-options">
        ${q.options.map((opt, idx) => {
          let cls = 'quiz-option';
          if (answered) {
            if (idx === q.answer) cls += ' is-correct';
            else if (idx === state.quizSelected) cls += ' is-wrong';
          }
          return `<button type="button" class="${cls}" data-quiz-option="${idx}" ${answered ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
        }).join('')}
      </div>
      ${answered ? `
        <p class="quiz-feedback"><strong>${state.quizSelected === q.answer ? 'Correct!' : 'Not quite:'}</strong> ${escapeHtml(q.explain)}</p>
        <div class="quiz-actions">
          <span class="result-count">Score: ${state.quizScore}</span>
          <button type="button" class="btn btn--primary" id="quizNextBtn">${state.quizIndex === questions.length - 1 ? 'See Score' : 'Next Question →'}</button>
        </div>
      ` : ''}
    `;
  }

  function renderGuide() {
    const lessonsEl = document.getElementById('learningLessonsGrid');
    const giEl = document.getElementById('giFactsList');
    const careEl = document.getElementById('careTipsList');
    const glossaryEl = document.getElementById('glossaryGrid');

    if (lessonsEl) {
      lessonsEl.innerHTML = (guide.lessons || []).map((lesson) => `
        <article class="lesson-card">
          <div class="lesson-card__top">
            <span class="lesson-card__icon" aria-hidden="true">${escapeHtml(lesson.icon)}</span>
            <span class="lesson-card__time">${escapeHtml(lesson.level)}</span>
          </div>
          <h3 class="lesson-card__title">${escapeHtml(lesson.title)}</h3>
          <p class="lesson-card__summary">${escapeHtml(lesson.summary)}</p>
          <p class="lesson-card__takeaway">Key tip: ${escapeHtml(lesson.takeaway)}</p>
        </article>
      `).join('');
    }

    renderQuiz();

    if (giEl) {
      giEl.innerHTML = guide.giFacts.map((fact) => `
        <div class="guide-fact">
          <h3>${escapeHtml(fact.title)}</h3>
          <p>${escapeHtml(fact.text)}</p>
        </div>
      `).join('');
    }

    if (careEl) {
      careEl.innerHTML = guide.careTips.map((tip) => `
        <div class="care-item">
          <span class="care-item__icon" aria-hidden="true">${escapeHtml(tip.icon)}</span>
          <div>
            <h3>${escapeHtml(tip.title)}</h3>
            <p>${escapeHtml(tip.text)}</p>
          </div>
        </div>
      `).join('');
    }

    if (glossaryEl) {
      glossaryEl.innerHTML = guide.glossary.map((item) => `
        <article class="glossary-card">
          <div class="glossary-card__head">
            <h3 class="glossary-card__term">${escapeHtml(item.term)}</h3>
            <span class="glossary-card__origin">${escapeHtml(item.origin)}</span>
          </div>
          <p>${escapeHtml(item.definition)}</p>
        </article>
      `).join('');
    }
  }

  // ---------- Craft Detail Sheet ----------
  function renderDetailSheet() {
    const overlay = document.getElementById('detailOverlay');
    const content = document.getElementById('detailContent');
    const sheet = document.getElementById('detailSheet');
    if (!overlay || !content || !sheet) return;

    const craft = getCraftById(state.openCraftId);
    if (!craft) {
      overlay.hidden = true;
      overlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      return;
    }

    const isSaved = state.savedIds.has(craft.id);
    const currentIndex = crafts.findIndex((c) => c.id === craft.id);
    const nextCraft = crafts[(currentIndex + 1) % crafts.length];

    let panelHtml = '';
    if (state.detailTab === 'story') {
      panelHtml = `
        <div class="detail-copy-block">
          <span class="fact-box__label">Overview</span>
          <p>${escapeHtml(craft.story)}</p>
        </div>
        <div class="heritage-stack">
          ${craft.history ? `
          <div class="note-box note-box--history">
            <h4>History</h4>
            <p>${escapeHtml(craft.history)}</p>
          </div>` : ''}
          ${craft.tradition ? `
          <div class="note-box note-box--tradition">
            <h4>Tradition</h4>
            <p>${escapeHtml(craft.tradition)}</p>
          </div>` : ''}
          ${craft.culturalImportance ? `
          <div class="note-box note-box--cultural">
            <h4>Cultural Importance</h4>
            <p>${escapeHtml(craft.culturalImportance)}</p>
          </div>` : ''}
        </div>
        <div class="note-box" style="margin-top: 12px;">
          <h4>Artisan Cluster</h4>
          <p>${escapeHtml(craft.artisanNote)}</p>
        </div>
        <div style="margin-top: 12px;">
          <span class="fact-box__label">Signature Motifs</span>
          <div class="motif-wrap">
            ${(craft.motifs || []).map((m) => `<span class="motif-chip">${escapeHtml(m)}</span>`).join('')}
          </div>
        </div>
      `;
    } else if (state.detailTab === 'process') {
      const a = craft.artisanProfile;
      panelHtml = `
        ${a ? `
        <div class="artisan-detail-card">
          <span class="fact-box__label">Local Artisans</span>
          <h3 class="artisan-detail-card__title">${escapeHtml(a.community)}</h3>
          <p class="artisan-detail-card__exp">${escapeHtml(a.experience)}</p>
          <p class="artisan-detail-card__text">${escapeHtml(a.howCreated)}</p>
          <span class="fact-box__label" style="margin-bottom: 6px;">Core Skills</span>
          <div class="artisan-skill-row">
            ${(a.skills || []).map((sk) => `<span class="skill-pill">${escapeHtml(sk)}</span>`).join('')}
          </div>
          <p class="artisan-detail-card__tools"><strong>Traditional Tools:</strong> ${escapeHtml(a.tools)}</p>
        </div>` : ''}
        <span class="fact-box__label" style="margin-bottom: 8px; display: block;">How They Create It — Step by Step</span>
        <ol class="process-list">
          ${(craft.process || []).map((step, idx) => `
            <li class="process-step">
              <span class="process-step__num">${idx + 1}</span>
              <div>
                <h4>${escapeHtml(step.title)}</h4>
                <p>${escapeHtml(step.detail)}</p>
              </div>
            </li>
          `).join('')}
        </ol>
      `;
    } else {
      panelHtml = `
        <div class="note-box note-box--gold">
          <h4>How to Spot Authenticity</h4>
          <p>${escapeHtml(craft.authenticity)}</p>
        </div>
        <div class="note-box">
          <h4>Care & Preservation</h4>
          <p>${escapeHtml(craft.care)}</p>
        </div>
      `;
    }

    content.innerHTML = `
      <div class="detail-hero" style="background: ${escapeHtml(craft.fallbackGradient)};">
        <img src="${escapeHtml(craft.image)}" alt="${escapeHtml(craft.name)}" onerror="this.style.opacity='0'" />
        <div class="detail-hero__scrim"></div>
        <div class="detail-hero__actions">
          <button type="button" class="detail-round-btn" id="detailCloseBtn" aria-label="Close details">
            ${ICON_CLOSE}
          </button>
          <div style="display:flex; gap:8px;">
            <button type="button" class="detail-round-btn" id="detailShareBtn" aria-label="Share ${escapeHtml(craft.name)}">
              ${ICON_SHARE}
            </button>
            <button type="button" class="detail-round-btn ${isSaved ? 'is-saved' : ''}" data-toggle-save="${escapeHtml(craft.id)}" aria-label="${isSaved ? 'Remove' : 'Save'} ${escapeHtml(craft.name)}" aria-pressed="${isSaved}">
              ${ICON_HEART}
            </button>
          </div>
        </div>
        <div class="detail-hero__badges">
          <span class="badge badge--dark">${escapeHtml(craft.categoryLabel)}</span>
          <span class="badge badge--dark">${escapeHtml(craft.state)}</span>
          ${craft.giTag ? '<span class="badge badge--gi">GI · ' + escapeHtml(craft.giYear) + '</span>' : ''}
        </div>
      </div>

      <div class="detail-body">
        <h2 class="detail-title" id="detailTitle">${escapeHtml(craft.name)}</h2>
        <p class="detail-subtitle">${escapeHtml(craft.subtitle)} — ${escapeHtml(craft.cluster)}, ${escapeHtml(craft.state)}</p>

        <div class="detail-facts">
          <div class="fact-box">
            <span class="fact-box__label">Materials</span>
            <span class="fact-box__value">${escapeHtml(craft.materials)}</span>
          </div>
          <div class="fact-box">
            <span class="fact-box__label">Crafting Time</span>
            <span class="fact-box__value">${escapeHtml(craft.craftTime)}</span>
          </div>
          <div class="fact-box">
            <span class="fact-box__label">Typical Range</span>
            <span class="fact-box__value">${escapeHtml(craft.priceRange)}</span>
          </div>
          <div class="fact-box">
            <span class="fact-box__label">GI Registry</span>
            <span class="fact-box__value">${craft.giTag ? 'Registered (' + escapeHtml(craft.giYear) + ')' : 'Heritage Tradition'}</span>
          </div>
        </div>

        <div class="detail-tabs" role="tablist" aria-label="Craft information">
          <button type="button" class="detail-tab ${state.detailTab === 'story' ? 'is-active' : ''}" data-detail-tab="story" role="tab" aria-selected="${state.detailTab === 'story'}">Heritage</button>
          <button type="button" class="detail-tab ${state.detailTab === 'process' ? 'is-active' : ''}" data-detail-tab="process" role="tab" aria-selected="${state.detailTab === 'process'}">Artisans</button>
          <button type="button" class="detail-tab ${state.detailTab === 'care' ? 'is-active' : ''}" data-detail-tab="care" role="tab" aria-selected="${state.detailTab === 'care'}">Care</button>
        </div>

        <div class="detail-panel">${panelHtml}</div>

        <div class="detail-footer-nav">
          <span class="result-count">${escapeHtml(craft.regionLabel)} · ${currentIndex + 1} of ${crafts.length}</span>
          ${nextCraft ? `<button type="button" class="btn btn--secondary" data-open-craft="${escapeHtml(nextCraft.id)}">Next: ${escapeHtml(nextCraft.name.split(' ').slice(0, 2).join(' '))} →</button>` : ''}
        </div>
      </div>
    `;

    overlay.hidden = false;
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function openCraft(id, initialTab = 'story') {
    if (!getCraftById(id)) return;
    state.openCraftId = id;
    state.detailTab = initialTab;
    renderDetailSheet();
    const sheet = document.getElementById('detailSheet');
    if (sheet) sheet.scrollTop = 0;
  }

  function closeCraft() {
    state.openCraftId = null;
    renderDetailSheet();
  }

  function toggleSave(id) {
    const craft = getCraftById(id);
    if (!craft) return;
    const owner = activeDbOwner();
    if (state.savedIds.has(id)) {
      state.savedIds.delete(id);
      if (db) db.removeFavorite(owner, id).then(refreshDbStatusUI).catch(() => {});
      showToast(`Removed ${craft.name}`);
    } else {
      state.savedIds.add(id);
      if (db) db.addFavorite(owner, id).then(refreshDbStatusUI).catch(() => {});
      showToast(`Saved ${craft.name}`);
    }
    persistSaved();
    renderExplore();
    renderRegions();
    renderStatesPage();
    renderSaved();
    if (state.openCraftId) renderDetailSheet();
  }

  // ---------- Tab Navigation ----------
  function switchTab(tab, updateHash = true) {
    const aliasMap = { regions: 'explore', guide: 'profile' };
    const normalized = aliasMap[tab] || tab;
    const validTabs = ['home', 'explore', 'states', 'saved', 'profile'];
    const target = validTabs.includes(normalized) ? normalized : 'home';
    state.activeTab = target;

    document.querySelectorAll('.view').forEach((v) => {
      v.classList.toggle('is-active', v.id === `view-${target}`);
    });

    const navHighlight = target === 'states' ? 'explore' : target;
    if (state.openCraftId) {
      state.openCraftId = null;
      renderDetailSheet();
    }
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      const isActive = btn.getAttribute('data-tab') === navHighlight;
      btn.classList.toggle('is-active', isActive);
      if (btn.classList.contains('bottom-nav__item')) {
        if (isActive) btn.setAttribute('aria-current', 'page');
        else btn.removeAttribute('aria-current');
      }
    });

    if (target === 'states') {
      renderStatesPage();
    }

    if (updateHash && location.hash !== `#${target}`) {
      history.replaceState(null, '', `#${target}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------- Share helper ----------
  async function shareCraft(craft) {
    const text = `${craft.name} (${craft.cluster}, ${craft.state}) — ${craft.subtitle}. Explored on Handiva.`;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${craft.name} · Handiva`, text });
        return;
      } catch {
        // User cancelled or unsupported
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      showToast('Craft summary copied to clipboard');
    } catch {
      showToast('Ready to share: ' + craft.name);
    }
  }

  // ---------- Welcome & Auth Screens ----------
  function showWelcome(updateHash = true) {
    if (state.openCraftId) {
      state.openCraftId = null;
      renderDetailSheet();
    }
    const screen = document.getElementById('welcomeScreen');
    const auth = document.getElementById('authScreen');
    if (auth) {
      state.authVisible = false;
      auth.classList.add('is-hidden');
      auth.setAttribute('aria-hidden', 'true');
    }
    if (!screen) return;
    state.welcomeVisible = true;
    screen.classList.remove('is-hidden');
    screen.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (updateHash && location.hash !== '#welcome') {
      history.replaceState(null, '', '#welcome');
    }
  }

  function dismissWelcome(targetTab = 'home', updateHash = true) {
    const screen = document.getElementById('welcomeScreen');
    if (screen) {
      state.welcomeVisible = false;
      screen.classList.add('is-hidden');
      screen.setAttribute('aria-hidden', 'true');
    }
    const auth = document.getElementById('authScreen');
    if (auth) {
      state.authVisible = false;
      auth.classList.add('is-hidden');
      auth.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = state.openCraftId ? 'hidden' : '';
    switchTab(targetTab, updateHash);
  }

  function showAuth(mode = 'login', updateHash = true) {
    if (state.openCraftId) {
      state.openCraftId = null;
      renderDetailSheet();
    }
    const screen = document.getElementById('welcomeScreen');
    const auth = document.getElementById('authScreen');
    if (screen) {
      state.welcomeVisible = false;
      screen.classList.add('is-hidden');
      screen.setAttribute('aria-hidden', 'true');
    }
    if (!auth) return;
    setAuthMode(mode);
    state.authVisible = true;
    auth.classList.remove('is-hidden');
    auth.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (updateHash && location.hash !== '#login' && location.hash !== '#signup') {
      history.replaceState(null, '', mode === 'signup' ? '#signup' : '#login');
    }
  }

  function setAuthMessage(text, isSuccess = false) {
    const msg = document.getElementById('authMessage');
    if (!msg) return;
    if (!text) {
      msg.hidden = true;
      msg.textContent = '';
      msg.classList.remove('is-success');
      return;
    }
    msg.textContent = text;
    msg.classList.toggle('is-success', isSuccess);
    msg.hidden = false;
  }

  function setAuthMode(mode) {
    state.authMode = mode === 'signup' ? 'signup' : 'login';
    const isSignup = state.authMode === 'signup';

    const title = document.getElementById('authTitle');
    const subtitle = document.getElementById('authSubtitle');
    const nameGroup = document.getElementById('authNameGroup');
    const passwordInput = document.getElementById('authPassword');
    const submitBtn = document.getElementById('authSubmitBtn');
    const switchText = document.getElementById('authSwitchText');
    const switchBtn = document.getElementById('authSwitchBtn');
    const loginTab = document.getElementById('tabLoginBtn');
    const signupTab = document.getElementById('tabSignupBtn');

    if (title) title.textContent = isSignup ? 'Create account' : 'Welcome back';
    if (subtitle) {
      subtitle.textContent = isSignup
        ? 'Join Handiva to explore and bookmark Indian regional handicrafts.'
        : 'Sign in with your email and password to continue exploring.';
    }
    if (nameGroup) nameGroup.hidden = !isSignup;
    if (passwordInput) {
      passwordInput.setAttribute('autocomplete', isSignup ? 'new-password' : 'current-password');
      passwordInput.placeholder = isSignup ? 'At least 6 characters' : 'Enter your password';
    }
    if (submitBtn) submitBtn.textContent = isSignup ? 'Sign Up' : 'Login';
    if (switchText) switchText.textContent = isSignup ? 'Already have an account?' : 'New to Handiva?';
    if (switchBtn) switchBtn.textContent = isSignup ? 'Login' : 'Sign Up';

    if (loginTab) {
      loginTab.classList.toggle('is-active', !isSignup);
      loginTab.setAttribute('aria-selected', String(!isSignup));
    }
    if (signupTab) {
      signupTab.classList.toggle('is-active', isSignup);
      signupTab.setAttribute('aria-selected', String(isSignup));
    }
    setAuthMessage('');
  }

  async function handleAuthSubmit(e) {
    e.preventDefault();
    const nameInput = document.getElementById('authName');
    const emailInput = document.getElementById('authEmail');
    const passwordInput = document.getElementById('authPassword');

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim().toLowerCase() : '';
    const password = passwordInput ? passwordInput.value : '';

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setAuthMessage('Please enter a valid email address.');
      if (emailInput) emailInput.focus();
      return;
    }

    if (!password || password.length < 6) {
      setAuthMessage('Password must be at least 6 characters.');
      if (passwordInput) passwordInput.focus();
      return;
    }

    if (state.authMode === 'signup') {
      if (db) {
        const existing = await db.getUserByEmail(email);
        if (existing) {
          setAuthMessage('An account with this email already exists. Please log in.');
          return;
        }
        const created = await db.createUser({ name, email, password });
        saveSession(created);
        await syncFavoritesFromDB();
        setAuthMessage('Account saved to database! Entering Handiva…', true);
        showToast(`Welcome, ${created.name}`);
        if (passwordInput) passwordInput.value = '';
        setTimeout(() => dismissWelcome('home'), 450);
        return;
      }

      const users = loadUsers();
      if (users.some((u) => u.email === email)) {
        setAuthMessage('An account with this email already exists. Please log in.');
        return;
      }
      const newUser = { name: name || email.split('@')[0], email, password };
      users.push(newUser);
      saveUsers(users);
      saveSession({ name: newUser.name, email: newUser.email });
      setAuthMessage('Account created! Entering Handiva…', true);
      showToast(`Welcome, ${newUser.name}`);
      if (passwordInput) passwordInput.value = '';
      setTimeout(() => dismissWelcome('home'), 450);
      return;
    }

    if (db) {
      const result = await db.verifyUser(email, password);
      if (!result.ok) {
        setAuthMessage(
          result.reason === 'not_found'
            ? 'No account found for this email. Try signing up first.'
            : 'Incorrect password. Please try again.'
        );
        if (result.reason === 'bad_password' && passwordInput) passwordInput.focus();
        return;
      }
      saveSession(result.user);
      await syncFavoritesFromDB();
      setAuthMessage('Login successful! Synced with HandivaDB…', true);
      showToast(`Welcome back, ${result.user.name}`);
      if (passwordInput) passwordInput.value = '';
      setTimeout(() => dismissWelcome('home'), 400);
      return;
    }

    const users = loadUsers();
    const matched = users.find((u) => u.email === email);
    if (!matched) {
      setAuthMessage('No account found for this email. Try signing up first.');
      return;
    }
    if (matched.password !== password) {
      setAuthMessage('Incorrect password. Please try again.');
      if (passwordInput) passwordInput.focus();
      return;
    }

    saveSession({ name: matched.name, email: matched.email });
    setAuthMessage('Login successful! Entering Handiva…', true);
    showToast(`Welcome back, ${matched.name}`);
    if (passwordInput) passwordInput.value = '';
    setTimeout(() => dismissWelcome('home'), 400);
  }

  // ---------- Event Wiring ----------
  function bindEvents() {
    // Get Started button on welcome page
    const getStartedBtn = document.getElementById('getStartedBtn');
    if (getStartedBtn) {
      getStartedBtn.addEventListener('click', () => {
        if (state.user) dismissWelcome('home');
        else showAuth('login');
      });
    }

    // Auth controls
    const authBackBtn = document.getElementById('authBackBtn');
    if (authBackBtn) authBackBtn.addEventListener('click', () => showWelcome());

    const authForm = document.getElementById('authForm');
    if (authForm) authForm.addEventListener('submit', handleAuthSubmit);

    const authSwitchBtn = document.getElementById('authSwitchBtn');
    if (authSwitchBtn) {
      authSwitchBtn.addEventListener('click', () => {
        const nextMode = state.authMode === 'login' ? 'signup' : 'login';
        setAuthMode(nextMode);
      });
    }

    document.querySelectorAll('[data-auth-mode]').forEach((btn) => {
      btn.addEventListener('click', () => setAuthMode(btn.getAttribute('data-auth-mode')));
    });

    const togglePasswordBtn = document.getElementById('togglePasswordBtn');
    const authPasswordInput = document.getElementById('authPassword');
    if (togglePasswordBtn && authPasswordInput) {
      togglePasswordBtn.addEventListener('click', () => {
        const showing = authPasswordInput.type === 'text';
        authPasswordInput.type = showing ? 'password' : 'text';
        togglePasswordBtn.classList.toggle('is-visible', !showing);
        togglePasswordBtn.setAttribute('aria-pressed', String(!showing));
        togglePasswordBtn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
      });
    }

    const authGuestBtn = document.getElementById('authGuestBtn');
    if (authGuestBtn) {
      authGuestBtn.addEventListener('click', () => {
        showToast('Continuing as Guest');
        dismissWelcome('home');
      });
    }

    const accountActionBtn = document.getElementById('accountActionBtn');
    if (accountActionBtn) {
      accountActionBtn.addEventListener('click', async () => {
        if (state.user) {
          saveSession(null);
          await syncFavoritesFromDB();
          showToast('Signed out');
          showAuth('login');
        } else {
          showAuth('login');
        }
      });
    }

    // Export JSON database backup (Prompt 19)
    const exportDbBtn = document.getElementById('exportDbBtn');
    if (exportDbBtn) {
      exportDbBtn.addEventListener('click', async () => {
        if (!db) {
          showToast('Database layer not available');
          return;
        }
        try {
          const snapshot = await db.exportSnapshot();
          const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = 'handiva-database-backup.json';
          document.body.appendChild(link);
          link.click();
          link.remove();
          URL.revokeObjectURL(url);
          showToast('Database backup exported');
        } catch {
          showToast('Could not export backup');
        }
      });
    }

    // Theme toggle buttons
    const themeToggle = document.getElementById('themeToggle');
    const guideThemeBtn = document.getElementById('guideThemeBtn');
    if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
    if (guideThemeBtn) guideThemeBtn.addEventListener('click', toggleTheme);

    // Home brand link (reopens welcome page cleanly)
    const brandHome = document.getElementById('brandHome');
    if (brandHome) {
      brandHome.addEventListener('click', (e) => {
        e.preventDefault();
        showWelcome();
      });
    }

    // Clear all saved favourites (Prompt 14 & 15)
    const clearAllSavedBtn = document.getElementById('clearAllSavedBtn');
    if (clearAllSavedBtn) {
      clearAllSavedBtn.addEventListener('click', () => {
        if (!state.savedIds.size) return;
        state.savedIds.clear();
        if (db) db.clearFavorites(activeDbOwner()).then(refreshDbStatusUI).catch(() => {});
        persistSaved();
        renderExplore();
        renderRegions();
        renderStatesPage();
        renderSaved();
        if (state.openCraftId) renderDetailSheet();
        showToast('Cleared all saved favourites');
      });
    }

    // Saved sort selector (Prompt 15)
    const savedSortSelect = document.getElementById('savedSortSelect');
    if (savedSortSelect) {
      savedSortSelect.addEventListener('change', () => {
        state.savedSort = savedSortSelect.value;
        renderSaved();
      });
    }

    // Explore & Browse by State from empty saved state
    const exploreFromSaved = document.getElementById('exploreFromSavedBtn');
    if (exploreFromSaved) {
      exploreFromSaved.addEventListener('click', () => switchTab('explore'));
    }
    const browseStatesFromSaved = document.getElementById('browseStatesFromSavedBtn');
    if (browseStatesFromSaved) {
      browseStatesFromSaved.addEventListener('click', () => switchTab('states'));
    }

    const profileViewAllSavedBtn = document.getElementById('profileViewAllSavedBtn');
    if (profileViewAllSavedBtn) {
      profileViewAllSavedBtn.addEventListener('click', () => switchTab('saved'));
    }

    // See all popular crafts smooth scroll
    const seeAllPopularBtn = document.getElementById('seeAllPopularBtn');
    if (seeAllPopularBtn) {
      seeAllPopularBtn.addEventListener('click', () => {
        const allHead = document.getElementById('allCraftsHead');
        if (allHead) allHead.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    // Open dedicated State Explorer page (Prompt 11)
    const openStatesFromHomeBtn = document.getElementById('openStatesFromHomeBtn');
    if (openStatesFromHomeBtn) {
      openStatesFromHomeBtn.addEventListener('click', () => switchTab('states'));
    }
    const openStatesPageBtn = document.getElementById('openStatesPageBtn');
    if (openStatesPageBtn) {
      openStatesPageBtn.addEventListener('click', () => switchTab('states'));
    }
    const statesBackBtn = document.getElementById('statesBackBtn');
    if (statesBackBtn) {
      statesBackBtn.addEventListener('click', () => switchTab('explore'));
    }
    const stateDropdown = document.getElementById('stateDropdown');
    if (stateDropdown) {
      stateDropdown.addEventListener('change', () => {
        state.selectedExplorerState = stateDropdown.value;
        renderStatesPage();
        const showcase = document.getElementById('stateShowcase');
        if (showcase) showcase.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    // Search inputs (Home + Explore synced — Prompt 10)
    const searchInput = document.getElementById('searchInput');
    const clearBtn = document.getElementById('clearSearchBtn');
    const exploreSearchInput = document.getElementById('exploreSearchInput');
    const clearExploreBtn = document.getElementById('clearExploreSearchBtn');
    const clearStatusBtn = document.getElementById('clearSearchStatusBtn');

    function handleSearchChange(val) {
      syncSearchInputs(val);
      renderExplore();
      renderRegions();
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => handleSearchChange(searchInput.value));
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        handleSearchChange('');
        if (searchInput) searchInput.focus();
      });
    }
    if (exploreSearchInput) {
      exploreSearchInput.addEventListener('input', () => handleSearchChange(exploreSearchInput.value));
    }
    if (clearExploreBtn) {
      clearExploreBtn.addEventListener('click', () => {
        handleSearchChange('');
        if (exploreSearchInput) exploreSearchInput.focus();
      });
    }
    if (clearStatusBtn) {
      clearStatusBtn.addEventListener('click', () => {
        state.category = 'all';
        state.giOnly = false;
        if (giBtn) {
          giBtn.classList.remove('is-active');
          giBtn.setAttribute('aria-pressed', 'false');
        }
        handleSearchChange('');
      });
    }

    // Quick search chips
    document.addEventListener('click', (e) => {
      if (!(e.target instanceof Element)) return;
      const chip = e.target.closest('[data-quick-search]');
      if (!chip) return;
      handleSearchChange(chip.getAttribute('data-quick-search'));
      const targetEl = document.getElementById('allCraftsHead');
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // GI-only filter
    const giBtn = document.getElementById('giOnlyBtn');
    if (giBtn) {
      giBtn.addEventListener('click', () => {
        state.giOnly = !state.giOnly;
        giBtn.classList.toggle('is-active', state.giOnly);
        giBtn.setAttribute('aria-pressed', String(state.giOnly));
        renderExplore();
      });
    }

    // Reset filters button
    const resetBtn = document.getElementById('resetFiltersBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.category = 'all';
        state.giOnly = false;
        if (giBtn) {
          giBtn.classList.remove('is-active');
          giBtn.setAttribute('aria-pressed', 'false');
        }
        handleSearchChange('');
      });
    }

    // Detail backdrop close
    const backdrop = document.getElementById('detailBackdrop');
    if (backdrop) backdrop.addEventListener('click', closeCraft);

    // Delegated clicks across the app
    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      // Navigation tabs
      const tabBtn = target.closest('[data-tab]');
      if (tabBtn) {
        switchTab(tabBtn.getAttribute('data-tab'));
        return;
      }

      // Close detail button
      if (target.closest('#detailCloseBtn')) {
        closeCraft();
        return;
      }

      // Share button inside detail
      if (target.closest('#detailShareBtn')) {
        const craft = getCraftById(state.openCraftId);
        if (craft) shareCraft(craft);
        return;
      }

      // Toggle save heart
      const saveBtn = target.closest('[data-toggle-save]');
      if (saveBtn) {
        e.stopPropagation();
        toggleSave(saveBtn.getAttribute('data-toggle-save'));
        return;
      }

      // Category pill
      const catBtn = target.closest('[data-category]');
      if (catBtn) {
        state.category = catBtn.getAttribute('data-category');
        renderExplore();
        return;
      }

      // Learning quiz interactions (Prompt 16)
      const quizOptBtn = target.closest('[data-quiz-option]');
      if (quizOptBtn && state.quizSelected === null) {
        const chosen = Number(quizOptBtn.getAttribute('data-quiz-option'));
        const q = (guide.quiz || [])[state.quizIndex];
        state.quizSelected = chosen;
        if (q && chosen === q.answer) state.quizScore += 1;
        renderQuiz();
        return;
      }

      if (target.closest('#quizNextBtn')) {
        const total = (guide.quiz || []).length;
        if (state.quizIndex + 1 >= total) {
          state.quizDone = true;
        } else {
          state.quizIndex += 1;
          state.quizSelected = null;
        }
        renderQuiz();
        return;
      }

      if (target.closest('#quizRestartBtn')) {
        state.quizIndex = 0;
        state.quizScore = 0;
        state.quizSelected = null;
        state.quizDone = false;
        renderQuiz();
        return;
      }

      // Saved page category filter chip (Prompt 15)
      const savedFilterBtn = target.closest('[data-saved-filter]');
      if (savedFilterBtn) {
        state.savedFilter = savedFilterBtn.getAttribute('data-saved-filter');
        renderSaved();
        return;
      }

      // Dedicated State Explorer card (Prompt 11)
      const explorerStateBtn = target.closest('[data-explorer-state]');
      if (explorerStateBtn) {
        state.selectedExplorerState = explorerStateBtn.getAttribute('data-explorer-state');
        renderStatesPage();
        const showcase = document.getElementById('stateShowcase');
        if (showcase) showcase.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      // State filter chip
      const stateEl = target.closest('[data-select-state]');
      if (stateEl) {
        const chosen = stateEl.getAttribute('data-select-state');
        state.activeState = chosen;
        syncSearchInputs('');
        if (chosen !== 'all') {
          const match = crafts.find((c) => c.state === chosen);
          if (match) state.activeRegion = match.region;
        }
        renderExplore();
        renderRegions();
        return;
      }

      // Region selector (chip or SVG map polygon)
      const regionEl = target.closest('[data-select-region], .map-zone[data-region]');
      if (regionEl) {
        state.activeState = 'all';
        syncSearchInputs('');
        state.activeRegion = regionEl.getAttribute('data-select-region') || regionEl.getAttribute('data-region');
        renderExplore();
        renderRegions();
        return;
      }

      // Detail segmented tab
      const detailTabBtn = target.closest('[data-detail-tab]');
      if (detailTabBtn) {
        state.detailTab = detailTabBtn.getAttribute('data-detail-tab');
        renderDetailSheet();
        return;
      }

      // Open craft card / hero / next craft / artisan spotlight
      const openEl = target.closest('[data-open-craft]');
      if (openEl) {
        const preferredTab = openEl.getAttribute('data-open-craft-tab') || 'story';
        openCraft(openEl.getAttribute('data-open-craft'), preferredTab);
      }
    });

    // Keyboard accessibility
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.openCraftId) {
        closeCraft();
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target instanceof Element) {
        const card = e.target.closest('[data-open-craft]');
        if (card && e.target === card) {
          e.preventDefault();
          openCraft(card.getAttribute('data-open-craft'));
        }
      }
    });

    // Sync with browser hash navigation
    window.addEventListener('hashchange', () => {
      const hash = location.hash.replace('#', '');
      if (hash === 'welcome' || !hash) {
        showWelcome(false);
      } else if (hash === 'login' || hash === 'signup') {
        showAuth(hash, false);
      } else {
        dismissWelcome(hash, false);
      }
    });
  }

  // ---------- Init ----------
  function init() {
    applyTheme(state.theme);
    renderExplore();
    renderRegions();
    renderStatesPage();
    renderSaved();
    renderGuide();
    updateAccountUI();
    bindEvents();

    const initialHash = location.hash.replace('#', '');
    if (initialHash === 'login' || initialHash === 'signup') {
      showAuth(initialHash, false);
    } else if (['home', 'explore', 'states', 'regions', 'saved', 'profile', 'guide'].includes(initialHash)) {
      dismissWelcome(initialHash, false);
    } else {
      showWelcome(false);
    }

    // Hydrate from IndexedDB database layer (Prompt 19)
    if (db) {
      db.init(window.HANDIVA_CRAFTS || [])
        .then(async () => {
          const storedCrafts = await db.getAllHandicrafts();
          if (Array.isArray(storedCrafts) && storedCrafts.length) {
            crafts = storedCrafts;
          }
          await syncFavoritesFromDB();
        })
        .catch(() => {
          refreshDbStatusUI();
        });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
