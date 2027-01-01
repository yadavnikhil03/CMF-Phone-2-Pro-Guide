"use strict";

/*
 * Every guide lives in wiki/*.md, so GitHub and this website show the same text.
 * A page becomes a step-by-step flow when it uses these headings:
 *
 *   # Title, then an intro. A table that starts with "Computer" becomes the facts row.
 *   ## Step 1: ...        one screen per step
 *   ## Done               how to check that it worked
 *   ## If it doesn't work help offered inside every step
 *   ## Anything else      extra reading below the steps
 *
 * Three comments add website-only behaviour (GitHub hides them):
 *
 *   <!-- include: tools.md --> text for GitHub <!-- /include -->
 *       Replaces the text with all steps of that page. "tools.md 1-2" takes only steps 1 to 2.
 *   <!-- picker: Question? -->
 *       Turns the next table into a question: first column = choices, second = answer.
 *   <!-- demo: bootloader-keys -->
 *       Shows an animation from demos.js.
 */

const REPO = "https://github.com/yadavnikhil03/CMF-Phone-2-Pro-Guide";
const TELEGRAM = "https://t.me/CMFPhone2_Global";

// The start page, in order. "words" are extra search terms, including common Hinglish ones.
const situations = [
  { id: "recovery", group: "problem", en: "It won't start, or keeps restarting", hi: "Phone start nahi hota, ya baar baar restart hota hai", words: "bootloop boot loop brick bricked dead black screen stuck logo on turn off band chalu unbrick" },
  { id: "safe-mode", group: "problem", en: "It starts, but crashes or restarts while I use it", hi: "Phone start hota hai, par use karte waqt crash ya restart hota hai", words: "hang freeze safe mode app closes unstable reboot random" },
  { id: "troubleshooting", group: "problem", en: "Battery, calls, Wi-Fi, camera or something else isn't right", hi: "Battery, call, Wi-Fi, camera ya kuch aur theek nahi chal raha", words: "bug issue problem charging charge drain heat hot garam network signal bluetooth sound mic awaaz awaz notification dikkat kharab" },
  { id: "dialer-codes", group: "problem", en: "Screen, touch or a sensor seems faulty", hi: "Screen, touch ya sensor kharab lag raha hai", words: "hardware test display dead pixel speaker proximity fingerprint dialer code secret" },
  { id: "dexopt", group: "problem", en: "Apps open slowly", hi: "Apps slow khulte hain", words: "slow lag laggy speed performance optimisation optimization dheere dexopt fast" },
  { id: "private-space-reset", group: "problem", en: "I forgot my Private Space password", hi: "Private Space ka password bhool gaya", words: "forgot reset lock hidden pin bhul" },
  { id: "partition-restore", group: "problem", en: "No signal or fingerprint after flashing", hi: "Flash karne ke baad signal ya fingerprint nahi aa raha", words: "imei lost network sim null baseband nvram persist restore" },
  { id: "support-and-repair", group: "problem", en: "It's broken, or I need a repair or spare part", hi: "Phone toot gaya, ya repair ya spare part chahiye", words: "service centre center warranty broken cracked display replace contact customer care toota" },

  { id: "ota-sideload", group: "goal", en: "Update my phone", hi: "Phone update karna hai", words: "ota upgrade new version latest nothing os install sideload 682 incremental download" },
  { id: "essential-button-remap", group: "goal", en: "Change what the Essential Key does", hi: "Essential Key ka kaam badalna hai", words: "button remap disable side extra key badalna" },
  { id: "camera", group: "goal", en: "Install Google Camera", hi: "Google Camera install karna hai", words: "gcam lmc mgc config photo better" },
  { id: "updates", group: "goal", en: "See what each update changed", hi: "Har update me kya badla, dekhna hai", words: "changelog release notes version history security patch new features" },
  { id: "resource-index", group: "goal", en: "Get wallpapers, the manual or useful apps", hi: "Wallpapers, manual ya kaam ke apps chahiye", words: "ringtone sounds user guide pdf download kernel source" },
  { id: "faq", group: "goal", en: "Get a quick answer to a question", hi: "Kisi sawaal ka jaldi jawab chahiye", words: "faq question sawal" },

  { id: "rooting", group: "advanced", en: "Root the phone", hi: "Phone root karna hai", words: "magisk kernelsu ksu su superuser init_boot patch" },
  { id: "update-rooted", group: "advanced", en: "Update a phone that is rooted", hi: "Rooted phone ko update karna hai", words: "ota root update fails magisk after" },
  { id: "unroot", group: "advanced", en: "Remove root, or fix a bootloop after rooting", hi: "Root hatana hai, ya root ke baad bootloop theek karna hai", words: "unroot uninstall magisk boot loop" },
  { id: "custom-rom", group: "advanced", en: "Install a custom ROM", hi: "Custom ROM install karna hai", words: "lineageos lineage pixel os gapps sideload aosp evolution" },
  { id: "stock-rom", group: "advanced", en: "Reinstall Nothing OS, or go to an older version", hi: "Nothing OS dobara install karna hai, ya purane version par jaana hai", words: "downgrade stock firmware flash unbrick fastboot rom older back purana rollback" },
  { id: "relock", group: "advanced", en: "Go back to stock and lock the bootloader", hi: "Stock par wapas jaakar bootloader lock karna hai", words: "relock warranty orange state" },
  { id: "unlock", group: "advanced", en: "Only unlock the bootloader", hi: "Sirf bootloader unlock karna hai", words: "oem unlocking fastboot flashing unlock" },
  { id: "backup-restore", group: "advanced", en: "Back up my data", hi: "Data ka backup lena hai", words: "save photos contacts chats whatsapp copy transfer" },
  { id: "partition-backup", group: "advanced", en: "Back up my partitions after rooting", hi: "Root ke baad partitions ka backup lena hai", words: "imei nvram persist efs modem" }
];

