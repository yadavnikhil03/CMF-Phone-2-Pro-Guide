const guideMeta = {
  landing: { titleEn: "What Do You Need?", titleHi: "Kya Help Chahiye?", file: "wiki/landing.md" },
  troubleshoot: { titleEn: "Troubleshooting", titleHi: "Problem Solve Karo", file: "wiki/troubleshooting.md" },
  dialer: { titleEn: "Test Your Hardware", titleHi: "Hardware Test Karo", file: "wiki/dialer-codes.md" },
  support: { titleEn: "Support and Repair", titleHi: "Support aur Repair", file: "wiki/support-and-repair.md" },
  ota: { titleEn: "Update Your Phone", titleHi: "Phone Update Karo", file: "wiki/ota-sideload.md" },
  updates: { titleEn: "Updates and Fixes", titleHi: "Updates aur Fixes", file: "wiki/updates.md" },
  button: { titleEn: "Essential Key", titleHi: "Essential Key", file: "wiki/essential-button-remap.md" },
  camera: { titleEn: "Google Camera", titleHi: "Google Camera", file: "wiki/camera.md" },
  privateSpace: { titleEn: "Private Space Password", titleHi: "Private Space Password", file: "wiki/private-space-reset.md" },
  dexopt: { titleEn: "Slow Apps", titleHi: "Slow Apps", file: "wiki/dexopt.md" },
  resources: { titleEn: "Apps and Wallpapers", titleHi: "Apps aur Wallpapers", file: "wiki/resource-index.md" },
  faq: { titleEn: "Questions and Answers", titleHi: "Sawaal Jawaab", file: "wiki/faq.md" },
  tools: { titleEn: "Set Up Your Computer", titleHi: "Computer Setup", file: "wiki/tools.md" },
  backup: { titleEn: "Back Up and Restore", titleHi: "Backup aur Restore", file: "wiki/backup-restore.md" },
  unlock: { titleEn: "Unlock or Relock Bootloader", titleHi: "Bootloader Unlock ya Relock", file: "wiki/unlock.md" },
  firmware: { titleEn: "Download and Extract Firmware", titleHi: "Firmware Download aur Extract", file: "wiki/firmware-download.md" },
  stock: { titleEn: "Flash Stock Firmware", titleHi: "Stock Firmware Flash", file: "wiki/stock-rom.md" },
  recovery: { titleEn: "Recovery and Unbricking", titleHi: "Recovery aur Unbrick", file: "wiki/recovery.md" },
  rooting: { titleEn: "Root the Phone", titleHi: "Phone Root Karo", file: "wiki/rooting.md" },
  rootMagisk: { titleEn: "Magisk Short Version", titleHi: "Magisk Short Version", file: "wiki/root-magisk.md" },
  customRom: { titleEn: "Install a Custom ROM", titleHi: "Custom ROM Install", file: "wiki/custom-rom.md" }
};

const routes = {
  starter: ["landing", "troubleshoot", "dialer", "ota", "support", "faq"],
  ota: ["ota", "updates", "troubleshoot"],
  features: ["button", "camera", "privateSpace", "dexopt", "resources"],
  repair: ["recovery", "firmware", "stock", "support"],
  stock: ["tools", "backup", "unlock", "firmware", "stock"],
  root: ["tools", "backup", "unlock", "firmware", "rooting", "rootMagisk", "customRom"]
};

const repoBase = "https://github.com/yadavnikhil03/CMF-Phone-2-Pro-Guide/blob/main/";

