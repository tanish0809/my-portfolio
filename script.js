/* ==========================================
   TANISH KR. JAISWAL - PORTFOLIO JAVASCRIPT
========================================== */

(function () {
  "use strict";

  /* ==========================================
     HELPERS
  ========================================== */

  const $ = (selector, ctx = document) => ctx.querySelector(selector);
  const $$ = (selector, ctx = document) => Array.from(ctx.querySelectorAll(selector));

  const root = document.documentElement;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  const EMAIL = "2630btech2102@kiet.edu";
  const LINKEDIN = "https://www.linkedin.com/in/tanish-jaiswal-a63400426/";

  const store = {
    get(key, fallback = null) {
      try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : value;
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch (e) {
        /* storage unavailable - ignore */
      }
    }
  };


  /* ---------- Snackbar (small messages) ---------- */

  const snackbar = $("#snackbar");
  let snackTimer;

  function snack(message) {
    snackbar.textContent = message;
    snackbar.classList.add("show");
    clearTimeout(snackTimer);
    snackTimer = setTimeout(() => snackbar.classList.remove("show"), 2600);
  }


  /* ---------- Copy to clipboard ---------- */

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();

      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (err) {
        ok = false;
      }

      area.remove();
      return ok;
    }
  }


  /* ---------- Go to a section ---------- */

  function goTo(id) {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      history.replaceState(null, "", "#home");
      return;
    }

    const target = document.getElementById(id);

    if (target) {
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", "#" + id);
    }
  }


  /* ==========================================
     LAYERS (modals / quick menu) — shared logic
  ========================================== */

  const layerStack = [];
  let lastFocus = null;

  const FOCUSABLE =
    'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';

  function openLayer(layer, focusTarget) {
    lastFocus = document.activeElement;
    layer.hidden = false;
    document.body.classList.add("no-scroll");
    layerStack.push(layer);

    (focusTarget || $(FOCUSABLE, layer) || layer).focus();
  }

  function closeLayer(layer) {
    if (layer.hidden) return;

    layer.hidden = true;

    const index = layerStack.indexOf(layer);
    if (index > -1) layerStack.splice(index, 1);

    if (!layerStack.length) {
      document.body.classList.remove("no-scroll");
    }

    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
  }

  // any element with [data-close] closes its parent layer
  $$(".layer").forEach((layer) => {
    layer.addEventListener("click", (event) => {
      if (event.target.closest("[data-close]")) closeLayer(layer);
    });
  });


  /* ==========================================
     THEME (light / dark)
  ========================================== */

  const themeToggle = $("#themeToggle");
  const themeMeta = $('meta[name="theme-color"]');

  function applyThemeMeta() {
    const isDark = root.getAttribute("data-theme") === "dark";

    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );

    if (themeMeta) themeMeta.setAttribute("content", isDark ? "#0e0d16" : "#f7f2ea");
  }

  function toggleTheme() {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";

    root.setAttribute("data-theme", next);
    store.set("theme", next);
    applyThemeMeta();
  }

  themeToggle.addEventListener("click", toggleTheme);
  applyThemeMeta();


  /* ==========================================
     ACCENT COLOUR PICKER
  ========================================== */

  const ACCENTS = [
    { name: "Violet", hue: 262 },
    { name: "Coral", hue: 10 },
    { name: "Teal", hue: 172 },
    { name: "Blue", hue: 214 }
  ];

  const accentBtn = $("#accentBtn");
  const accentPop = $("#accentPop");

  function currentHue() {
    const value = parseInt(getComputedStyle(root).getPropertyValue("--h"), 10);
    return Number.isNaN(value) ? 262 : value;
  }

  function setAccent(hue, announce) {
    root.style.setProperty("--h", String(hue));
    store.set("accentHue", String(hue));

    $$(".swatch", accentPop).forEach((swatch) => {
      swatch.classList.toggle("active", Number(swatch.dataset.hue) === hue);
    });

    if (announce) {
      const match = ACCENTS.find((a) => a.hue === hue);
      snack("Accent colour: " + (match ? match.name : "custom"));
    }
  }

  ACCENTS.forEach((accent) => {
    const swatch = document.createElement("button");

    swatch.type = "button";
    swatch.className = "swatch";
    swatch.dataset.hue = String(accent.hue);
    swatch.title = accent.name;
    swatch.setAttribute("aria-label", accent.name + " accent");
    swatch.style.background = "hsl(" + accent.hue + " 62% 50%)";

    swatch.addEventListener("click", () => {
      setAccent(accent.hue, true);
      closeAccentPop();
    });

    accentPop.appendChild(swatch);
  });

  function closeAccentPop() {
    accentPop.hidden = true;
    accentBtn.setAttribute("aria-expanded", "false");
  }

  accentBtn.addEventListener("click", (event) => {
    event.stopPropagation();

    const open = accentPop.hidden;
    accentPop.hidden = !open;
    accentBtn.setAttribute("aria-expanded", String(open));
  });

  document.addEventListener("click", (event) => {
    if (!accentPop.hidden && !accentPop.contains(event.target)) closeAccentPop();
  });

  function cycleAccent() {
    const hue = currentHue();
    const index = ACCENTS.findIndex((a) => a.hue === hue);
    const next = ACCENTS[(index + 1) % ACCENTS.length];

    setAccent(next.hue, true);
  }

  setAccent(currentHue(), false);


  /* ==========================================
     MOBILE NAVIGATION
  ========================================== */

  const menuToggle = $("#menuToggle");
  const navLinks = $("#navLinks");

  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menuToggle.textContent = open ? "×" : "☰";
  }

  menuToggle.addEventListener("click", () => {
    setMenu(!navLinks.classList.contains("open"));
  });

  $$("a", navLinks).forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("click", (event) => {
    if (
      navLinks.classList.contains("open") &&
      !navLinks.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      setMenu(false);
    }
  });


  /* ==========================================
     BACK TO HOME / TOP
  ========================================== */

  $$('a[href="#home"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      goTo("home");
    });
  });


  /* ==========================================
     SCROLL EFFECTS
  ========================================== */

  const header = $(".site-header");
  const progressBar = $("#scrollProgress");
  const homeButton = $("#homeButton");
  const ringFg = $("#ringFg");
  const RING_LENGTH = 131.95;

  const sections = $$("main section[id]");
  const navigationLinks = $$(".nav-links a");

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

    progressBar.style.width = ratio * 100 + "%";
    ringFg.style.strokeDashoffset = String(RING_LENGTH * (1 - ratio));

    header.classList.toggle("scrolled", scrollTop > 10);
    homeButton.classList.toggle("show", scrollTop > 500);

    let current = "";

    sections.forEach((section) => {
      if (scrollTop >= section.offsetTop - 170) current = section.id;
    });

    navigationLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();


  /* ==========================================
     REVEAL ON SCROLL
  ========================================== */

  const revealItems = $$(".reveal");

  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }


  /* ==========================================
     GREETING + LIVE CLOCK
  ========================================== */

  (function greeting() {
    const hour = new Date().getHours();
    let emoji = "👋";
    let text = "Welcome to my corner of the internet";

    if (hour < 5) {
      emoji = "🌙";
      text = "Still up? Welcome to my corner of the internet";
    } else if (hour < 12) {
      emoji = "☀️";
      text = "Good morning, welcome to my corner of the internet";
    } else if (hour < 17) {
      emoji = "🌤️";
      text = "Good afternoon, welcome to my corner of the internet";
    } else if (hour < 21) {
      emoji = "🌆";
      text = "Good evening, welcome to my corner of the internet";
    } else {
      emoji = "🌙";
      text = "Good night, welcome to my corner of the internet";
    }

    $("#greetingEmoji").textContent = emoji;
    $("#greetingText").textContent = text;
  })();

  (function clock() {
    const timeEl = $("#localTime");
    const iconEl = $("#clockIcon");

    function tick() {
      const now = new Date();

      timeEl.textContent = now.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      });

      const hour =
        Number(
          new Intl.DateTimeFormat("en-US", {
            timeZone: "Asia/Kolkata",
            hour: "numeric",
            hour12: false
          }).format(now)
        ) % 24;

      iconEl.textContent = hour >= 6 && hour < 18 ? "☀️" : "🌙";
    }

    tick();
    setInterval(tick, 15000);
  })();


  /* ==========================================
     TYPED TEXT
  ========================================== */

  (function typedText() {
    const el = $("#typedText");
    const phrases = ["real solutions.", "smart IoT devices.", "AI experiments.", "useful projects."];

    if (!el) return;

    if (reduceMotion) {
      el.textContent = phrases[0];
      return;
    }

    let phrase = 0;
    let chars = 0;
    let deleting = false;

    function tick() {
      const word = phrases[phrase];

      if (!deleting) {
        chars++;
        el.textContent = word.slice(0, chars);

        if (chars === word.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }

        setTimeout(tick, 75);
      } else {
        chars--;
        el.textContent = word.slice(0, chars);

        if (chars === 0) {
          deleting = false;
          phrase = (phrase + 1) % phrases.length;
          setTimeout(tick, 350);
          return;
        }

        setTimeout(tick, 35);
      }
    }

    tick();
  })();


  /* ==========================================
     ANIMATED COUNTERS
  ========================================== */

  (function counters() {
    const items = $$("[data-count]");

    function animate(el) {
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || "";

      if (reduceMotion) {
        el.textContent = target + suffix;
        return;
      }

      const duration = 1400;
      const start = performance.now();

      function frame(now) {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);

        el.textContent = Math.round(target * eased) + suffix;

        if (t < 1) requestAnimationFrame(frame);
      }

      requestAnimationFrame(frame);
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animate(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.6 }
      );

      items.forEach((item) => observer.observe(item));
    } else {
      items.forEach(animate);
    }
  })();


  /* ==========================================
     POLAROID TILT (mouse parallax)
  ========================================== */

  (function tilt() {
    const area = $("#heroArt");
    const polaroid = $("#polaroid");

    if (!area || !polaroid || reduceMotion || !finePointer) return;

    area.addEventListener("mousemove", (event) => {
      const rect = area.getBoundingClientRect();
      const dx = (event.clientX - rect.left) / rect.width - 0.5;
      const dy = (event.clientY - rect.top) / rect.height - 0.5;

      polaroid.style.setProperty("--ry", (dx * 12).toFixed(2) + "deg");
      polaroid.style.setProperty("--rx", (-dy * 10).toFixed(2) + "deg");
    });

    area.addEventListener("mouseleave", () => {
      polaroid.style.setProperty("--ry", "0deg");
      polaroid.style.setProperty("--rx", "0deg");
    });
  })();


  /* ==========================================
     SKILL TABS
  ========================================== */

  (function skills() {
    const tabs = $$("#skillTabs .tab");
    const cards = $$(".skill-card");

    // show how many skills are in each group
    tabs.forEach((tab) => {
      const group = tab.dataset.skill;
      const total =
        group === "all" ? cards.length : cards.filter((c) => c.dataset.group === group).length;

      const count = document.createElement("span");
      count.className = "count";
      count.textContent = String(total);
      tab.appendChild(count);
    });

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const group = tab.dataset.skill;

        tabs.forEach((t) => t.classList.toggle("active", t === tab));

        cards.forEach((card) => {
          const show = group === "all" || card.dataset.group === group;

          card.classList.toggle("hidden", !show);

          if (show) {
            card.classList.add("visible");
            card.classList.remove("pop");
            void card.offsetWidth; // restart animation
            card.classList.add("pop");
          }
        });
      });
    });
  })();


  /* ==========================================
     PROJECTS: filter, search, details modal
  ========================================== */

  const contactMessage = $("#contactMessage");
  const contactCount = $("#contactCount");

  function updateCounter(field, counter, max) {
    const length = field.value.length;

    counter.textContent = length + "/" + max;
    counter.classList.toggle("near", length > max * 0.9);
  }

  (function projects() {
    const tabs = $$("#projectTabs .tab");
    const cards = $$(".project-card");
    const search = $("#projectSearch");
    const empty = $("#projectEmpty");

    const modal = $("#projectModal");
    const modalIcon = $("#modalIcon");
    const modalType = $("#modalType");
    const modalTitle = $("#modalTitle");
    const modalDesc = $("#modalDesc");
    const modalTags = $("#modalTags");
    const modalAsk = $("#modalAsk");

    let category = "all";
    let query = "";
    let currentTitle = "";

    function applyFilters() {
      let shown = 0;

      cards.forEach((card) => {
        const matchCategory = category === "all" || card.dataset.category === category;
        const matchQuery = !query || card.textContent.toLowerCase().includes(query);
        const show = matchCategory && matchQuery;

        card.classList.toggle("hidden", !show);

        if (show) {
          shown++;
          card.classList.add("visible");
        }
      });

      empty.hidden = shown > 0;
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        category = tab.dataset.filter;
        tabs.forEach((t) => t.classList.toggle("active", t === tab));
        applyFilters();
      });
    });

    search.addEventListener("input", () => {
      query = search.value.trim().toLowerCase();
      applyFilters();
    });

    cards.forEach((card) => {
      $(".details-btn", card).addEventListener("click", () => {
        currentTitle = $("h3", card).textContent.trim();

        modalIcon.textContent = $(".project-icon", card).textContent;
        modalType.textContent = $(".project-type", card).textContent;
        modalTitle.textContent = currentTitle;
        modalDesc.textContent = $("p", card).textContent.trim();

        modalTags.innerHTML = "";
        $$(".project-tags span", card).forEach((tag) => {
          const chip = document.createElement("span");
          chip.textContent = tag.textContent;
          modalTags.appendChild(chip);
        });

        openLayer(modal, $(".modal-close", modal));
      });
    });

    // "Ask me about this" pre-fills the contact form
    modalAsk.addEventListener("click", () => {
      closeLayer(modal);

      contactMessage.value =
        "Hi Tanish, I saw your project “" + currentTitle + "” and I'd love to know more about it.";

      updateCounter(contactMessage, contactCount, 600);
      goTo("contact");

      setTimeout(() => {
        $("#contactName").focus({ preventScroll: true });
      }, 600);
    });
  })();


  /* ==========================================
     CONFETTI
  ========================================== */

  const confettiCanvas = $("#confetti");
  const confettiCtx = confettiCanvas.getContext("2d");
  let confettiParts = [];
  let confettiFrame = null;

  function sizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }

  sizeConfetti();
  window.addEventListener("resize", sizeConfetti);

  function confettiLoop() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    confettiParts = confettiParts.filter((p) => p.life > 0 && p.y < confettiCanvas.height + 30);

    confettiParts.forEach((p) => {
      p.vy += 0.22;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      p.life--;

      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rot);
      confettiCtx.fillStyle = p.color;
      confettiCtx.globalAlpha = Math.min(1, p.life / 40);
      confettiCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      confettiCtx.restore();
    });

    if (confettiParts.length) {
      confettiFrame = requestAnimationFrame(confettiLoop);
    } else {
      confettiFrame = null;
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  function confetti(x, y, count) {
    if (reduceMotion) return;

    const hue = currentHue();
    const colors = [
      "hsl(" + hue + " 80% 62%)",
      "hsl(" + hue + " 90% 80%)",
      "#f3b63f",
      "#ef6b5b",
      "#49b99d",
      "#6aa8f0"
    ];

    const originX = x == null ? window.innerWidth / 2 : x;
    const originY = y == null ? window.innerHeight * 0.4 : y;

    for (let i = 0; i < (count || 120); i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 9;

      confettiParts.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 5,
        size: 6 + Math.random() * 8,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.4,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 90 + Math.random() * 70
      });
    }

    if (!confettiFrame) confettiFrame = requestAnimationFrame(confettiLoop);
  }

  // Konami code easter egg
  (function konami() {
    const code = [
      "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
      "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"
    ];
    let position = 0;

    document.addEventListener("keydown", (event) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;

      if (key === code[position]) {
        position++;

        if (position === code.length) {
          position = 0;
          confetti(null, null, 220);
          snack("🎉 You found the secret! You're officially awesome.");
        }
      } else {
        position = key === code[0] ? 1 : 0;
      }
    });
  })();


  /* ==========================================
     RECOMMENDATIONS (saved on this device)
  ========================================== */

  (function recommendations() {
    const STORAGE_KEY = "portfolioRecommendationsV2";

    const form = $("#recommendationForm");
    const list = $("#recommendationList");
    const nameInput = $("#visitorName");
    const messageInput = $("#visitorMessage");
    const counter = $("#visitorCount");
    const successLayer = $("#successLayer");

    function readSaved() {
      try {
        const data = JSON.parse(store.get(STORAGE_KEY, "[]"));
        return Array.isArray(data) ? data : [];
      } catch (e) {
        return [];
      }
    }

    function writeSaved(items) {
      store.set(STORAGE_KEY, JSON.stringify(items));
    }

    function createNote(item) {
      const note = document.createElement("article");
      note.className = "recommendation-card visible";
      note.dataset.id = item.id;

      const paragraph = document.createElement("p");
      paragraph.textContent = item.message;

      const author = document.createElement("strong");
      author.textContent = item.name ? "— " + item.name : "— Visitor";

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "note-del";
      remove.setAttribute("aria-label", "Delete my recommendation");
      remove.title = "Delete";
      remove.textContent = "×";

      remove.addEventListener("click", () => {
        writeSaved(readSaved().filter((saved) => saved.id !== item.id));
        note.remove();
        snack("Recommendation removed");
      });

      note.append(paragraph, author, remove);

      return note;
    }

    readSaved().forEach((item) => list.appendChild(createNote(item)));

    messageInput.addEventListener("input", () => updateCounter(messageInput, counter, 400));

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = nameInput.value.trim();
      const message = messageInput.value.trim();

      if (message.length < 5) {
        messageInput.focus();
        return;
      }

      const item = { id: String(Date.now()), name, message };

      list.appendChild(createNote(item));
      writeSaved(readSaved().concat(item));

      form.reset();
      updateCounter(messageInput, counter, 400);

      openLayer(successLayer, $("#toastClose"));
      confetti(null, null, 140);
    });
  })();


  /* ==========================================
     CONTACT FORM
  ========================================== */

  (function contact() {
    const form = $("#contactForm");
    const status = $("#contactStatus");
    const nameInput = $("#contactName");
    const emailInput = $("#contactEmail");

    function setStatus(text, type) {
      status.textContent = text;
      status.className = "contact-note" + (type ? " " + type : "");
    }

    function buildBody() {
      return (
        "Name: " + nameInput.value.trim() +
        "\nEmail: " + emailInput.value.trim() +
        "\n\nMessage:\n" + contactMessage.value.trim()
      );
    }

    contactMessage.addEventListener("input", () => updateCounter(contactMessage, contactCount, 600));

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = contactMessage.value.trim();

      if (name.length < 2) {
        setStatus("Please enter a valid name.", "error");
        nameInput.focus();
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setStatus("Please enter a valid email address.", "error");
        emailInput.focus();
        return;
      }

      if (message.length < 10) {
        setStatus("Please enter at least 10 characters in your message.", "error");
        contactMessage.focus();
        return;
      }

      setStatus("Opening your email app… if nothing opens, use “Copy message” and email me directly.", "ok");

      window.location.href =
        "mailto:" + EMAIL +
        "?subject=" + encodeURIComponent("Portfolio Contact Message from " + name) +
        "&body=" + encodeURIComponent(buildBody());
    });

    $("#copyMessage").addEventListener("click", async () => {
      if (contactMessage.value.trim().length < 3) {
        setStatus("Write something first, then I can copy it for you.", "error");
        contactMessage.focus();
        return;
      }

      const ok = await copyText(buildBody());
      snack(ok ? "Message copied to clipboard" : "Couldn't copy — please select the text manually");
    });

    $("#copyEmail").addEventListener("click", async () => {
      const ok = await copyText(EMAIL);
      snack(ok ? "Email address copied ✉️" : "Couldn't copy — " + EMAIL);
    });
  })();


  /* ==========================================
     QUICK MENU (command palette)
  ========================================== */

  (function palette() {
    const layer = $("#palette");
    const input = $("#paletteInput");
    const listEl = $("#paletteList");
    const openBtn = $("#paletteOpen");

    const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    const hint = $("#kbdHint");
    if (hint && isMac) hint.textContent = "⌘ K";

    const commands = [
      { icon: "🏠", label: "Go to Home", hint: "section", run: () => goTo("home") },
      { icon: "👤", label: "Go to About", hint: "section", run: () => goTo("about") },
      { icon: "🛠️", label: "Go to Skills", hint: "section", run: () => goTo("skills") },
      { icon: "🎓", label: "Go to Education", hint: "section", run: () => goTo("education") },
      { icon: "🚀", label: "Go to Projects", hint: "section", run: () => goTo("projects") },
      { icon: "💬", label: "Go to Recommendations", hint: "section", run: () => goTo("recommendations") },
      { icon: "📬", label: "Go to Contact", hint: "section", run: () => goTo("contact") },
      { icon: "🌗", label: "Toggle dark / light mode", hint: "theme", run: toggleTheme },
      { icon: "🎨", label: "Change accent colour", hint: "theme", run: cycleAccent },
      {
        icon: "📋",
        label: "Copy email address",
        hint: "action",
        run: async () => {
          const ok = await copyText(EMAIL);
          snack(ok ? "Email address copied ✉️" : "Couldn't copy — " + EMAIL);
        }
      },
      {
        icon: "✉️",
        label: "Send me an email",
        hint: "action",
        run: () => { window.location.href = "mailto:" + EMAIL; }
      },
      {
        icon: "💼",
        label: "Open LinkedIn",
        hint: "link",
        run: () => window.open(LINKEDIN, "_blank", "noopener")
      },
      { icon: "🎉", label: "Throw some confetti", hint: "fun", run: () => confetti(null, null, 160) },
      { icon: "🖨️", label: "Print / save as PDF", hint: "action", run: () => window.print() }
    ];

    let filtered = commands.slice();
    let active = 0;

    function render() {
      const terms = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);

      filtered = commands.filter((cmd) =>
        terms.every((term) => (cmd.label + " " + cmd.hint).toLowerCase().includes(term))
      );

      active = 0;
      listEl.innerHTML = "";

      if (!filtered.length) {
        const none = document.createElement("li");
        none.className = "none";
        none.textContent = "nothing found — try “projects” or “dark”";
        listEl.appendChild(none);
        return;
      }

      filtered.forEach((cmd, index) => {
        const li = document.createElement("li");
        li.setAttribute("role", "option");
        li.id = "cmd-" + index;
        if (index === 0) li.classList.add("active");

        const icon = document.createElement("span");
        icon.className = "p-icon";
        icon.textContent = cmd.icon;

        const label = document.createElement("span");
        label.textContent = cmd.label;

        const tag = document.createElement("span");
        tag.className = "p-hint";
        tag.textContent = cmd.hint;

        li.append(icon, label, tag);

        li.addEventListener("mousemove", () => setActive(index));
        li.addEventListener("click", () => run(index));

        listEl.appendChild(li);
      });

      input.setAttribute("aria-activedescendant", "cmd-0");
    }

    function setActive(index) {
      const items = $$("li[role='option']", listEl);

      if (!items.length) return;

      active = (index + items.length) % items.length;

      items.forEach((item, i) => item.classList.toggle("active", i === active));
      items[active].scrollIntoView({ block: "nearest" });
      input.setAttribute("aria-activedescendant", "cmd-" + active);
    }

    function run(index) {
      const cmd = filtered[index];

      if (!cmd) return;

      closeLayer(layer);
      setTimeout(cmd.run, 80);
    }

    function open() {
      input.value = "";
      render();
      openLayer(layer, input);
    }

    openBtn.addEventListener("click", open);

    input.addEventListener("input", render);

    input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActive(active + 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActive(active - 1);
      } else if (event.key === "Enter") {
        event.preventDefault();
        run(active);
      }
    });

    // keyboard shortcuts: Ctrl/Cmd + K, or "/" when not typing
    document.addEventListener("keydown", (event) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName) || event.target.isContentEditable;

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        layer.hidden ? open() : closeLayer(layer);
      } else if (event.key === "/" && !typing && layer.hidden && !layerStack.length) {
        event.preventDefault();
        open();
      }
    });
  })();


  /* ==========================================
     GLOBAL KEYS: Escape + focus trap
  ========================================== */

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (layerStack.length) {
        closeLayer(layerStack[layerStack.length - 1]);
      } else if (!accentPop.hidden) {
        closeAccentPop();
        accentBtn.focus();
      } else if (navLinks.classList.contains("open")) {
        setMenu(false);
        menuToggle.focus();
      }
    }

    if (event.key === "Tab" && layerStack.length) {
      const layer = layerStack[layerStack.length - 1];
      const focusable = $$(FOCUSABLE, layer).filter((el) => el.offsetParent !== null);

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });


  /* ==========================================
     AUTOMATIC FOOTER YEAR
  ========================================== */

  $("#year").textContent = new Date().getFullYear();

})();