// Pages that are part of other flows, or are only linked from them.
const otherPages = ["tools", "firmware-download", "get-init-boot", "custom-rom-fastboot", "root-magisk"];

const UI = {
  en: {
    homeTitle: "What do you need help with?",
    homeIntro: "Describe it, or choose below. You get every step in order, one at a time.",
    searchLabel: "Search the guide",
    searchHint: "Try bootloop or charging",
    search: "Search",
    groups: {
      problem: ["My phone has a problem", "Start here. Most of these need no computer."],
      goal: ["I want to do something", "No computer and no root needed."],
      advanced: ["Advanced", "Needs a computer. Can erase or damage the phone, so follow every step."]
    },
    steps: (n) => (n === 1 ? "1 step" : `${n} steps`),
    choose: "Choose",
    read: "Read",
    resultCount: (n) => (n === 1 ? "1 answer" : `${n} answers`),
    noResults: "Nothing matches that. Try one or two words, such as “battery” or “update”, or ask in the",
    telegram: "Telegram group",
    continueTitle: "Continue where you stopped",
    continueAt: (n, total) => `Step ${n} of ${total}`,
    continueButton: "Continue",
    forget: "Remove",
    home: "All topics",
    backTo: (title, n) => `Back to step ${n} of “${title}”`,
    progress: (n, total) => `Step ${n} of ${total}`,
    progressDone: "All steps finished",
    openAll: "Open all steps",
    closeAll: "One step at a time",
    startOver: "Start over",
    next: "Done, next step",
    finish: "Done, finish",
    back: "Back",
    skipPart: "Already done? Skip this part",
    stuck: "This step didn't work?",
    ask: "Still stuck? Ask in the",
    doneTitle: "Finished",
    doneTitleTodo: "How to check that it worked",
    another: "Choose another topic",
    more: "More about this",
    trouble: "If it doesn't work",
    stepDone: "done",
    onPage: "On this page",
    pickerPrompt: "Choose one",
    pickerMany: "Install these one after another:",
    pickerTable: "Show the full table",
    copy: "Copy",
    copied: "Copied",
    loading: "Loading the guide…",
    loadFailed: "This page could not be loaded. Check your connection and reload, or",
    readOnGithub: "read it on GitHub",
    viewOnGithub: "View this page on GitHub",
    languageNote: "",
    footer: `You are responsible for your own device: unlocking, flashing and rooting can erase data or void the warranty. Not affiliated with Nothing. Based on <a href="https://nothingarchive.tech/">Nothing Archive</a>, CC BY-NC 4.0.`,
    footerLinks: ["Telegram group", "Ask on GitHub", "Guide on GitHub"]
  },
  hi: {
    homeTitle: "Kya help chahiye?",
    homeIntro: "Apni problem likho, ya neeche se chuno. Saare steps order me milenge, ek ek karke.",
    searchLabel: "Guide me search karo",
    searchHint: "Jaise bootloop ya charging",
    search: "Search",
    groups: {
      problem: ["Phone me problem hai", "Yahan se shuru karo. Zyada tar me computer nahi chahiye."],
      goal: ["Mujhe kuch karna hai", "Computer ya root nahi chahiye."],
      advanced: ["Advanced", "Computer chahiye. Data udd sakta hai ya phone kharab ho sakta hai, isliye har step follow karo."]
    },
    steps: (n) => `${n} steps`,
    choose: "Chuno",
    read: "Padho",
    resultCount: (n) => `${n} jawab`,
    noResults: "Kuch nahi mila. Ek do shabd try karo, jaise “battery” ya “update”, ya yahan pucho:",
    telegram: "Telegram group",
    continueTitle: "Jahan chhoda tha wahin se shuru karo",
    continueAt: (n, total) => `Step ${n} / ${total}`,
    continueButton: "Continue karo",
    forget: "Hatao",
    home: "Saare topics",
    backTo: (title, n) => `“${title}” ke step ${n} par wapas jao`,
    progress: (n, total) => `Step ${n} / ${total}`,
    progressDone: "Saare steps ho gaye",
    openAll: "Saare steps kholo",
    closeAll: "Ek ek step dikhao",
    startOver: "Shuru se karo",
    next: "Ho gaya, agla step",
    finish: "Ho gaya, finish",
    back: "Peeche",
    skipPart: "Pehle se kiya hai? Ye part skip karo",
    stuck: "Ye step kaam nahi kiya?",
    ask: "Abhi bhi atke ho? Yahan pucho:",
    doneTitle: "Ho gaya",
    doneTitleTodo: "Kaise check karein ki kaam hua",
    another: "Doosra topic chuno",
    more: "Is baare me aur",
    trouble: "Agar kaam na kare",
    stepDone: "ho gaya",
    onPage: "Is page par",
    pickerPrompt: "Ek chuno",
    pickerMany: "Inhe ek ke baad ek install karo:",
    pickerTable: "Poori table dikhao",
    copy: "Copy",
    copied: "Copy ho gaya",
    loading: "Guide load ho rahi hai…",
    loadFailed: "Ye page load nahi hua. Internet check karke reload karo, ya",
    readOnGithub: "GitHub par padho",
    viewOnGithub: "Ye page GitHub par dekho",
    languageNote: "Steps abhi English me hain.",
    footer: `Apne phone ki zimmedari aapki hai: unlock, flash aur root karne se data udd sakta hai ya warranty ja sakti hai. Ye Nothing ki official site nahi hai. <a href="https://nothingarchive.tech/">Nothing Archive</a> par based, CC BY-NC 4.0.`,
    footerLinks: ["Telegram group", "GitHub par pucho", "Guide GitHub par"]
  }
};

const ICON_CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

const app = document.getElementById("app");
const pages = new Map();
const flows = new Map();

/* ---------- Saved state ---------- */

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or full storage: the guide still works, it just won't remember.
  }
}