const labels = {
  en: {
    eyebrow: "YOUR CMF PHONE 2 PRO HELPER",
    heroTitle: "What do you need?<br>We'll do it step by step.",
    heroSub: "Pick what fits and follow the steps. Most problems need no computer and no root.",
    reset: "Reset Progress",
    pathHeading: "Recommended Path",
    quickHeading: "Quick Access",
    previewHeading: "Guide Preview",
    openFull: "Open full page",
    previewPrompt: "Select a step and click Preview to load guide content here.",
    loading: "Loading guide...",
    loadFailed: "Could not load this guide page in preview. Use Open full page instead.",
    preview: "Preview",
    open: "Open",
    done: "Done",
    undo: "Undo",
    progress: "complete",
    showDoneOnly: "Show done only",
    on: "On",
    off: "Off",
    filterPlaceholder: "Search steps or file names",
    totalGuidesLabel: "Total Guides",
    globalProgressLabel: "Overall Progress",
    activePathLabel: "Active Path",
    goals: {
      starter: "I have a problem",
      ota: "Update my phone",
      features: "Everyday features",
      repair: "Phone won't start",
      stock: "Reinstall or downgrade",
      root: "Root or custom ROM"
    },
    decisionTitle: "Smart Start",
    decisionPill: "Answer quick questions",
    yes: "Yes",
    no: "No",
    usePath: "Use this path",
    decisionPrefix: "Recommended by smart start:",
    decisionQuestions: {
      q1: "Is your phone stuck restarting, or not starting at all?",
      q2: "Do you want to install an update?",
      q3: "Do you want root or a custom ROM?",
      q4: "Do you want an older version, or a full reinstall from a computer?"
    }
  },
  hi: {
    eyebrow: "AAPKA CMF PHONE 2 PRO HELPER",
    heroTitle: "Kya help chahiye?<br>Step by step karte hain.",
    heroSub: "Jo aap par fit ho woh chuno aur steps follow karo. Zyada tar problems me computer ya root nahi chahiye.",
    reset: "Progress Reset",
    pathHeading: "Recommended Path",
    quickHeading: "Quick Access",
    previewHeading: "Guide Preview",
    openFull: "Full page kholo",
    previewPrompt: "Koi step select karke Preview dabao, content yahin load hoga.",
    loading: "Guide load ho raha hai...",
    loadFailed: "Preview load nahi hua. Open full page use karo.",
    preview: "Preview",
    open: "Open",
    done: "Done",
    undo: "Undo",
    progress: "complete",
    showDoneOnly: "Sirf done",
    on: "On",
    off: "Off",
    filterPlaceholder: "Step ya file name search karo",
    totalGuidesLabel: "Total Guides",
    globalProgressLabel: "Overall Progress",
    activePathLabel: "Active Path",
    goals: {
      starter: "Phone me problem hai",
      ota: "Phone update karna hai",
      features: "Roz ke features",
      repair: "Phone start nahi hota",
      stock: "Reinstall ya downgrade",
      root: "Root ya custom ROM"
    },
    decisionTitle: "Smart Start",
    decisionPill: "Quick questions ka answer do",
    yes: "Haan",
    no: "Nahi",
    usePath: "Ye path use karo",
    decisionPrefix: "Smart start recommendation:",
    decisionQuestions: {
      q1: "Kya phone baar baar restart ho raha hai, ya start hi nahi ho raha?",
      q2: "Kya aapko update install karna hai?",
      q3: "Kya aapko root ya custom ROM chahiye?",
      q4: "Kya aapko purana version ya computer se full reinstall chahiye?"
    }
  }
};

const decisionFlow = {
  q1: { yes: "repair", no: "q2" },
  q2: { yes: "ota", no: "q3" },
  q3: { yes: "root", no: "q4" },
  q4: { yes: "stock", no: "starter" }
};

const stepList = document.getElementById("stepList");
const quickLinks = document.getElementById("quickLinks");
const progressStat = document.getElementById("progressStat");
const markdownView = document.getElementById("markdownView");
const openRaw = document.getElementById("openRaw");
const resetAll = document.getElementById("resetAll");
const stepFilter = document.getElementById("stepFilter");
const toggleDoneOnly = document.getElementById("toggleDoneOnly");
const totalGuidesLabel = document.getElementById("totalGuidesLabel");
const globalProgressLabel = document.getElementById("globalProgressLabel");
const activePathLabel = document.getElementById("activePathLabel");
const totalGuidesStat = document.getElementById("totalGuidesStat");
const globalProgressStat = document.getElementById("globalProgressStat");
const activePathStat = document.getElementById("activePathStat");
const goalButtons = [...document.querySelectorAll(".goal[data-goal]")];
const langButtons = [...document.querySelectorAll(".lang[data-lang]")];
const pathHeading = document.getElementById("pathHeading");
const quickHeading = document.getElementById("quickHeading");
const previewHeading = document.getElementById("previewHeading");
const eyebrowText = document.getElementById("eyebrowText");
const heroTitle = document.getElementById("heroTitle");
const heroSub = document.getElementById("heroSub");
const decisionTitle = document.getElementById("decisionTitle");
const decisionPill = document.getElementById("decisionPill");
const decisionQuestion = document.getElementById("decisionQuestion");
const decisionResult = document.getElementById("decisionResult");
const decisionYes = document.getElementById("decisionYes");
const decisionNo = document.getElementById("decisionNo");
const applyDecision = document.getElementById("applyDecision");

