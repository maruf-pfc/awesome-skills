(function () {
  "use strict";

  const DATA = window.AWESOME_SKILLS_DATA;
  if (!DATA) {
    document.body.innerHTML = "<p style='padding:24px'>Catalog data failed to load from assets/catalog.js.</p>";
    return;
  }

  const catMap = Object.fromEntries(DATA.categories.map((c) => [c.id, c]));
  const skills = DATA.skills;

  // Lucide-style line icon paths (16px, stroke 1.5, monochrome)
  const ICONS = {
    film: '<rect x="3" y="4" width="18" height="16" rx="2"></rect><path d="M7 4v16M17 4v16M3 10h18M3 14h18"></path>',
    layers: '<polygon points="12 3 3 8 12 13 21 8 12 3"></polygon><polyline points="3 13 12 18 21 13"></polyline>',
    palette: '<rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-4.5-4.5L7 20"></path>',
    pen: '<path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"></path>',
    trending: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline>',
    share: '<circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"></line><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"></line>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>',
    code: '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="8" y1="13" x2="16" y2="13"></line><line x1="8" y1="17" x2="13" y2="17"></line>',
    search: '<circle cx="11" cy="11" r="7"></circle><line x1="20" y1="20" x2="16.2" y2="16.2"></line>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"></rect><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>',
    shield: '<path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z"></path>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"></ellipse><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"></path><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"></path>',
    sun: '<circle cx="12" cy="12" r="4"></circle><line x1="12" y1="2" x2="12" y2="4"></line><line x1="12" y1="20" x2="12" y2="22"></line><line x1="4.9" y1="4.9" x2="6.3" y2="6.3"></line><line x1="17.7" y1="17.7" x2="19.1" y2="19.1"></line><line x1="2" y1="12" x2="4" y2="12"></line><line x1="20" y1="12" x2="22" y2="12"></line><line x1="4.9" y1="19.1" x2="6.3" y2="17.7"></line><line x1="17.7" y1="6.3" x2="19.1" y2="4.9"></line>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"></path>',
  };

  const CAT_ICON = {
    "01-video-editing": "film",
    "02-animation-motion": "layers",
    "03-image-design-ui": "palette",
    "04-writing-copy": "pen",
    "05-marketing-seo": "trending",
    "06-social-media-youtube": "share",
    "07-sales-support-pr": "message",
    "08-coding-engineering": "code",
    "09-documents-data": "file",
    "10-research-learning": "search",
    "11-business-legal-ops": "briefcase",
    "12-meta-security": "shield",
    "13-cloud-database": "database",
  };

  function icon(name) {
    return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.file}</svg>`;
  }

  // Decision picker data
  const WIZARD_GOALS = [
    { id: "video", label: "Edit video", icon: "film", situations: [
      { id: "talking-head", label: "Talking-head take", primary: "ghost-editor", runners: ["contentskills-make-video", "video-editing-skill", "ffmpeg-skill"], note: "Ghost Editor targets Apple-silicon Macs. On Windows, pick ContentSkills, Talking-Head Video Editing Skill, or FFmpeg Skill." },
      { id: "edit-locally-private", label: "Private offline edit", primary: "ffmpeg-skill", runners: ["video-studio-finishing-pro", "video-editing-skill", "podcast-edit"], note: "Zero cloud uploads, no API key required, and checks output dimensions and loudness after export." },
      { id: "edit-interview", label: "Interview or multi-take", primary: "video-use", runners: ["ffmpeg-skill", "ecc-video-editing", "contentskills-edit-first-draft"], note: "Speaker-aware cutting with a plain-English plan for approval before rendering." },
      { id: "edit-screen-recording", label: "Screen recording", primary: "edit-video", runners: ["contentskills-edit-first-draft", "ffmpeg-skill", "video-studio-finishing-pro"], note: "Aligns separate screen and facecam recordings by audio and places the face bubble." },
      { id: "long-to-shorts", label: "Long video to Shorts", primary: "claude-shorts", runners: ["video-studio-clip-miner-pro", "video-clip-pipeline", "contentskills-viral-hooks"], note: "Claude Shorts requires WSL 2 on Windows. Clip Miner Pro and Video Clip Pipeline run natively." },
      { id: "podcast", label: "Clean up a podcast", primary: "podcast-edit", runners: ["claude-shorts", "video-studio-clip-miner-pro", "ffmpeg-skill"], note: "Removes pre/post-show chat, filler words, and dead pauses before leveling speech." },
      { id: "reference-style-clone", label: "Match a reference reel", primary: "open-montage", runners: ["video-analysis", "ghost-editor", "hyperframes"], note: "Note that OpenMontage is AGPL-3.0. Strong for studying pacing, hooks, and shot rhythm." },
      { id: "polish-cut", label: "Graphics, audio and QC", primary: "video-studio-finishing-pro", runners: ["contentskills-apply-graphics", "contentskills-sound-design", "ffmpeg-skill"], note: "Run after the cut is locked so captions, overlays, and loudness stay in sync." },
    ]},
    { id: "animate", label: "Animate or explain", icon: "layers", situations: [
      { id: "explainer-from-idea", label: "Idea to explainer", primary: "hyperframes", runners: ["video-studio-faceless-explainer", "higgsfield-editorial-motion-graphics", "explainer-video"], note: "HyperFrames renders locally with no API fees. Higgsfield runs through its hosted MCP server." },
      { id: "technical-animation", label: "Math or algorithm viz", primary: "manim-video", runners: ["remotion-best-practices", "remotion-to-hyperframes", "diagram-maker"], note: "Programmatic Manim CE scenes for equations, graphs, and step-by-step derivations." },
      { id: "launch-video", label: "Product launch film", primary: "chat-launch-film", runners: ["hyperframes", "remotion-best-practices", "video-use"], note: "Built around animated chat and interface storytelling for software launches." },
      { id: "faceless-video", label: "Faceless or 3D short", primary: "video-studio-faceless-explainer", runners: ["cartoon-3d-short", "anime-series-maker", "higgsfield-editorial-motion-graphics"], note: "Offline TTS narration with paced visuals, or stylized vertical animation." },
      { id: "motion-graphics", label: "Motion graphics", primary: "huashu-motion", runners: ["hyperframes", "remotion-best-practices", "cuboid-carousel"], note: "Iterate on specific animation beats by pointing directly at a frame." },
    ]},
    { id: "design", label: "Design UI / art", icon: "palette", situations: [
      { id: "build-website", label: "Website or app UI", primary: "frontend-design", runners: ["unslop", "impeccable", "hallmark", "unslop-dashboard", "design-taste-frontend", "emil-design-eng"], note: "Combine Frontend Design with Unslop, Impeccable, or Hallmark to eliminate generic AI UI patterns." },
      { id: "design-graphics", label: "Posters, banners, logos", primary: "visual-design", runners: ["banner-design", "taste-brand-mark", "algorithmic-art"], note: "Pair composition discipline with geometric SVG brand marks." },
      { id: "explain-concept", label: "System diagrams", primary: "archify", runners: ["diagram-maker", "graphify", "papermorph", "executive-deck"], note: "Interactive architecture explainers, flowcharts, and queryable codebase graphs." },
      { id: "3d-art", label: "Blender 3D style", primary: "blender-realistic-style", runners: ["blender-horror-style", "cartoon-3d-short"], note: "Guides real-world scale, PBR accuracy, and lighting mood." },
    ]},
    { id: "write", label: "Write and edit", icon: "pen", situations: [
      { id: "polish-writing", label: "De-AI a draft", primary: "humanizer", runners: ["stop-slop", "first-reader", "copywriting", "grilling"], note: "Humanizer and Stop Slop strip repetitive AI phrasing, staged openers, and flat cadence while preserving meaning." },
      { id: "write-copy", label: "Landing page copy", primary: "copywriting", runners: ["contentskills-viral-hooks", "article-writing", "humanizer"], note: "Run Humanizer afterward to tighten voice and remove generic phrasing." },
      { id: "branding", label: "Brand voice", primary: "brand-discovery", runners: ["taste-brand-mark", "copywriting", "marketing-plan"], note: "Defines positioning and messaging pillars before writing campaigns." },
    ]},
    { id: "marketing", label: "SEO and ads", icon: "trending", situations: [
      { id: "seo-growth", label: "Google and AI search", primary: "seo-audit", runners: ["seo-technical", "seo-content", "seo-geo"], note: "Pair Technical SEO with SEO GEO to cover crawling and LLM citations." },
      { id: "launch-product", label: "Launch campaign", primary: "launch", runners: ["marketing-campaign", "marketing-plan", "newsworthiness-check"], note: "Five-stage rollout plan from early beta users to launch day." },
      { id: "run-ads", label: "Paid ad creative", primary: "ad-creative", runners: ["banner-design", "contentskills-viral-hooks", "copywriting"], note: "Generates distinct headline and hook angles for split testing." },
      { id: "grow-business", label: "Email sequences", primary: "emails", runners: ["marketing-plan", "cold-email", "kpi-dashboard"], note: "Covers welcome, onboarding, nurture, and win-back flows." },
    ]},
    { id: "social", label: "Social and YouTube", icon: "share", situations: [
      { id: "social-post", label: "Repurpose content", primary: "contentskills-repurpose", runners: ["linkedin-content", "ig-carousel", "cuboid-carousel"], note: "Turns one transcript or article into LinkedIn posts, threads, and short scripts." },
      { id: "yt-research", label: "YouTube research", primary: "yt-competitive-analysis", runners: ["video-analysis", "contentskills-viral-hooks", "deep-research"], note: "Surfaces outlier videos, hook patterns, and channel content gaps." },
    ]},
    { id: "code", label: "Code and review", icon: "code", situations: [
      { id: "debug-code", label: "Stubborn bug", primary: "systematic-debugging", runners: ["diagnosing-bugs", "ponytail", "karpathy-guidelines", "claude-handoff"], note: "Enforces reproduction and root-cause proof before writing the smallest surgical fix." },
      { id: "polish-code", label: "Minimalism and craft", primary: "ponytail", runners: ["karpathy-guidelines", "emil-design-eng", "accessibility-engineering", "impeccable"], note: "Lazy senior dev mode and Karpathy guidelines prevent over-engineering and unnecessary abstractions." },
      { id: "audit-site", label: "Audit quality", primary: "ponytail-audit", runners: ["accessibility-engineering", "seo-technical", "graphify", "skill-inspector"], note: "Covers bugs, security, load, dead code, WCAG 2.2 AA, technical SEO, and skill safety." },
    ]},
    { id: "docs", label: "Slides and data", icon: "file", situations: [
      { id: "create-docs", label: "PDF, CV or notes", primary: "kami", runners: ["nano-pdf", "obsidian-markdown", "executive-deck"], note: "Typography-first layout for reports, resumes, and one-pagers." },
      { id: "present-work", label: "Executive deck", primary: "executive-deck", runners: ["hyperframes-slideshow", "kpi-dashboard", "diagram-maker"], note: "Action-titled slides where headlines carry the narrative." },
      { id: "analyze-data", label: "Excel or CSV audit", primary: "audit-xls", runners: ["data-cleaning", "kpi-dashboard", "budget-planner"], note: "Finds broken formulas and logs every cleaning step." },
    ]},
    { id: "research", label: "Research and learn", icon: "search", situations: [
      { id: "research-deep", label: "Deep research", primary: "last30days", runners: ["deep-research", "literature-review", "graphify", "yt-competitive-analysis"], note: "Last 30 Days scans Reddit, X, YouTube, TikTok, and web discussions; Deep Research synthesizes broader sources." },
      { id: "learn-topic", label: "Tutor or LLM wiki", primary: "socratic-tutor", runners: ["karpathy-llm-wiki", "literature-review", "diagram-maker"], note: "Learn through questions or maintain a persistent Karpathy-style knowledge wiki." },
    ]},
    { id: "sales", label: "Sales, PR, ops", icon: "briefcase", situations: [
      { id: "sales-outreach", label: "Cold outreach", primary: "cold-email", runners: ["humanizer", "copywriting", "brand-discovery"], note: "Direct outbound messages without template fluff." },
      { id: "customer-support", label: "Tough support reply", primary: "draft-response", runners: ["humanizer", "contract-review"], note: "Balanced, clear responses to escalated customer issues." },
      { id: "business-ops", label: "Legal, SOP, hiring", primary: "contract-review", runners: ["sop-writer", "meeting-minutes", "hiring-scorecard", "budget-planner"], note: "Plain-English contract risks, repeatable SOPs, and interview scorecards." },
    ]},
    { id: "meta", label: "Build or audit skills", icon: "shield", situations: [
      { id: "build-skill", label: "Inspect or author", primary: "skill-inspector", runners: ["skill-creator", "ponytail-audit", "claude-handoff"], note: "Run NVIDIA Skill Inspector before installing unfamiliar third-party skills." },
      { id: "plan-project", label: "Stress-test a plan", primary: "grilling", runners: ["brainstorming", "design-critique", "ponytail"], note: "Sharp questioning exposes missing constraints before implementation." },
      { id: "agent-workflow", label: "Save tokens and loop", primary: "caveman", runners: ["ponytail", "autoresearch", "claude-handoff", "ponytail-audit"], note: "Caveman cuts output fluff, Ponytail keeps diffs minimal, and Autoresearch runs measurable iteration loops." },
    ]},
    { id: "cloud", label: "Cloud and Postgres", icon: "database", situations: [
      { id: "build-backend", label: "Neon backend", primary: "neon", runners: ["neon-postgres", "neon-auth", "neon-functions", "neon-realtime", "neon-object-storage", "neon-ai-gateway"], note: "Entry router across your pre-installed Neon Lakebase skills." },
    ]},
  ];

  const INSTALL_TABS = {
    antigravity: {
      title: "Antigravity (global install)",
      desc: "Store skills in ~/.agents/skills/ and link them into ~/.gemini/config/skills/ so every workspace discovers them.",
      cmd: ".\\scripts\\install.ps1 -Category 01-video-editing -Target all",
      note: "Replace -Category with -Skill ffmpeg-skill to install a single package.",
    },
    claude: {
      title: "Claude Code",
      desc: "Global skills load from ~/.claude/skills/<name>/SKILL.md. Project-specific skills live in .claude/skills/.",
      cmd: "cp -r categories/01-video-editing/ffmpeg-skill ~/.claude/skills/",
      note: "Start a new session and type / to confirm the skill appears.",
    },
    codex: {
      title: "Codex CLI",
      desc: "Codex reads the same SKILL.md format from ~/.codex/skills/.",
      cmd: "cp -r categories/04-writing-copy/humanizer ~/.codex/skills/",
      note: "Or run ./scripts/install.sh --category 04-writing-copy on macOS and Linux.",
    },
    windows: {
      title: "Windows local video prerequisites",
      desc: "Local video editing skills require FFmpeg, Python, and optionally uv or Node.js.",
      cmd: "winget install Gyan.FFmpeg astral-sh.uv",
      note: "Run video edits on a copy of a short clip first and verify the output before deleting originals.",
    },
  };

  let state = {
    goalId: "video",
    sitId: "talking-head",
    prefs: { freeOnly: false, offlineOnly: false, windowsOnly: false, permissiveOnly: false },
    viewMode: "cards",
    installTab: "antigravity",
  };
  let lastFocusedEl = null;

  const esc = (s) => String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const skillBySlug = (slug) => skills.find((x) => x.slug === slug);

  const isFreeNoKey = (s) => /^no$/i.test(s.api_key) || /optional/i.test(s.api_key);
  const isOffline = (s) => !/hosted|cloud|neon cli/i.test(s.runtime) && !/^yes/i.test(s.api_key);
  const isWindowsOk = (s) => /windows/i.test(s.os_support);
  const isPermissive = (s) => /mit|apache/i.test(s.license);

  function matchesPrefs(s) {
    const p = state.prefs;
    if (p.freeOnly && !isFreeNoKey(s)) return false;
    if (p.offlineOnly && !isOffline(s)) return false;
    if (p.windowsOnly && !isWindowsOk(s)) return false;
    if (p.permissiveOnly && !isPermissive(s)) return false;
    return true;
  }

  function licenseTagClass(lic) {
    if (/agpl/i.test(lic)) return "tag-danger";
    if (/proprietary|hosted/i.test(lic)) return "tag-warn";
    return "";
  }

  function keyTagClass(k) {
    if (/^no$/i.test(k)) return "tag-ok";
    if (/^yes/i.test(k)) return "tag-warn";
    return "";
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 1800);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(`Copied ${label}`);
  }

  // Summary figures
  document.getElementById("stat-total").textContent = DATA.total_skills;
  document.getElementById("stat-cats").textContent = DATA.categories.length;
  document.getElementById("stat-free").textContent = skills.filter(isFreeNoKey).length;
  document.getElementById("stat-local").textContent = skills.filter((s) => s.installed_locally).length;

  // Populate category filter + compact ledger grid
  const catSelect = document.getElementById("filter-category");
  const catGrid = document.getElementById("categories-grid");
  DATA.categories.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c.id;
    opt.textContent = `${c.name} (${c.count})`;
    catSelect.appendChild(opt);

    const btn = document.createElement("button");
    btn.className = "cat-row";
    btn.type = "button";
    btn.innerHTML = `
      <div class="cat-row-top">
        <span class="cat-name">${icon(CAT_ICON[c.id])}${esc(c.name)}</span>
        <span class="cat-count">${c.count}</span>
      </div>
      <span class="cat-desc">${esc(c.description)}</span>
    `;
    btn.onclick = () => {
      catSelect.value = c.id;
      renderCatalog();
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    };
    catGrid.appendChild(btn);
  });

  // Render decision picker workbench & live recommendation
  function renderWizard() {
    const goalsEl = document.getElementById("wizard-goals");
    goalsEl.innerHTML = WIZARD_GOALS.map((g) => `
      <button class="goal-btn ${g.id === state.goalId ? "active" : ""}" type="button" data-goal="${g.id}" aria-pressed="${g.id === state.goalId}">
        ${icon(g.icon)}
        <span>${esc(g.label)}</span>
      </button>
    `).join("");
    goalsEl.querySelectorAll(".goal-btn").forEach((b) => {
      b.onclick = () => {
        state.goalId = b.dataset.goal;
        const nextGoal = WIZARD_GOALS.find((x) => x.id === state.goalId);
        state.sitId = nextGoal.situations[0].id;
        renderWizard();
      };
    });

    const goal = WIZARD_GOALS.find((x) => x.id === state.goalId);
    const sitsEl = document.getElementById("wizard-situations");
    sitsEl.innerHTML = goal.situations.map((s) => `
      <button class="choice-pill ${s.id === state.sitId ? "active" : ""}" type="button" data-sit="${s.id}" aria-pressed="${s.id === state.sitId}">${esc(s.label)}</button>
    `).join("");
    sitsEl.querySelectorAll(".choice-pill").forEach((b) => {
      b.onclick = () => {
        state.sitId = b.dataset.sit;
        renderWizard();
      };
    });

    document.querySelectorAll("[data-pref]").forEach((b) => {
      const on = state.prefs[b.dataset.pref];
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });

    const sit = goal.situations.find((x) => x.id === state.sitId) || goal.situations[0];
    const pool = [sit.primary, ...sit.runners].map(skillBySlug).filter(Boolean);
    const matched = pool.filter(matchesPrefs);
    const resEl = document.getElementById("wizard-result");

    if (!matched.length) {
      resEl.innerHTML = `
        <div class="empty-state">
          <h3>No skill matches all selected constraints</h3>
          <p>Clear one constraint such as Windows or Offline local to view recommended options for ${esc(sit.label.toLowerCase())}.</p>
          <button class="btn btn-sm" id="wiz-clear-prefs" type="button">Clear constraints</button>
        </div>
      `;
      document.getElementById("wiz-clear-prefs").onclick = () => {
        state.prefs = { freeOnly: false, offlineOnly: false, windowsOnly: false, permissiveOnly: false };
        renderWizard();
      };
      return;
    }

    const best = matched[0];
    const runners = matched.slice(1, 4);
    const adjustedNote = best.slug !== sit.primary
      ? `Adjusted for your active constraints (default was ${sit.primary}). `
      : "";

    resEl.innerHTML = `
      <div class="rec-primary">
        <div>
          <div class="rec-meta-line">
            <span class="rec-flag">Recommended match</span>
            <span class="mono">${esc(best.slug)}</span>
            <span>${esc(best.license)}</span>
            <span>Key: ${esc(best.api_key)}</span>
            ${best.installed_locally ? `<span class="tag tag-ok">Local</span>` : ""}
          </div>
          <h2>${esc(best.title)}</h2>
          <p class="rec-desc">${esc(best.best_for)}</p>
          <p class="rec-note">${esc(adjustedNote + sit.note)}</p>
          <div class="rec-actions">
            <button class="btn btn-primary btn-sm" id="wiz-inspect" type="button">Inspect SKILL.md</button>
            <button class="btn btn-sm" id="wiz-copy-prompt" type="button">Copy prompt</button>
            <a class="btn btn-sm" href="${esc(best.upstream_url)}" target="_blank" rel="noopener">View source</a>
          </div>
        </div>
        <div>
          <div class="field-label">Install command</div>
          <div class="code-bar">
            <code>${esc(best.install_cmd)}</code>
            <button class="code-copy-btn" id="wiz-copy-cmd" type="button">Copy</button>
          </div>
          <div class="field-label">Starter prompt</div>
          <div class="prompt-well">${esc(best.starter_prompt)}</div>
        </div>
      </div>

      ${runners.length ? `
        <div class="field-label" style="margin-bottom:8px">Alternatives and pairings</div>
        <div class="runners-strip">
          ${runners.map((r) => `
            <article class="runner-item">
              <div class="runner-top">
                <h3>${esc(r.title)}</h3>
                <span class="mono" style="font-size:11.5px;color:var(--text-muted)">${esc(r.license)}</span>
              </div>
              <p>${esc(r.best_for)}</p>
              <div class="runner-actions">
                <button class="btn btn-sm" type="button" data-inspect="${esc(r.slug)}">Inspect</button>
                <button class="btn btn-quiet btn-sm" type="button" data-copy-cmd="${esc(r.slug)}">Copy install</button>
              </div>
            </article>
          `).join("")}
        </div>
      ` : ""}
    `;

    document.getElementById("wiz-inspect").onclick = (e) => openModal(best.slug, e.currentTarget);
    document.getElementById("wiz-copy-cmd").onclick = () => copyText(best.install_cmd, "install command");
    document.getElementById("wiz-copy-prompt").onclick = () => copyText(best.starter_prompt, "starter prompt");
    resEl.querySelectorAll("[data-inspect]").forEach((b) => {
      b.onclick = (e) => openModal(b.dataset.inspect, e.currentTarget);
    });
    resEl.querySelectorAll("[data-copy-cmd]").forEach((b) => {
      b.onclick = () => copyText(skillBySlug(b.dataset.copyCmd).install_cmd, "install command");
    });
  }

  document.querySelectorAll("[data-pref]").forEach((b) => {
    b.onclick = () => {
      state.prefs[b.dataset.pref] = !state.prefs[b.dataset.pref];
      renderWizard();
    };
  });

  // Catalog filtering
  const searchEl = document.getElementById("filter-search");
  const srcEl = document.getElementById("filter-source");
  const apiEl = document.getElementById("filter-api");
  const licEl = document.getElementById("filter-license");
  const localEl = document.getElementById("filter-local");

  function getFiltered() {
    const q = searchEl.value.trim().toLowerCase();
    const cat = catSelect.value;
    const src = srcEl.value;
    const api = apiEl.value;
    const lic = licEl.value;
    const onlyLocal = localEl.checked;
    return skills.filter((s) => {
      if (cat && s.category !== cat) return false;
      if (src && !s.discovered_via.includes(src)) return false;
      if (api === "no" && !/^no$/i.test(s.api_key)) return false;
      if (api === "optional" && !/optional/i.test(s.api_key)) return false;
      if (api === "yes" && !/^yes/i.test(s.api_key)) return false;
      if (lic === "permissive" && !isPermissive(s)) return false;
      if (lic === "agpl" && !/agpl/i.test(s.license)) return false;
      if (lic === "prop" && !/proprietary|hosted/i.test(s.license)) return false;
      if (onlyLocal && !s.installed_locally) return false;
      if (q) {
        const hay = [
          s.slug, s.title, s.author, s.best_for, s.description,
          s.category, (s.tags || []).join(" "), s.discovered_via.join(" "),
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderCatalog() {
    const list = getFiltered();
    document.getElementById("result-count").textContent = `${list.length} of ${skills.length} skills`;
    const container = document.getElementById("catalog-container");

    if (!list.length) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>No skills match these filters</h3>
          <p>Remove a filter or broaden your search query.</p>
          <button class="btn btn-sm" id="empty-reset" type="button">Reset filters</button>
        </div>
      `;
      document.getElementById("empty-reset").onclick = resetFilters;
      return;
    }

    if (state.viewMode === "table") {
      container.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Skill</th>
                <th>Category</th>
                <th>Purpose</th>
                <th>API key</th>
                <th>License</th>
                <th>Preview</th>
              </tr>
            </thead>
            <tbody>
              ${list.map((s) => `
                <tr>
                  <td>
                    <div style="font-weight:500">${esc(s.title)}</div>
                    <div class="mono" style="font-size:12px;color:var(--text-muted)">${esc(s.slug)}</div>
                  </td>
                  <td style="white-space:nowrap;color:var(--text-secondary)">${esc(catMap[s.category]?.name || s.category)}</td>
                  <td style="max-width:340px;color:var(--text-secondary)">${esc(s.best_for)}</td>
                  <td style="white-space:nowrap"><span class="tag ${keyTagClass(s.api_key)}">${esc(s.api_key)}</span></td>
                  <td style="white-space:nowrap"><span class="tag ${licenseTagClass(s.license)}">${esc(s.license)}</span></td>
                  <td><button class="btn btn-sm" type="button" data-inspect="${esc(s.slug)}">Inspect</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="skills-grid">
          ${list.map((s) => `
            <article class="skill-card">
              <div class="card-top">
                <div>
                  <h3 class="card-title">${esc(s.title)}</h3>
                  <div class="card-slug">${esc(s.author)} / ${esc(s.slug)}</div>
                </div>
                ${s.installed_locally ? `<span class="tag tag-ok">Local</span>` : ""}
              </div>
              <p class="card-desc">${esc(s.best_for)}</p>
              <div class="meta-line">
                <span>${esc(catMap[s.category]?.name || s.category)}</span>
                <span class="tag ${keyTagClass(s.api_key)}">Key: ${esc(s.api_key)}</span>
                <span class="tag ${licenseTagClass(s.license)}">${esc(s.license)}</span>
              </div>
              <div class="card-footer">
                <button class="btn btn-primary btn-sm" type="button" data-inspect="${esc(s.slug)}">Inspect</button>
                <button class="btn btn-sm" type="button" data-copy-cmd="${esc(s.slug)}">Install cmd</button>
                <button class="btn btn-quiet btn-sm" type="button" data-copy-prompt="${esc(s.slug)}">Prompt</button>
              </div>
            </article>
          `).join("")}
        </div>
      `;
    }

    container.querySelectorAll("[data-inspect]").forEach((b) => {
      b.onclick = (e) => openModal(b.dataset.inspect, e.currentTarget);
    });
    container.querySelectorAll("[data-copy-cmd]").forEach((b) => {
      b.onclick = () => copyText(skillBySlug(b.dataset.copyCmd).install_cmd, "install command");
    });
    container.querySelectorAll("[data-copy-prompt]").forEach((b) => {
      b.onclick = () => copyText(skillBySlug(b.dataset.copyPrompt).starter_prompt, "starter prompt");
    });
  }

  function resetFilters() {
    searchEl.value = "";
    catSelect.value = "";
    srcEl.value = "";
    apiEl.value = "";
    licEl.value = "";
    localEl.checked = false;
    renderCatalog();
  }

  [searchEl, catSelect, srcEl, apiEl, licEl, localEl].forEach((el) => {
    el.addEventListener("input", renderCatalog);
    el.addEventListener("change", renderCatalog);
  });
  document.getElementById("btn-reset").onclick = resetFilters;

  const cardsBtn = document.getElementById("view-cards");
  const tableBtn = document.getElementById("view-table");
  cardsBtn.onclick = () => {
    state.viewMode = "cards";
    cardsBtn.classList.add("active");
    cardsBtn.setAttribute("aria-pressed", "true");
    tableBtn.classList.remove("active");
    tableBtn.setAttribute("aria-pressed", "false");
    renderCatalog();
  };
  tableBtn.onclick = () => {
    state.viewMode = "table";
    tableBtn.classList.add("active");
    tableBtn.setAttribute("aria-pressed", "true");
    cardsBtn.classList.remove("active");
    cardsBtn.setAttribute("aria-pressed", "false");
    renderCatalog();
  };

  // Install tabs
  function renderInstallTab() {
    const t = INSTALL_TABS[state.installTab];
    const body = document.getElementById("install-body");
    body.innerHTML = `
      <h3>${esc(t.title)}</h3>
      <p>${esc(t.desc)}</p>
      <div class="code-bar">
        <code>${esc(t.cmd)}</code>
        <button class="code-copy-btn" id="install-copy-btn" type="button">Copy</button>
      </div>
      <p style="font-size:13px;color:var(--text-muted);margin-bottom:0">${esc(t.note)}</p>
    `;
    document.getElementById("install-copy-btn").onclick = () => copyText(t.cmd, "command");
  }

  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.onclick = () => {
      state.installTab = btn.dataset.tab;
      document.querySelectorAll("[data-tab]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderInstallTab();
    };
  });

  // Modal with focus management & Escape handling
  const backdrop = document.getElementById("modal-backdrop");
  const modalBox = backdrop.querySelector(".modal");

  function openModal(slug, triggerEl) {
    const s = skillBySlug(slug);
    if (!s) return;
    lastFocusedEl = triggerEl || document.activeElement;

    document.getElementById("modal-title").textContent = s.title;
    document.getElementById("modal-sub").textContent = `${s.author} / ${s.repo_path}`;
    document.getElementById("modal-badges").innerHTML = `
      <span class="tag">${esc(catMap[s.category]?.name || s.category)}</span>
      <span class="tag ${licenseTagClass(s.license)}">${esc(s.license)}</span>
      ${s.discovered_via.map((v) => `<span class="tag">${esc(v)}</span>`).join("")}
      ${s.installed_locally ? `<span class="tag tag-ok">Installed locally</span>` : ""}
    `;
    document.getElementById("modal-bestfor").textContent = s.best_for;
    document.getElementById("modal-meta").innerHTML = `
      <div class="fact-box"><div class="fact-label">Runtime</div><div class="fact-value">${esc(s.runtime)}</div></div>
      <div class="fact-box"><div class="fact-label">API key</div><div class="fact-value">${esc(s.api_key)}</div></div>
      <div class="fact-box"><div class="fact-label">OS support</div><div class="fact-value">${esc(s.os_support)}</div></div>
      <div class="fact-box"><div class="fact-label">SKILL.md size</div><div class="fact-value mono">${(s.skill_md_bytes / 1024).toFixed(1)} KB</div></div>
    `;
    document.getElementById("modal-install-code").textContent = s.install_cmd;
    document.getElementById("modal-prompt").textContent = s.starter_prompt;
    document.getElementById("modal-preview").textContent = s.excerpt || "(No preview available)";
    document.getElementById("modal-upstream").href = s.upstream_url;
    document.getElementById("modal-repo-link").href = `${DATA.repo_url}/tree/main/${s.repo_path}`;
    document.getElementById("modal-copy-cmd").onclick = () => copyText(s.install_cmd, "install command");
    document.getElementById("modal-copy-prompt").onclick = () => copyText(s.starter_prompt, "starter prompt");
    document.getElementById("modal-copy-local").onclick = () => copyText(`cp -r "${s.repo_path}" ~/.claude/skills/${s.slug}`, "folder command");

    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.getElementById("modal-close").focus();
  }

  function closeModal() {
    if (!backdrop.classList.contains("open")) return;
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  document.getElementById("modal-close").onclick = closeModal;
  backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeModal(); });

  // Focus trap inside modal + global / and Esc shortcuts (instant, no animation)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      return;
    }
    if (e.key === "/" && !backdrop.classList.contains("open")) {
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        e.preventDefault();
        searchEl.focus();
        searchEl.select();
      }
      return;
    }
    if (e.key === "Tab" && backdrop.classList.contains("open")) {
      const focusables = [...modalBox.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')]
        .filter((el) => !el.disabled && el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Mobile nav toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  menuBtn.onclick = () => {
    const open = mobileNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  };
  mobileNav.querySelectorAll("a").forEach((a) => {
    a.onclick = () => {
      mobileNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    };
  });

  // Theme toggle (light default warm paper; dark warm ink)
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const saved = localStorage.getItem("as-theme");
  if (saved === "dark") document.documentElement.setAttribute("data-theme", "dark");

  function syncTheme() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    themeIcon.innerHTML = icon(dark ? "sun" : "moon");
    themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }
  syncTheme();
  themeBtn.onclick = () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    if (dark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("as-theme", "light");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("as-theme", "dark");
    }
    syncTheme();
  };

  // Init
  renderWizard();
  renderCatalog();
  renderInstallTab();
})();