function readLang() {
  try {
    return localStorage.getItem("cmf-lang") === "hi" ? "hi" : "en";
  } catch {
    return "en";
  }
}

let lang = readLang();
let progress = load("cmf-flows", {});
let picks = load("cmf-picks", {});
const t = (key) => UI[lang][key];

function progressFor(id) {
  return progress[id] || { done: [], at: 0 };
}

function updateProgress(id, done) {
  if (done.length) {
    progress[id] = { done, at: Date.now() };
  } else {
    delete progress[id];
  }
  save("cmf-flows", progress);
}

/* ---------- Reading the guide ---------- */

const INCLUDE = /<!--\s*include:\s*([\w-]+)\.md(?:\s+(\d+)-(\d+))?\s*-->[\s\S]*?<!--\s*\/include\s*-->/;

function escapeHtml(text) {
  return text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}

function plainText(markdown) {
  const box = document.createElement("div");
  box.innerHTML = marked.parseInline(markdown);
  return box.textContent;
}

function slugify(text) {
  // Matches GitHub heading anchors, so the same links work in both places.
  return text.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-");
}

function parsePage(id, markdown) {
  const page = { id, title: id, intro: "", steps: [], done: "", trouble: "", extra: [], source: "" };
  let target = null;
  let inSource = false;

  for (const token of marked.lexer(markdown)) {
    if (token.type === "heading" && token.depth === 1) {
      page.title = token.text;
    } else if (token.type === "hr") {
      inSource = true;
    } else if (inSource) {
      page.source += token.raw;
    } else if (token.type === "heading" && token.depth === 2) {
      const step = token.text.match(/^Step \d+:\s*(.+)$/);
      target = { title: step ? step[1] : token.text, slug: slugify(plainText(token.text)), raw: "" };
      if (step) {
        page.steps.push(target);
      } else if (token.text === "Done") {
        page.done = target;
      } else if (token.text === "If it doesn't work") {
        page.trouble = target;
      } else {
        page.extra.push(target);
      }
    } else if (target) {
      target.raw += token.raw;
    } else {
      page.intro += token.raw;
    }
  }
  return page;
}

// Lists every step of a page, with the steps of included pages in place.
function collectSteps(id, from = 1, to = Infinity, seen = new Set()) {
  seen.add(id);
  const list = [];
  pages.get(id).steps.forEach((step, index) => {
    if (index + 1 < from || index + 1 > to) {
      return;
    }
    const include = step.raw.match(INCLUDE);
    if (!include || !pages.has(include[1])) {
      list.push({ page: id, key: `${id}:${index + 1}`, title: step.title, slug: step.slug, raw: step.raw, note: "" });
      return;
    }
    if (seen.has(include[1])) {
      return; // These steps are already earlier in the same flow.
    }
    const inner = collectSteps(include[1], Number(include[2] || 1), Number(include[3] || Infinity), seen);
    const note = step.raw.replace(INCLUDE, "").trim();
    const own = inner.filter((item) => item.page === include[1]);
    // A warning belongs to every step of that part. Other notes only introduce it.
    own.slice(0, note.startsWith(">") ? own.length : 1).forEach((item) => {
      item.note = `${note}\n\n${item.note}`;
    });
    list.push(...inner);
  });
  return list;
}

function flowFor(id) {
  if (!flows.has(id)) {
    const steps = collectSteps(id);
    let part = -1;
    steps.forEach((step, index) => {
      const previous = steps[index - 1];
      if (step.page !== id && previous?.page !== step.page) {
        part += 1;
      }
      step.part = step.page === id ? null : part;
    });
    flows.set(id, steps);
  }
  return flows.get(id);
}

const ready = Promise.all(
  [...situations.map((item) => item.id), ...otherPages].map(async (id) => {
    try {
      const response = await fetch(`wiki/${id}.md`);
      if (response.ok) {
        pages.set(id, parsePage(id, await response.text()));
      }
    } catch {
      // showPage() explains it if this page is opened.
    }
  })
);

function titleOf(id) {
  const situation = situations.find((item) => item.id === id);
  return lang === "hi" && situation ? situation.hi : plainText(pages.get(id)?.title || id);
}

/* ---------- Turning guide text into page content ---------- */

function html(markdown) {
  const box = document.createElement("div");
  box.className = "prose";
  box.innerHTML = marked.parse(markdown);

  box.querySelectorAll("h3").forEach((heading) => {
    heading.id = slugify(heading.textContent);
  });
  box.querySelectorAll("img").forEach((img) => {
    img.src = `wiki/${img.getAttribute("src")}`;
  });
  box.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (/^[a-z][a-z0-9+.-]*:/i.test(href)) {
      link.target = "_blank";
      link.rel = "noopener";
      return;
    }
    const [file, anchor] = href.split("#");
    const id = file.replace(/^\.\//, "").replace(/\.md$/, "");
    link.setAttribute("href", `#/${id || currentId}${anchor ? `/${anchor}` : ""}`);
  });
  box.querySelectorAll("ul").forEach((list) => {
    // A list made only of links is a question with choices.
    const items = [...list.children];
    if (items.every((li) => li.children.length === 1 && li.firstElementChild.tagName === "A" && li.textContent.trim() === li.firstElementChild.textContent.trim())) {
      list.className = "choices";
    }
  });
  box.querySelectorAll("table").forEach(prepareTable);
  addPickers(box);
  addDemos(box);
  box.querySelectorAll("pre").forEach((pre) => {
    const wrap = document.createElement("div");
    wrap.className = "code";
    pre.replaceWith(wrap);
    wrap.innerHTML = `<button type="button" class="copy" data-copy>${t("copy")}</button>`;
    wrap.prepend(pre);
  });
  return box;
}