let activeGoal = "starter";
let activeLang = localStorage.getItem("cmf-lang") || "en";
let decisionNode = "q1";
let decisionGoal = "";
let doneOnly = false;
let filterQuery = "";
let focusedStepIndex = 0;

function txt(path) {
  const parts = path.split(".");
  let out = labels[activeLang] || labels.en;
  for (const part of parts) {
    out = out?.[part];
  }
  return out ?? "";
}

function titleFor(item) {
  return activeLang === "hi" ? item.titleHi : item.titleEn;
}

function routeLabel(goal) {
  return txt(`goals.${goal}`) || goal;
}

function keyFor(goal) {
  return `cmf-progress-${goal}`;
}

function readProgress(goal) {
  const raw = localStorage.getItem(keyFor(goal));
  return raw ? JSON.parse(raw) : {};
}

function writeProgress(goal, data) {
  localStorage.setItem(keyFor(goal), JSON.stringify(data));
}

function setGoal(goal) {
  activeGoal = goal;
  goalButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.goal === goal));
  renderRoute();
}

function renderStaticText() {
  document.documentElement.lang = activeLang;
  eyebrowText.textContent = txt("eyebrow");
  heroTitle.innerHTML = txt("heroTitle");
  heroSub.textContent = txt("heroSub");
  resetAll.textContent = txt("reset");
  pathHeading.textContent = txt("pathHeading");
  quickHeading.textContent = txt("quickHeading");
  previewHeading.textContent = txt("previewHeading");
  openRaw.textContent = txt("openFull");
  decisionTitle.textContent = txt("decisionTitle");
  decisionPill.textContent = txt("decisionPill");
  decisionYes.textContent = txt("yes");
  decisionNo.textContent = txt("no");
  applyDecision.textContent = txt("usePath");
  stepFilter.placeholder = txt("filterPlaceholder");
  toggleDoneOnly.textContent = `${txt("showDoneOnly")}: ${doneOnly ? txt("on") : txt("off")}`;
  totalGuidesLabel.textContent = txt("totalGuidesLabel");
  globalProgressLabel.textContent = txt("globalProgressLabel");
  activePathLabel.textContent = txt("activePathLabel");
  goalButtons.forEach((btn) => {
    const key = btn.dataset.goal;
    btn.textContent = txt(`goals.${key}`);
  });
  if (!markdownView.dataset.loaded) {
    markdownView.textContent = txt("previewPrompt");
  }
  langButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.lang === activeLang));
  activePathStat.textContent = routeLabel(activeGoal);
}

function shouldRenderStep(item, id, progress) {
  const doneMatch = !doneOnly || !!progress[id];
  const q = filterQuery.trim().toLowerCase();
  const title = titleFor(item).toLowerCase();
  const file = item.file.toLowerCase();
  const queryMatch = !q || title.includes(q) || file.includes(q);
  return doneMatch && queryMatch;
}

function renderRoute() {
  const sequence = routes[activeGoal] || [];
  const progress = readProgress(activeGoal);
  stepList.innerHTML = "";

  sequence.forEach((id, index) => {
    const item = guideMeta[id];
    if (!item || !shouldRenderStep(item, id, progress)) {
      return;
    }

    const row = document.createElement("div");
    row.className = `step ${progress[id] ? "done" : ""}`;
    row.style.setProperty("--d", `${index * 45}ms`);

    const doneLabel = progress[id] ? txt("undo") : txt("done");

    row.innerHTML = `
      <div class="step-index">${index + 1}</div>
      <div class="step-meta">
        <div class="step-title">${titleFor(item)}</div>
        <div class="step-file">${item.file}</div>
      </div>
      <div class="step-actions">
        <button class="btn primary" data-preview="${item.file}">${txt("preview")}</button>
        <a class="btn linkish" href="${repoBase}${item.file}" target="_blank" rel="noopener">${txt("open")}</a>
        <button class="btn success" data-done="${id}">${doneLabel}</button>
      </div>
    `;

    stepList.appendChild(row);
  });

  bindStepActions();
  applyKeyboardFocus();
  renderQuickLinks();
  updateProgressStat();
  updateGlobalStats();
}

