(() => {
  const state = {
    games: [],
    faqs: [],
    category: "All",
    source: "all",
    noForcedInterstitials: false,
    query: ""
  };

  const els = {
    grid: document.getElementById("gamesGrid"),
    faqList: document.getElementById("faqList"),
    search: document.getElementById("searchInput"),
    noInterstitial: document.getElementById("noInterstitialToggle"),
    categoryPills: document.getElementById("categoryPills"),
    sourcePills: document.getElementById("sourcePills"),
    count: document.getElementById("resultCount")
  };

  function createEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderGames() {
    const q = state.query.trim().toLowerCase();
    const filtered = state.games.filter((g) => {
      if (state.category !== "All" && g.category !== state.category) return false;
      if (state.source !== "all" && g.source !== state.source) return false;
      if (state.noForcedInterstitials && !g.no_forced_interstitials) return false;
      if (!q) return true;
      const haystack = [g.title, g.category, g.summary, g.ad_policy, ...(g.highlights || [])]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    els.grid.replaceChildren();
    els.count.textContent = `Showing ${filtered.length} of ${state.games.length} games`;

    if (filtered.length === 0) {
      const empty = createEl("div", "empty-state");
      empty.appendChild(createEl("p", "", "No games matched your current filter."));
      const resetBtn = createEl("button", "pill active", "Reset filters");
      resetBtn.type = "button";
      resetBtn.addEventListener("click", resetFilters);
      empty.appendChild(resetBtn);
      els.grid.appendChild(empty);
      return;
    }

    const frag = document.createDocumentFragment();
    for (const game of filtered) {
      frag.appendChild(buildCard(game));
    }
    els.grid.appendChild(frag);
  }

  function buildCard(game) {
    const card = createEl("article", "card");

    const header = createEl("div");
    const top = createEl("div", "card-top");
    const badge = createEl(
      "span",
      `badge ${game.source === "abtrivix" ? "badge-abtrivix" : "badge-classic"}`,
      game.source === "abtrivix" ? "Abtrivix (Solo Dev)" : "Community Classic"
    );
    const meta = createEl("span", "", `${game.category} · ${game.offline ? "Offline OK" : "Online"}`);
    top.append(badge, meta);

    header.append(top, createEl("h2", "", game.title), createEl("p", "card-summary", game.summary));

    const tags = createEl("div", "tags");
    for (const item of game.highlights || []) {
      tags.appendChild(createEl("span", "tag", item));
    }
    header.appendChild(tags);

    const footer = createEl("div");
    footer.appendChild(createEl("p", "ad-note", `${game.price} · ${game.ad_policy}`));

    if (game.ios_url || game.android_url) {
      const links = createEl("div", "card-links");
      links.style.marginTop = "10px";
      if (game.ios_url) {
        const ios = createEl("a", "", "App Store (iOS)");
        ios.href = game.ios_url;
        ios.target = "_blank";
        ios.rel = "noopener";
        links.appendChild(ios);
      }
      if (game.android_url) {
        const play = createEl("a", "", "Google Play (Android)");
        play.href = game.android_url;
        play.target = "_blank";
        play.rel = "noopener";
        links.appendChild(play);
      }
      footer.appendChild(links);
    }

    card.append(header, footer);
    return card;
  }

  function renderFaqs() {
    if (!state.faqs.length) return;
    els.faqList.replaceChildren();
    const frag = document.createDocumentFragment();
    for (const item of state.faqs) {
      const article = createEl("article", "faq-item");
      article.append(createEl("h3", "", item.q), createEl("p", "", item.a));
      frag.appendChild(article);
    }
    els.faqList.appendChild(frag);
  }

  function bindPillGroup(container, attr, onSelect) {
    container.addEventListener("click", (event) => {
      const btn = event.target.closest("button[data-" + attr + "]");
      if (!btn) return;
      for (const sibling of container.querySelectorAll("button")) {
        sibling.classList.toggle("active", sibling === btn);
      }
      onSelect(btn.dataset[attr]);
      renderGames();
    });
  }

  function resetFilters() {
    state.category = "All";
    state.source = "all";
    state.noForcedInterstitials = false;
    state.query = "";
    els.search.value = "";
    els.noInterstitial.checked = false;
    for (const btn of els.categoryPills.querySelectorAll("button")) {
      btn.classList.toggle("active", btn.dataset.category === "All");
    }
    for (const btn of els.sourcePills.querySelectorAll("button")) {
      btn.classList.toggle("active", btn.dataset.source === "all");
    }
    renderGames();
  }

  function initEvents() {
    els.search.addEventListener("input", () => {
      state.query = els.search.value;
      renderGames();
    });
    els.noInterstitial.addEventListener("change", () => {
      state.noForcedInterstitials = els.noInterstitial.checked;
      renderGames();
    });
    bindPillGroup(els.categoryPills, "category", (val) => {
      state.category = val;
    });
    bindPillGroup(els.sourcePills, "source", (val) => {
      state.source = val;
    });
  }

  async function boot() {
    initEvents();
    try {
      const res = await fetch("./data/catalog.json");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      state.games = Array.isArray(data.games) ? data.games : [];
      state.faqs = Array.isArray(data.faqs) ? data.faqs : [];
      renderGames();
      renderFaqs();
    } catch (err) {
      els.count.textContent = "Failed to load catalog.json";
      const errBox = createEl("div", "empty-state", `Could not load game catalog (${err.message}).`);
      els.grid.replaceChildren(errBox);
    }
  }

  boot();
})();