function prepareTable(table) {
  const heads = [...table.querySelectorAll("th")].map((th) => th.textContent.trim());
  if (heads[0] === "Computer") {
    const values = [...table.querySelectorAll("td")];
    const facts = document.createElement("dl");
    facts.className = "facts";
    facts.innerHTML = heads
      .map((head, i) => `<div${/^yes/i.test(values[i].textContent) ? ' class="warn"' : ""}><dt>${escapeHtml(head)}</dt><dd>${values[i].innerHTML}</dd></div>`)
      .join("");
    table.replaceWith(facts);
    return;
  }
  // Wide tables become stacked rows on phones, so each cell carries its column name.
  if (heads.length > 2) {
    table.classList.add("stack");
    table.querySelectorAll("tbody tr").forEach((row) => {
      [...row.children].forEach((cell, i) => {
        cell.dataset.label = heads[i];
      });
    });
  }
  const wrap = document.createElement("div");
  wrap.className = "table-wrap";
  table.replaceWith(wrap);
  wrap.append(table);
}

function pickerRows(table) {
  let group = "";
  const rows = [];
  table.querySelectorAll("tbody tr").forEach((row) => {
    const [choice, answer] = row.children;
    if (!answer.textContent.trim()) {
      group = choice.textContent.trim();
      return;
    }
    rows.push({ group, choice: choice.textContent.trim(), answer: answer.innerHTML });
  });
  return rows;
}

function commentsIn(box) {
  const comments = [];
  const walker = document.createTreeWalker(box, NodeFilter.SHOW_COMMENT);
  while (walker.nextNode()) {
    comments.push(walker.currentNode);
  }
  return comments;
}

function addDemos(box) {
  commentsIn(box).forEach((comment) => {
    const name = comment.data.match(/^\s*demo:\s*([\w-]+)\s*$/)?.[1];
    const demo = name && createDemo(name, lang);
    if (demo) {
      comment.replaceWith(demo);
    }
  });
}

function addPickers(box) {
  commentsIn(box).forEach((comment) => {
    const question = comment.data.match(/^\s*picker:\s*(.+?)\s*$/)?.[1];
    const wrap = comment.nextElementSibling;
    const table = wrap?.querySelector("table");
    if (!question || !table) {
      return;
    }
    const rows = pickerRows(table);
    const answerHead = table.querySelectorAll("th")[1].textContent;
    const picker = document.createElement("div");
    picker.className = "picker";
    let options = `<option value="">${t("pickerPrompt")}</option>`;
    let group = "";
    rows.forEach((row, i) => {
      if (row.group !== group) {
        options += `${group ? "</optgroup>" : ""}<optgroup label="${escapeHtml(row.group)}">`;
        group = row.group;
      }
      options += `<option value="${i}">${escapeHtml(row.choice)}</option>`;
    });
    picker.innerHTML = `<label>${escapeHtml(question)}<select>${options}${group ? "</optgroup>" : ""}</select></label><div class="picker-answer" aria-live="polite"></div>`;

    const select = picker.querySelector("select");
    const answer = picker.querySelector(".picker-answer");
    const show = () => {
      const row = rows[select.value];
      answer.innerHTML = row ? pickerAnswer(row.answer, answerHead) : "";
    };
    select.addEventListener("change", () => {
      picks[question] = rows[select.value]?.choice || "";
      save("cmf-picks", picks);
      show();
    });
    const saved = rows.findIndex((row) => row.choice === picks[question]);
    if (saved >= 0) {
      select.value = String(saved);
      show();
    }

    const details = document.createElement("details");
    details.innerHTML = `<summary>${t("pickerTable")}</summary>`;
    wrap.replaceWith(picker, details);
    details.append(wrap);
  });
}

function pickerAnswer(answerHtml, head) {
  const parts = answerHtml.split(" → ");
  const isLink = (part) => /^<a [^>]*>[^<]*<\/a>$/.test(part.trim());
  if (parts.every(isLink)) {
    const buttons = parts.map((part) => part.trim().replace("<a ", '<a class="button primary" '));
    return buttons.length === 1
      ? buttons[0]
      : `<p>${t("pickerMany")}</p><ol>${buttons.map((button) => `<li>${button}</li>`).join("")}</ol>`;
  }
  const dated = withBuildDates(answerHtml);
  return dated === answerHtml ? `<p>${answerHtml}</p>` : `<p>${escapeHtml(head)}: ${dated}</p>`;
}

// "B4.1-260415-1710" hides a date. Say it in words.
function withBuildDates(text) {
  return text.replace(/<code>([^<]*-(\d{2})(\d{2})(\d{2})-\d{4})<\/code>/g, (code, build, year, month, day) => {
    const date = new Date(2000 + Number(year), Number(month) - 1, Number(day));
    return `${code} (${date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })})`;
  });
}

/* ---------- Search ---------- */

const STOP_WORDS = new Set("a an the is are was it its my me i to of in on for and or with not no does doesnt dont do can cant how what why when isnt wont working work phone cmf pro nothing ho hai hain nahi nhi kya kaise ka ki ke ko mera meri raha rahi rahe rha rhi aa karna karne kare se me mein par aur".split(" "));
const SYNONYMS = { garam: "hot", heating: "hot", overheating: "hot", awaaz: "sound", awaz: "sound", dheere: "slow", lagging: "slow", lag: "slow", purana: "older", downgrade: "older", bhool: "forgot", bhul: "forgot", toota: "broken", khulta: "open", photo: "camera", internet: "network", earbuds: "headphone", charger: "charging", charge: "charging" };

let searchIndex = null;