function renderQuickLinks() {
  const keys = ["troubleshoot", "ota", "updates", "dialer", "firmware", "recovery", "support", "faq"];
  quickLinks.innerHTML = keys
    .map((k) => guideMeta[k])
    .filter(Boolean)
    .map((item) => `<a class="quick-link" href="${repoBase}${item.file}" data-guide="${item.file}">${titleFor(item)}</a>`)
    .join("");
}

function updateProgressStat() {
  const sequence = routes[activeGoal] || [];
  const progress = readProgress(activeGoal);
  const completed = sequence.filter((id) => !!progress[id]).length;
  progressStat.textContent = `${completed} / ${sequence.length} ${txt("progress")}`;
}

function updateGlobalStats() {
  const routeKeys = Object.keys(routes);
  let total = 0;
  let done = 0;
  routeKeys.forEach((goal) => {
    const sequence = routes[goal] || [];
    const progress = readProgress(goal);
    total += sequence.length;
    done += sequence.filter((id) => !!progress[id]).length;
  });

  totalGuidesStat.textContent = String(Object.keys(guideMeta).length);
  const pct = total ? Math.round((done / total) * 100) : 0;
  globalProgressStat.textContent = `${pct}%`;
  activePathStat.textContent = routeLabel(activeGoal);
}

function isGoal(node) {
  return Object.prototype.hasOwnProperty.call(routes, node);
}

function renderDecision() {
  if (isGoal(decisionNode)) {
    decisionGoal = decisionNode;
    decisionQuestion.textContent = "";
    decisionResult.textContent = `${txt("decisionPrefix")} ${txt(`goals.${decisionGoal}`)}`;
    applyDecision.hidden = false;
    decisionYes.disabled = true;
    decisionNo.disabled = true;
    return;
  }

  decisionGoal = "";
  decisionQuestion.textContent = txt(`decisionQuestions.${decisionNode}`);
  decisionResult.textContent = "";
  applyDecision.hidden = true;
  decisionYes.disabled = false;
  decisionNo.disabled = false;
}

function nextDecision(answer) {
  const branch = decisionFlow[decisionNode];
  if (!branch) {
    decisionNode = "q1";
    renderDecision();
    return;
  }

  decisionNode = answer === "yes" ? branch.yes : branch.no;
  renderDecision();
}

function resetDecision() {
  decisionNode = "q1";
  decisionGoal = "";
  renderDecision();
}

function focusRow(index) {
  const rows = [...stepList.querySelectorAll(".step")];
  if (!rows.length) {
    focusedStepIndex = 0;
    return;
  }
  focusedStepIndex = Math.max(0, Math.min(index, rows.length - 1));
  rows.forEach((row, i) => row.classList.toggle("focused", i === focusedStepIndex));
}

function applyKeyboardFocus() {
  const rows = [...stepList.querySelectorAll(".step")];
  if (!rows.length) {
    focusedStepIndex = 0;
    return;
  }
  focusRow(focusedStepIndex);
}

function slugify(text) {
  // Matches GitHub heading anchors so links like "tools.md#not-detected" work in both places.
  return text.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-");
}

function scrollToHeading(anchor) {
  const target = anchor && markdownView.querySelector(`#${CSS.escape(anchor)}`);
  if (target) {
    markdownView.scrollTop += target.getBoundingClientRect().top - markdownView.getBoundingClientRect().top - 12;
  }
}

function prepareMarkdown(path) {
  const pageUrl = new URL(path, document.baseURI);

  markdownView.querySelectorAll("h1, h2, h3, h4").forEach((heading) => {
    heading.id = slugify(heading.textContent);
  });
  markdownView.querySelectorAll("img").forEach((img) => {
    img.src = new URL(img.getAttribute("src"), pageUrl).href;
  });
  markdownView.querySelectorAll("table").forEach((table) => {
    const wrap = document.createElement("div");
    wrap.className = "table-wrap";
    table.replaceWith(wrap);
    wrap.appendChild(table);
  });
  markdownView.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (/^[a-z][a-z0-9+.-]*:/i.test(href)) {
      link.target = "_blank";
      link.rel = "noopener";
      return;
    }
    const [file, anchor = ""] = href.split("#");
    link.dataset.guide = file ? `wiki/${file.replace(/^\.\//, "")}` : path;
    link.dataset.anchor = anchor;
    link.href = `${repoBase}${link.dataset.guide}${anchor ? `#${anchor}` : ""}`;
  });
}