function normalise(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’]/g, "").replace(/(wi|7)[- ](fi|zip)/g, "$1$2").split(/[^\p{L}\p{N}%._#*-]+/u).map((word) => word.replace(/^[.-]+|[.-]+$/g, "")).filter(Boolean);
}

function buildSearchIndex() {
  const index = [];
  const seen = new Set();
  const add = (entry) => {
    const key = normalise(entry.title).join(" ");
    if (seen.has(key)) {
      return;
    }
    seen.add(key);
    entry.titleWords = normalise(`${entry.title} ${entry.alt || ""}`);
    entry.words = normalise(entry.more || "");
    index.push(entry);
  };
  const textOf = (markup) => {
    const box = document.createElement("div");
    box.innerHTML = markup;
    return box.textContent;
  };

  situations.forEach((item) => {
    if (pages.has(item.id)) {
      add({ title: item[lang], alt: lang === "en" ? item.hi : item.en, more: `${item.words} ${plainText(pages.get(item.id).title)}`, href: `#/${item.id}`, kind: "flow", id: item.id, boost: 3 });
    }
  });

  // The general troubleshooting page goes last, so a more specific page wins when both list a problem.
  const ids = [...pages.keys()].sort((a, b) => (a === "troubleshooting") - (b === "troubleshooting"));
  ids.forEach((id) => {
    const page = pages.get(id);
    [page.trouble, ...page.steps, ...page.extra].filter(Boolean).forEach((section) => {
      marked.lexer(section.raw).forEach((token) => {
        if (token.type !== "table" || !["Problem", "Code"].includes(token.header[0].text)) {
          return;
        }
        const isFixList = token.header[1].text === "Fixed in build";
        token.rows.forEach(([first, second]) => {
          if (!second.text) {
            return;
          }
          const title = plainText(first.text);
          const answer = marked.parseInline(second.text);
          add({
            title,
            answer: isFixList ? `${escapeHtml(token.header[1].text)}: ${withBuildDates(answer)}. ` : answer,
            addUpdateLink: isFixList,
            more: textOf(answer),
            context: id,
            href: isFixList ? `#/${id}/2` : `#/${id}/${section.slug}`,
            pick: isFixList ? title : "",
            boost: isFixList ? 1.5 : 1
          });
        });
      });
    });
    flowFor(id).forEach((step, i) => {
      if (step.page === id) {
        add({ title: plainText(step.title), context: id, href: `#/${id}/${i + 1}`, boost: otherPages.includes(id) ? 0.9 : 0.6 });
      }
    });
  });

  const faq = pages.get("faq");
  faq?.extra.forEach((section) => {
    let question = null;
    marked.lexer(section.raw).forEach((token) => {
      if (token.type === "heading") {
        question = plainText(token.text);
      } else if (token.type === "paragraph" && question) {
        add({ title: question, answer: marked.parseInline(token.text), more: textOf(marked.parseInline(token.text)), context: "faq", href: `#/faq/${slugify(question)}`, boost: 1.2 });
        question = null;
      }
    });
  });
  return index;
}

function oneTypoApart(a, b) {
  if (Math.abs(a.length - b.length) > 1) {
    return false;
  }
  let i = 0;
  while (i < a.length && a[i] === b[i]) {
    i += 1;
  }
  const rest = (word, from) => word.slice(from);
  return rest(a, i + 1) === rest(b, i + 1) || rest(a, i) === rest(b, i + 1) || rest(a, i + 1) === rest(b, i) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && rest(a, i + 2) === rest(b, i + 2));
}

function wordScore(term, words, allowTypo) {
  let best = 0;
  for (const word of words) {
    if (word === term) {
      return 1;
    }
    if (term.length > 2 && word.startsWith(term)) {
      best = Math.max(best, 0.85);
    } else if (term.length > 3 && word.length > 3 && term.startsWith(word)) {
      best = Math.max(best, 0.7);
    } else if (allowTypo && term.length > 4 && oneTypoApart(term, word)) {
      best = Math.max(best, 0.6);
    }
  }
  return best;
}

function search(query) {
  searchIndex ||= buildSearchIndex();
  const all = normalise(query);
  const useful = all.filter((word) => !STOP_WORDS.has(word));
  const words = useful.length ? useful : all;
  const terms = words.map((word) => {
    const synonym = SYNONYMS[word];
    const known = synonym || searchIndex.some((entry) => wordScore(word, entry.titleWords) || wordScore(word, entry.words));
    return { word, synonym, allowTypo: !known };
  });
  const score = (term, list) => Math.max(wordScore(term.word, list, term.allowTypo), list.includes(term.synonym) ? 1 : 0);
  return searchIndex
    .map((entry) => {
      let total = 0;
      let hits = 0;
      terms.forEach((term) => {
        // Extra words of a topic are chosen by hand, so they count as much as its title.
        const value = Math.max(score(term, entry.titleWords) * 2, score(term, entry.words) * (entry.kind === "flow" ? 2 : 1));
        total += value;
        hits += value > 0 ? 1 : 0;
      });
      const share = terms.length ? hits / terms.length : 0;
      return { entry, score: share < 0.5 ? 0 : total * share * share * (1 + entry.boost / 3) };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((result) => result.entry);
}

function renderResults(query) {
  const box = document.getElementById("results");
  const topics = document.getElementById("topics");
  const active = query.trim().length > 1;
  topics.hidden = active;
  box.hidden = !active;
  if (!active) {
    box.innerHTML = "";
    return;
  }
  const results = search(query);
  if (!results.length) {
    box.innerHTML = `<p class="empty">${t("noResults")} <a href="${TELEGRAM}" target="_blank" rel="noopener">${t("telegram")}</a>.</p>`;
    return;
  }
  const rows = results.map((entry) => {
    const detail = entry.answer
      ? `<div class="answer">${entry.answer}${entry.addUpdateLink ? `<a href="ota-sideload.md">${escapeHtml(titleOf("ota-sideload"))}</a>` : ""}</div>`
      : "";
    const meta = entry.kind === "flow" ? rowMeta(entry.id) : escapeHtml(titleOf(entry.context));
    return `<li><a class="result-link" href="${entry.href}"${entry.pick ? ` data-pick="${escapeHtml(entry.pick)}"` : ""}>${escapeHtml(entry.title)}</a>${detail}<p class="meta">${meta}</p></li>`;
  });
  box.innerHTML = `<p class="count" role="status">${t("resultCount")(results.length)}</p><ol class="results">${rows.join("")}</ol>`;
  box.querySelectorAll(".answer a").forEach((link) => {
    const href = link.getAttribute("href");
    if (/^https?:/.test(href)) {
      link.target = "_blank";
      link.rel = "noopener";
    } else {
      link.setAttribute("href", `#/${href.replace(/\.md(#|$)/, (_, hash) => (hash ? "/" : ""))}`);
    }
  });
}

/* ---------- Views ---------- */

let currentId = "";
let shown = "";
let allOpen = false;

function rowMeta(id) {
  if (!pages.has(id)) {
    return "";
  }
  const count = flowFor(id).length;
  if (count) {
    return t("steps")(count);
  }
  return id === "recovery" ? t("choose") : t("read");
}

function continueCard() {
  const latest = Object.entries(progress)
    .filter(([id, state]) => pages.has(id) && flowFor(id).some((step) => !state.done.includes(step.key)))
    .sort((a, b) => b[1].at - a[1].at)[0];
  if (!latest) {
    return "";
  }
  const [id, state] = latest;
  const steps = flowFor(id);
  const next = steps.findIndex((step) => !state.done.includes(step.key));
  return `<section class="continue" aria-labelledby="continueTitle">
    <div>
      <h2 id="continueTitle">${t("continueTitle")}</h2>
      <p>${escapeHtml(titleOf(id))}. ${t("continueAt")(next + 1, steps.length)}: ${escapeHtml(plainText(steps[next].title))}</p>
    </div>
    <div class="continue-actions">
      <a class="button primary" href="#/${id}/${next + 1}">${t("continueButton")}</a>
      <button type="button" class="text-button" data-forget="${id}">${t("forget")}</button>
    </div>
  </section>`;
}

function showHome() {
  // Drawing the page again must not interrupt someone who is typing.
  const query = shown === "home" ? document.getElementById("search").value : "";
  const typing = document.activeElement?.id === "search";
  shown = "home";
  currentId = "";
  document.title = "CMF Phone 2 Pro Guide";
  const groups = Object.entries(t("groups")).map(([group, [title, intro]]) => {
    const rows = situations
      .filter((item) => item.group === group)
      .map((item) => `<li><a href="#/${item.id}"><span>${escapeHtml(item[lang])}</span><span class="meta">${rowMeta(item.id)}</span></a></li>`)
      .join("");
    return `<section class="group group-${group}"><h2>${title}</h2><p>${intro}</p><ul>${rows}</ul></section>`;
  });
  app.innerHTML = `<div class="home">
    <div class="ask">
      <h1>${t("homeTitle")}</h1>
      <p>${t("homeIntro")}</p>
      <label class="visually-hidden" for="search">${t("searchLabel")}</label>
      <input id="search" type="search" autocomplete="off" spellcheck="false" placeholder="${t("searchHint")}">
    </div>
    <div id="results" hidden></div>
    <div id="topics">${continueCard()}<div class="groups">${groups.join("")}</div></div>
  </div>`;
  const input = document.getElementById("search");
  if (typing) {
    input.focus();
  }
  if (query) {
    input.value = query;
    ready.then(() => renderResults(query));
  }
}

function returnLink(id) {
  const from = load("cmf-return", null);
  if (!from || from.id === id || !pages.has(from.id)) {
    return "";
  }
  return `<a class="return" href="#/${from.id}/${from.step}">${escapeHtml(t("backTo")(titleOf(from.id), from.step))}</a>`;
}

function pageTop(page) {
  const note = lang === "hi" ? `<p class="language-note">${t("languageNote")}</p>` : "";
  const title = lang === "hi" ? escapeHtml(titleOf(page.id)) : marked.parseInline(page.title);
  return `<nav class="crumbs"><a href="#/">${t("home")}</a>${returnLink(page.id)}</nav><h1>${title}</h1>${note}<div data-intro></div>`;
}

function pageBottom(page) {
  return `<div class="source" data-source></div><p class="source"><a href="${REPO}/blob/main/wiki/${page.id}.md" target="_blank" rel="noopener">${t("viewOnGithub")}</a></p>`;
}

function askLine() {
  return `<p class="ask-line">${t("ask")} <a href="${TELEGRAM}" target="_blank" rel="noopener">${t("telegram")}</a>.</p>`;
}

function showReference(page) {
  const sections = [page.trouble, ...page.extra].filter(Boolean);
  const jump = sections.length > 3 && page.id !== "recovery"
    ? `<nav class="jump" aria-label="${t("onPage")}">${sections.map((section) => `<a href="#/${page.id}/${section.slug}">${marked.parseInline(section.title)}</a>`).join("")}</nav>`
    : "";
  app.innerHTML = `<article class="guide">${pageTop(page)}${jump}${sections.map((section, i) => `<section id="${section.slug}" class="reference" data-section="${i}"><h2>${marked.parseInline(section.title)}</h2></section>`).join("")}${pageBottom(page)}</article>`;
  app.querySelectorAll("[data-section]").forEach((el) => el.append(html(sections[el.dataset.section].raw)));
}

function showFlow(page) {
  const steps = flowFor(page.id);
  // Steps from the same page belong together. Long flows show those parts with a heading.
  const parts = [];
  steps.forEach((step, i) => {
    if (parts.at(-1)?.page !== step.page) {
      parts.push({ page: step.page, part: step.part, items: [] });
    }
    parts.at(-1).items.push(i);
  });
  const markup = parts.map(({ page: from, part, items }, i) => {
    const skip = part === null ? "" : `<button type="button" class="text-button" data-skip="${part}">${t("skipPart")}</button>`;
    const head = i || part !== null
      ? `<div class="part-head"><h2>${marked.parseInline(pages.get(from).title)}</h2><span class="meta">${t("steps")(items.length)}</span>${skip}</div>`
      : "";
    return `<div class="part">${head}${items.map((n) => `<section class="step" data-step="${n}">
      <h2><button type="button" aria-expanded="false" aria-controls="step-body-${n}" data-open="${n + 1}"><span class="num">${n + 1}</span><span class="step-title">${marked.parseInline(steps[n].title)}</span></button></h2>
      <div class="step-body" id="step-body-${n}" hidden></div>
    </section>`).join("")}</div>`;
  }).join("");
  const extras = [page.trouble && { ...page.trouble, title: t("trouble") }, ...page.extra].filter(Boolean);
  app.innerHTML = `<article class="guide flow">
    ${pageTop(page)}
    <div class="progress">
      <p role="status"></p>
      <div class="progress-actions">
        <button type="button" class="text-button" data-all></button>
        <button type="button" class="text-button" data-restart>${t("startOver")}</button>
      </div>
      <div class="bar" aria-hidden="true"><span></span></div>
    </div>
    <div class="steps">${markup}
      <section class="step finish" data-step="done">
        <h2><button type="button" aria-expanded="false" aria-controls="step-body-done" data-open="done"><span class="num">${ICON_CHECK}</span><span class="step-title"></span></button></h2>
        <div class="step-body" id="step-body-done" hidden></div>
      </section>
    </div>
    ${extras.length ? `<div class="extras"><h2>${t("more")}</h2>${extras.map((section, i) => `<details id="${section.slug}" data-extra="${i}"><summary>${section === extras[0] && page.trouble ? section.title : marked.parseInline(section.title)}</summary></details>`).join("")}</div>` : ""}
    ${pageBottom(page)}
  </article>`;
  app.querySelectorAll("[data-extra]").forEach((el) => el.append(html(extras[el.dataset.extra].raw)));
}

function fillStep(body, index) {
  if (body.childElementCount) {
    return;
  }
  const page = pages.get(currentId);
  const steps = flowFor(currentId);
  if (index === "done") {
    body.append(html(page.done ? page.done.raw : ""));
    body.insertAdjacentHTML("beforeend", `<div class="actions"><a class="button" href="#/">${t("another")}</a></div>`);
    return;
  }
  const step = steps[index];
  body.append(html(`${step.note}\n\n${step.raw}`));
  const last = index === steps.length - 1;
  body.insertAdjacentHTML("beforeend", `<div class="actions">
    <button type="button" class="button primary" data-next="${index}">${last ? t("finish") : t("next")}</button>
    ${index ? `<button type="button" class="button" data-open="${index}">${t("back")}</button>` : ""}
  </div>`);
  const trouble = pages.get(step.page).trouble || page.trouble;
  const details = document.createElement("details");
  details.className = "stuck";
  details.innerHTML = `<summary>${t("stuck")}</summary>`;
  if (trouble) {
    details.append(html(trouble.raw));
  }
  details.insertAdjacentHTML("beforeend", askLine());
  body.append(details);
}

function refreshFlow(open) {
  const steps = flowFor(currentId);
  const done = progressFor(currentId).done;
  const finished = steps.every((step) => done.includes(step.key));
  app.querySelectorAll(".step").forEach((el) => {
    const index = el.dataset.step === "done" ? "done" : Number(el.dataset.step);
    const isOpen = allOpen || index === open;
    const isDone = index === "done" ? finished : done.includes(steps[index].key);
    const button = el.querySelector("h2 button");
    const body = el.querySelector(".step-body");
    if (isOpen) {
      fillStep(body, index);
    }
    body.hidden = !isOpen;
    button.setAttribute("aria-expanded", String(isOpen));
    el.classList.toggle("open", index === open);
    el.classList.toggle("done", isDone);
    if (index === "done") {
      el.querySelector(".step-title").textContent = finished ? t("doneTitle") : t("doneTitleTodo");
    } else {
      el.querySelector(".num").innerHTML = isDone ? `${ICON_CHECK}<span class="visually-hidden">${index + 1}, ${t("stepDone")}</span>` : index + 1;
    }
  });
  app.querySelectorAll("[data-skip]").forEach((button) => {
    button.hidden = steps.filter((step) => String(step.part) === button.dataset.skip).every((step) => done.includes(step.key));
  });
  const count = steps.filter((step) => done.includes(step.key)).length;
  app.querySelector(".progress p").textContent = open === "done" ? (finished ? t("progressDone") : t("doneTitleTodo")) : t("progress")(open + 1, steps.length);
  app.querySelector(".bar span").style.width = `${(count / steps.length) * 100}%`;
  app.querySelector("[data-all]").textContent = allOpen ? t("closeAll") : t("openAll");
  app.querySelector("[data-restart]").hidden = !count;
}

let openStep = 0;

function showPage(id, rest, moved) {
  const page = pages.get(id);
  if (!page) {
    shown = "";
    app.innerHTML = `<article class="guide"><nav class="crumbs"><a href="#/">${t("home")}</a></nav><p>${t("loadFailed")} <a href="${REPO}/blob/main/wiki/landing.md" target="_blank" rel="noopener">${t("readOnGithub")}</a>.</p></article>`;
    return;
  }
  const sameView = shown === `${id}/${lang}`;
  currentId = id;
  const from = load("cmf-return", null);
  if (from?.id === id) {
    save("cmf-return", null);
  }
  const steps = flowFor(id);
  if (!sameView) {
    allOpen = false;
    if (steps.length) {
      showFlow(page);
    } else {
      showReference(page);
    }
    app.querySelector("[data-intro]").append(html(page.intro));
    app.querySelector("[data-source]").append(html(page.source));
    shown = `${id}/${lang}`;
    document.title = `${titleOf(id)} | CMF Phone 2 Pro Guide`;
  }

  let target = null;
  if (steps.length) {
    const done = progressFor(id).done;
    const firstOpen = steps.findIndex((step) => !done.includes(step.key));
    const bySlug = steps.findIndex((step) => step.page === id && step.slug === rest);
    if (/^\d+$/.test(rest)) {
      openStep = Math.min(Math.max(Number(rest), 1), steps.length) - 1;
    } else if (rest === "done") {
      openStep = "done";
    } else if (bySlug >= 0) {
      openStep = bySlug;
    } else if (!sameView) {
      openStep = firstOpen < 0 ? 0 : firstOpen;
    }
    refreshFlow(openStep);
    if (rest) {
      target = app.querySelector(`.step[data-step="${openStep}"]`);
    }
  }
  const anchor = rest && !/^\d+$/.test(rest) && rest !== "done" ? document.getElementById(rest) : null;
  if (anchor) {
    target = anchor;
    if (anchor.tagName === "DETAILS") {
      anchor.open = true;
    }
  }
  if (target) {
    target.scrollIntoView({ block: "start" });
    if (moved) {
      (target.querySelector("h2 button, summary") || app).focus({ preventScroll: true });
    }
  } else if (moved) {
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }
}

let visit = 0;

async function route(moved) {
  const [, id = "", rest = ""] = location.hash.match(/^#\/([^/]*)\/?(.*)$/) || [];
  const thisVisit = ++visit;
  if (!id || id === "landing") {
    showHome();
    if (moved) {
      window.scrollTo(0, 0);
    }
    await ready;
    if (thisVisit === visit && shown === "home") {
      showHome();
    }
    return;
  }
  if (!pages.has(id)) {
    app.innerHTML = `<p class="loading" role="status">${t("loading")}</p>`;
    shown = "";
  }
  await ready;
  if (thisVisit === visit) {
    showPage(id, decodeURIComponent(rest), moved);
  }
}

function renderChrome() {
  document.documentElement.lang = lang === "hi" ? "hi-Latn" : "en";
  document.getElementById("searchButton").textContent = t("search");
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  });
  const links = [TELEGRAM, `${REPO}/discussions/new/choose`, REPO];
  document.getElementById("footer").innerHTML = `<p>${t("footerLinks").map((label, i) => `<a href="${links[i]}" target="_blank" rel="noopener">${label}</a>`).join("")}</p><p>${t("footer")}</p>`;
}

/* ---------- Events ---------- */

function go(id, step) {
  const hash = `#/${id}/${step}`;
  if (location.hash === hash) {
    route(true);
  } else {
    location.hash = hash;
  }
}

function focusSearch() {
  if (shown !== "home") {
    location.hash = "#/";
    showHome();
  }
  document.getElementById("search").focus();
  window.scrollTo(0, 0);
}

document.addEventListener("click", async (event) => {
  const el = event.target.closest("button, a");
  if (!el) {
    return;
  }
  const data = el.dataset;
  const steps = currentId && pages.has(currentId) ? flowFor(currentId) : [];

  if (el.id === "searchButton") {
    focusSearch();
  } else if (data.lang && data.lang !== lang) {
    lang = data.lang;
    searchIndex = null;
    try {
      localStorage.setItem("cmf-lang", lang);
    } catch {
      // The choice lasts for this visit only.
    }
    renderChrome();
    const y = window.scrollY;
    await route(false);
    window.scrollTo(0, y);
  } else if (data.open) {
    go(currentId, data.open);
  } else if (data.next) {
    const index = Number(data.next);
    updateProgress(currentId, [...new Set([...progressFor(currentId).done, steps[index].key])]);
    go(currentId, index + 1 < steps.length ? index + 2 : "done");
  } else if (data.skip) {
    const inPart = steps.filter((step) => String(step.part) === data.skip);
    updateProgress(currentId, [...new Set([...progressFor(currentId).done, ...inPart.map((step) => step.key)])]);
    const after = steps.indexOf(inPart.at(-1)) + 1;
    go(currentId, after < steps.length ? after + 1 : "done");
  } else if ("all" in data) {
    allOpen = !allOpen;
    refreshFlow(openStep);
  } else if ("restart" in data) {
    updateProgress(currentId, []);
    go(currentId, 1);
  } else if (data.forget) {
    updateProgress(data.forget, []);
    showHome();
    document.getElementById("search").focus();
  } else if ("copy" in data) {
    const code = el.parentElement.querySelector("pre").textContent.trim();
    try {
      await navigator.clipboard.writeText(code);
      el.textContent = t("copied");
      setTimeout(() => {
        el.textContent = t("copy");
      }, 1600);
    } catch {
      getSelection().selectAllChildren(el.parentElement.querySelector("pre"));
    }
  } else if (el.matches("a[href^='#/']")) {
    if (data.pick) {
      picks["What is the problem?"] = data.pick;
      save("cmf-picks", picks);
    }
    // Leaving a step for another page: offer the way back there.
    if (el.closest(".step") && openStep !== "done" && !el.getAttribute("href").startsWith(`#/${currentId}/`) && el.getAttribute("href") !== "#/") {
      save("cmf-return", { id: currentId, step: openStep + 1 });
    }
    if (el.getAttribute("href") === location.hash) {
      event.preventDefault();
      route(true);
    }
  }
});

document.addEventListener("input", async (event) => {
  if (event.target.id === "search") {
    const query = event.target.value;
    await ready;
    if (document.getElementById("search")?.value === query) {
      renderResults(query);
    }
  }
});

document.addEventListener("keydown", (event) => {
  const typing = /^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName || "");
  if (event.key === "/" && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    focusSearch();
  } else if (event.key === "Enter" && document.activeElement?.id === "search") {
    document.querySelector(".result-link")?.click();
  }
});

window.addEventListener("hashchange", () => route(true));

renderChrome();
route(false);