let loadId = 0;

async function loadMarkdown(path, anchor = "") {
  const id = ++loadId;
  try {
    markdownView.textContent = txt("loading");
    openRaw.href = `${repoBase}${path}`;
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`Failed: ${response.status}`);
    }
    const markdown = await response.text();
    if (id !== loadId) {
      return;
    }
    markdownView.innerHTML = marked.parse(markdown);
    prepareMarkdown(path);
    markdownView.dataset.loaded = "yes";
    markdownView.scrollTop = 0;
    if (anchor) {
      await Promise.all([...markdownView.querySelectorAll("img")].map((img) => img.decode().catch(() => {})));
      if (id === loadId) {
        scrollToHeading(anchor);
      }
    }
  } catch (error) {
    if (id === loadId) {
      markdownView.textContent = txt("loadFailed");
    }
  }
}

function openGuide(path, anchor = "") {
  document.querySelector(".viewer").scrollIntoView({ behavior: "smooth", block: "start" });
  return loadMarkdown(path, anchor);
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-guide]");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey) {
    return;
  }
  event.preventDefault();
  openGuide(link.dataset.guide, link.dataset.anchor);
});

function bindStepActions() {
  [...document.querySelectorAll("[data-preview]")].forEach((btn) => {
    btn.addEventListener("click", () => {
      const path = btn.getAttribute("data-preview");
      if (path) {
        openGuide(path);
      }
    });
  });

  [...document.querySelectorAll("[data-done]")].forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-done");
      const current = readProgress(activeGoal);
      current[id] = !current[id];
      writeProgress(activeGoal, current);
      renderRoute();
    });
  });
}

goalButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const goal = btn.dataset.goal;
    if (goal) {
      setGoal(goal);
    }
  });
});

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selected = btn.dataset.lang;
    if (!selected || selected === activeLang) {
      return;
    }
    activeLang = selected;
    localStorage.setItem("cmf-lang", activeLang);
    renderStaticText();
    renderRoute();
    renderDecision();
  });
});

decisionYes.addEventListener("click", () => nextDecision("yes"));
decisionNo.addEventListener("click", () => nextDecision("no"));

applyDecision.addEventListener("click", () => {
  if (!decisionGoal) {
    return;
  }
  setGoal(decisionGoal);
  resetDecision();
});

resetAll.addEventListener("click", () => {
  Object.keys(routes).forEach((goal) => localStorage.removeItem(keyFor(goal)));
  doneOnly = false;
  filterQuery = "";
  stepFilter.value = "";
  focusedStepIndex = 0;
  renderStaticText();
  renderRoute();
  resetDecision();
});

stepFilter.addEventListener("input", () => {
  filterQuery = stepFilter.value;
  focusedStepIndex = 0;
  renderRoute();
});

toggleDoneOnly.addEventListener("click", () => {
  doneOnly = !doneOnly;
  toggleDoneOnly.textContent = `${txt("showDoneOnly")}: ${doneOnly ? txt("on") : txt("off")}`;
  focusedStepIndex = 0;
  renderRoute();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.activeElement !== stepFilter) {
    event.preventDefault();
    stepFilter.focus();
    return;
  }

  if (document.activeElement === stepFilter) {
    return;
  }

  const rows = [...stepList.querySelectorAll(".step")];
  if (!rows.length) {
    return;
  }

  if (event.key.toLowerCase() === "j") {
    event.preventDefault();
    focusRow(focusedStepIndex + 1);
    return;
  }

  if (event.key.toLowerCase() === "k") {
    event.preventDefault();
    focusRow(focusedStepIndex - 1);
    return;
  }

  if (event.key === "Enter") {
    const row = rows[focusedStepIndex];
    if (!row) {
      return;
    }
    const previewBtn = row.querySelector("[data-preview]");
    if (previewBtn) {
      previewBtn.click();
    }
  }
});

renderStaticText();
renderRoute();
renderDecision();
loadMarkdown("wiki/landing.md");
