/* ==========================================================================
   HARSHIL KUMAR - PORTFOLIO V3 SCRIPT
   Pure Vanilla JS (GitHub Pages Static Ready)
   Theme · Scroll Progress · Active Nav · Typing · Scroll Reveal ·
   Mindset Loop · FinOps Safety Simulator · Experience Filter ·
   Terrakit-IaC Day-0 Planner · Spotlight Cards · Card Tilt · Copy Email
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    initThemeToggle();
    initParticles();
    initScrollProgress();
    initNavbarScroll();
    initActiveNav();
    initMobileNav();
    initTypingEffect();
    initScrollReveal();
    initMindsetConsole();
    initFinopsSimulator();
    initExperienceFilter();
    initTerrakitPlanner();
    initSkillsInspector();
    initTimelineFill();
    initCursorGlow();
    initSpotlightCards();
    initCardTilt();
    initWalkthroughHighlight();
    initCopyEmail();
    initWalkthroughMailButton();
    initFooterYear();
  }

  /* ------------------------------------------------------------------------
     THEME TOGGLE
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;

    function reflectState() {
      const isDark = document.documentElement.classList.contains("dark");
      btn.setAttribute("aria-pressed", String(!isDark));
    }
    reflectState();

    btn.addEventListener("click", () => {
      const isDark = document.documentElement.classList.toggle("dark");
      localStorage.setItem("theme", isDark ? "dark" : "light");
      reflectState();
    });
  }

  /* ------------------------------------------------------------------------
     MINIMAL AMBIENT PARTICLE FIELD (ZERO-DEPENDENCY CANVAS)
     ------------------------------------------------------------------------ */
  function initParticles() {
    const canvas = document.getElementById("bgParticles");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rafId = null;
    const pointer = { x: -9999, y: -9999, active: false };

    function createParticles() {
      const area = width * height;
      const count = Math.max(22, Math.min(64, Math.round(area / 26000)));
      particles = Array.from({ length: count }, (_, idx) => {
        const speed = 0.14 + Math.random() * 0.22;
        const angle = Math.random() * Math.PI * 2;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.15 + Math.random() * 1.15,
          isEmerald: idx % 3 === 0,
          phase: Math.random() * Math.PI * 2,
          twinkle: 0.006 + Math.random() * 0.01
        };
      });
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
      if (prefersReducedMotion) drawFrame(false);
    }

    function drawFrame(advance) {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");
      const cyanRgb = isDark ? "56, 189, 248" : "14, 165, 233";
      const emeraldRgb = isDark ? "34, 197, 94" : "16, 185, 129";
      const linkDist = width < 640 ? 95 : 130;
      const linkDistSq = linkDist * linkDist;
      const maxLinkAlpha = isDark ? 0.11 : 0.09;
      const baseDotAlpha = isDark ? 0.34 : 0.28;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (advance) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += p.twinkle;

          if (p.x < -12) p.x = width + 12;
          else if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          else if (p.y > height + 12) p.y = -12;
        }

        const rgb = p.isEmerald ? emeraldRgb : cyanRgb;
        const alpha = baseDotAlpha + Math.sin(p.phase) * 0.14;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const strength = 1 - Math.sqrt(dSq) / linkDist;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${cyanRgb}, ${(strength * maxLinkAlpha).toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dSq = dx * dx + dy * dy;
          const pointerRange = 145;
          if (dSq < pointerRange * pointerRange) {
            const strength = 1 - Math.sqrt(dSq) / pointerRange;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${emeraldRgb}, ${(strength * (isDark ? 0.16 : 0.12)).toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    }

    function loop() {
      drawFrame(true);
      rafId = requestAnimationFrame(loop);
    }

    resize();

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 160);
    });

    if (!window.matchMedia("(hover: none)").matches) {
      window.addEventListener("mousemove", (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      }, { passive: true });
      document.addEventListener("mouseleave", () => {
        pointer.active = false;
      });
    }

    if (prefersReducedMotion) {
      const themeBtn = document.getElementById("themeToggle");
      if (themeBtn) themeBtn.addEventListener("click", () => setTimeout(() => drawFrame(false), 0));
      return;
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      } else if (!rafId) {
        loop();
      }
    });

    loop();
  }

  /* ------------------------------------------------------------------------
     SCROLL PROGRESS BAR
     ------------------------------------------------------------------------ */
  function initScrollProgress() {
    const bar = document.getElementById("scrollProgress");
    if (!bar) return;

    function update() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(Math.max((scrollTop / docHeight) * 100, 0), 100) : 0;
      bar.style.width = `${pct}%`;
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }

  /* ------------------------------------------------------------------------
     NAVBAR SCROLL & ACTIVE SECTION HIGHLIGHT
     ------------------------------------------------------------------------ */
  function initNavbarScroll() {
    const navbar = document.getElementById("navbar");
    if (!navbar) return;

    function update() {
      navbar.classList.toggle("is-scrolled", window.scrollY > 36);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function initActiveNav() {
    const links = Array.from(document.querySelectorAll('.nav-link[href^="#"], .nav-index__item[href^="#"]'));
    if (!links.length || !("IntersectionObserver" in window)) return;

    const map = new Map();
    links.forEach((link) => {
      const id = link.getAttribute("href").slice(1);
      const sec = document.getElementById(id);
      if (sec) map.set(sec, link);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((l) => l.classList.remove("is-active"));
            const activeLink = map.get(entry.target);
            if (activeLink) activeLink.classList.add("is-active");
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    map.forEach((_, sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     MOBILE NAV
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const toggle = document.getElementById("navToggle");
    const menu = document.getElementById("navMenu");
    const icon = document.getElementById("navToggleIcon");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      if (icon) icon.querySelector("use").setAttribute("href", isOpen ? "#i-x" : "#i-menu");
    });

    menu.querySelectorAll(".nav-link, .nav-index__item").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        if (icon) icon.querySelector("use").setAttribute("href", "#i-menu");
      });
    });

    const navIndex = document.getElementById("navIndex");
    const navIndexBtn = document.getElementById("navIndexBtn");
    if (navIndex && navIndexBtn) {
      function closeIndex() {
        navIndex.classList.remove("is-open");
        navIndexBtn.setAttribute("aria-expanded", "false");
      }

      navIndexBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = navIndex.classList.toggle("is-open");
        navIndexBtn.setAttribute("aria-expanded", String(isOpen));
      });

      navIndex.querySelectorAll(".nav-index__item").forEach((item) => {
        item.addEventListener("click", closeIndex);
      });

      document.addEventListener("click", (e) => {
        if (!navIndex.contains(e.target)) closeIndex();
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeIndex();
      });
    }
  }

  /* ------------------------------------------------------------------------
     TYPING EFFECT
     ------------------------------------------------------------------------ */
  function initTypingEffect() {
    const el = document.getElementById("typedRole");
    if (!el) return;

    const roles = [
      "Cloud Infrastructure & Platform Engineering",
      "Applied AI & Deterministic Guardrails",
      "SRE Telemetry & DevSecOps Automation",
      "Customer-Oriented Technical Problem Solving",
    ];

    if (prefersReducedMotion) {
      el.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function tick() {
      const current = roles[roleIndex];
      if (!isDeleting) {
        charIndex++;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          isDeleting = true;
          setTimeout(tick, 1700);
          return;
        }
        setTimeout(tick, 48);
      } else {
        charIndex--;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 24);
      }
    }
    tick();
  }

  /* ------------------------------------------------------------------------
     SCROLL REVEAL
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -45px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE MINDSET CONSOLE - ROTATING 4-SLICE SVG DONUT WHEEL
     ------------------------------------------------------------------------ */
  function initMindsetConsole() {
    const rotor = document.getElementById("donutRotor");
    const slices = Array.from(document.querySelectorAll(".donut-slice"));
    const consoleBox = document.querySelector(".mindset-section");
    if (!rotor || !slices.length || !consoleBox) return;

    const readout = document.getElementById("mindsetReadout");
    const hubTitle = document.getElementById("donutHubTitle");
    const hubTag = document.getElementById("donutHubTag");
    const badgeEl = document.getElementById("mindsetPhaseBadge");
    const ctxEl = document.getElementById("mindsetContext");
    const headEl = document.getElementById("mindsetHeadline");
    const descEl = document.getElementById("mindsetDesc");
    const exEl = document.getElementById("mindsetExample");

    const labelCoords = [
      [180, 60],
      [300, 180],
      [180, 300],
      [60, 180],
    ];

    const phases = [
      {
        step: "01",
        short: "Notice",
        tag: "Friction",
        badge: "Phase 01 · Friction",
        context: "Applied in: FinOps & Terrakit-IaC",
        headline: "Spot what is repetitive, fragile, or quietly ignored",
        desc: "Operational issues often point to structural gaps. Whether it is cloud cost alerts nobody trusts or multi-cloud Terraform variables drifting across tiers, I look for the underlying reason engineers hesitate.",
        example: "After manually reclaiming $13,400+ on Azure, I noticed static tools flag low CPU without checking if a service is in a crash loop."
      },
      {
        step: "02",
        short: "Constraint",
        tag: "First Principles",
        badge: "Phase 02 · First Principles",
        context: "Applied in: Azentio Hackathon & SRE RCA",
        headline: "Understand the real domain constraint before writing code",
        desc: "Generating code quickly makes it easy to build the wrong thing faster. I map actual customer constraints, failure modes, and domain rules before committing to an implementation.",
        example: "At the Azentio Hackathon, I researched Islamic banking compliance rules beyond the prompt and integrated Islamic Finance Awareness into the reporting model."
      },
      {
        step: "03",
        short: "Guardrails",
        tag: "Determinism",
        badge: "Phase 03 · Determinism",
        context: "Applied in: FinOps Control Plane & Terrakit-IaC",
        headline: "Separate AI reasoning from deterministic math and policy",
        desc: "LLMs are great at interpreting intent and reading logs, but terrible at financial arithmetic or enforcing security invariants. I put deterministic code and hard policy gates in charge of decisions.",
        example: "In FinOps, fixed-point Decimal engines handle every dollar and an independent SRE gate holds veto power. In Terrakit-IaC, a Python solver enforces budget and posture rules."
      },
      {
        step: "04",
        short: "Question",
        tag: "Proof & Safety",
        badge: "Phase 04 · Proof & Safety",
        context: "Applied in: Production Guardrails",
        headline: "Question failure cases until the system fails closed",
        desc: "What happens when telemetry times out, a rollback is needed, or a budget cannot support enterprise hardening? A trustworthy system blocks safely instead of silently guessing.",
        example: "If an Azure Monitor check returns 403 or times out, the FinOps gate outputs Inconclusive, never a silent pass. Terrakit-IaC vetoes infeasible security/budget combinations."
      }
    ];

    let active = 0;
    let rotationDeg = 0;
    let timer = null;
    let paused = false;
    let visible = false;

    function render(targetIdx, stepDirection) {
      if (typeof stepDirection === "number") {
        rotationDeg += stepDirection;
      } else {
        // Compute shortest angular path to bring targetIdx to 12 o'clock (-targetIdx * 90)
        const currentMod = ((rotationDeg % 360) + 360) % 360;
        const desiredMod = (((-targetIdx * 90) % 360) + 360) % 360;
        let delta = desiredMod - currentMod;
        if (delta > 180) delta -= 360;
        if (delta < -180) delta += 360;
        rotationDeg += delta;
      }

      active = targetIdx;
      const p = phases[active];

      rotor.style.transform = `rotate(${rotationDeg}deg)`;

      slices.forEach((slice, i) => {
        const isCurrent = i === active;
        slice.classList.toggle("is-active", isCurrent);
        slice.setAttribute("aria-selected", String(isCurrent));
        const lbl = slice.querySelector(".donut-slice__label");
        if (lbl) {
          const [x, y] = labelCoords[i];
          lbl.setAttribute("transform", `translate(${x}, ${y}) rotate(${-rotationDeg})`);
        }
      });

      if (hubTitle) hubTitle.textContent = p.short;
      if (hubTag) hubTag.textContent = p.tag;

      if (readout) readout.classList.add("is-switching");
      setTimeout(() => {
        if (badgeEl) badgeEl.textContent = p.badge;
        if (ctxEl) ctxEl.textContent = p.context;
        if (headEl) headEl.textContent = p.headline;
        if (descEl) descEl.textContent = p.desc;
        if (exEl) exEl.textContent = p.example;
        if (readout) readout.classList.remove("is-switching");
      }, 140);
    }

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }
    function start() {
      if (prefersReducedMotion || timer || paused || !visible) return;
      timer = setInterval(() => {
        const next = (active + 1) % phases.length;
        render(next, -90);
      }, 3800);
    }

    slices.forEach((slice, i) => {
      slice.addEventListener("click", () => {
        paused = true;
        stop();
        render(i);
      });
      slice.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          paused = true;
          stop();
          render(i);
        }
      });
    });

    consoleBox.addEventListener("mouseenter", () => { paused = true; stop(); });
    consoleBox.addEventListener("mouseleave", () => { paused = false; start(); });

    render(0, 0);

    if (!prefersReducedMotion && "IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        if (visible) start(); else stop();
      }, { threshold: 0.2 }).observe(consoleBox);
    }
  }

  /* ------------------------------------------------------------------------
     FINOPS INTERACTIVE SAFETY GATE SIMULATOR
     ------------------------------------------------------------------------ */
  function initFinopsSimulator() {
    const tabs = Array.from(document.querySelectorAll("[data-finops-case]"));
    if (!tabs.length) return;

    const s1 = document.getElementById("fpStep1");
    const s2 = document.getElementById("fpStep2");
    const s3 = document.getElementById("fpStep3");
    const s4 = document.getElementById("fpStep4");
    const s5 = document.getElementById("fpStep5");
    const gateNode = document.getElementById("fpGateNode");
    const execNode = document.getElementById("fpExecNode");
    const auditNode = document.getElementById("fpAuditNode");
    const pill = document.getElementById("fpVerdictPill");
    const text = document.getElementById("fpVerdictText");

    const scenarios = {
      safe: {
        steps: ["P95 CPU 9% · RAM 31%", "NUMERIC(24,9) · -$312/mo", "0 OOMs · SLO 99.98%", "PR + Inverse Rollback", "Simulated ($0.00 var)"],
        classes: ["is-pass", "is-pass", "is-pass"],
        pillText: "APPROVED · A2 GITOPS PR",
        pillClass: "verdict-pill verdict-pill--approve",
        verdict: "Synthetic scenario: steady low utilization across 14 days with zero exception spikes and healthy memory headroom. Deterministic Decimal engine prices the step-down; CI runs preflight, canary, and inverse rollback protection."
      },
      crash: {
        steps: ["P95 CPU 6% · RAM 84%", "NUMERIC(24,9) · -$480/mo", "VETO · 47 OOMKills/hr", "Blocked Before PR", "Recorded: Block/NoChange"],
        classes: ["is-veto", "is-halted", "is-halted"],
        pillText: "VETOED · SRE SAFETY BLOCK",
        pillClass: "verdict-pill verdict-pill--veto",
        verdict: "Static cost tools saw 6% CPU and flagged a $480/mo saving. The independent SRE Safety Gate ran JIT exception-log triage, caught active OOM crash loops, and hard-vetoed the recommendation to prevent a production outage."
      },
      blind: {
        steps: ["P95 CPU 12% · RAM N/A", "NUMERIC(24,9) · -$190/mo", "403 / Timeout on Logs", "Halted (Fail-Closed)", "Outcome: Inconclusive"],
        classes: ["is-warn", "is-halted", "is-halted"],
        pillText: "FAIL-CLOSED · INCONCLUSIVE",
        pillClass: "verdict-pill verdict-pill--warn",
        verdict: "Guest memory telemetry is missing and the log query returned 403. Rather than silently passing with partial evidence, the control plane fails closed and marks the decision Inconclusive until observability is restored."
      }
    };

    function applyCase(key) {
      const sc = scenarios[key];
      if (!sc) return;
      tabs.forEach((t) => {
        const active = t.getAttribute("data-finops-case") === key;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      s1.textContent = sc.steps[0];
      s2.textContent = sc.steps[1];
      s3.textContent = sc.steps[2];
      s4.textContent = sc.steps[3];
      s5.textContent = sc.steps[4];

      gateNode.className = `pipe-node ${sc.classes[0]}`;
      execNode.className = `pipe-node ${sc.classes[1]}`;
      auditNode.className = `pipe-node ${sc.classes[2]}`;

      pill.textContent = sc.pillText;
      pill.className = sc.pillClass;
      text.textContent = sc.verdict;
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => applyCase(tab.getAttribute("data-finops-case")));
    });
  }

  /* ------------------------------------------------------------------------
     EXPERIENCE DOMAIN FILTER (COSTRATEGIX)
     ------------------------------------------------------------------------ */
  function initExperienceFilter() {
    const btns = Array.from(document.querySelectorAll("[data-exp-filter]"));
    const blocks = Array.from(document.querySelectorAll("[data-exp-group]"));
    if (!btns.length || !blocks.length) return;

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-exp-filter");
        btns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        blocks.forEach((blk) => {
          const match = filter === "all" || blk.getAttribute("data-exp-group") === filter;
          blk.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     TERRAKIT INTERACTIVE DAY-0 PLANNER SIMULATOR
     ------------------------------------------------------------------------ */
  function initTerrakitPlanner() {
    const groups = document.querySelectorAll("[data-tk-group]");
    if (!groups.length) return;

    const state = { cloud: "azure", posture: "public_rapid", budget: "150" };

    const cliCmd = document.getElementById("tkCliCmd");
    const statusPill = document.getElementById("tkStatusPill");
    const estCost = document.getElementById("tkEstCost");
    const rationale = document.getElementById("tkRationale");
    const fe = document.getElementById("tkFrontend");
    const be = document.getElementById("tkBackend");
    const db = document.getElementById("tkDatabase");
    const gr = document.getElementById("tkGuardrails");
    const jsonOut = document.getElementById("tkJsonOut");

    const catalog = {
      azure: {
        public_rapid: {
          150: { feasible: true, cost: 118, fe: "Azure Static Web Apps", be: "App Service B1 (Linux)", db: "PostgreSQL Flex B1ms", gr: "OIDC + Key Vault + HTTPS", note: "Selected lean Azure topology within the $150/mo cap. Private endpoints omitted per public_rapid posture; Managed Identity and Key Vault secrets remain enforced." },
          550: { feasible: true, cost: 285, fe: "Azure Static Web Apps (Std)", be: "App Service P1v3 (2 inst)", db: "PostgreSQL Flex D2s_v3", gr: "OIDC + Key Vault + Autoscale", note: "Balanced public Azure stack with zone-ready compute and managed Postgres headroom, staying well under the $550/mo ceiling." }
        },
        enterprise_hardened: {
          150: { feasible: false, minCost: 390, fe: "Private Storage + Front Door", be: "App Service P1v3 (VNet)", db: "PostgreSQL Flex Private DNS", gr: "Private Endpoints + WAF + KMS", note: "CONSTRAINT VETO: enterprise_hardened on Azure requires VNet integration, Private Endpoints, and WAF (minimum ~$390/mo). Terrakit-IaC refuses to silently drop security controls; raise budget or switch to public_rapid." },
          550: { feasible: true, cost: 465, fe: "Azure Front Door + WAF", be: "App Service P1v3 (VNet Int)", db: "PostgreSQL Flex + Private EP", gr: "Zero-Trust VNet + Managed ID + WAF", note: "Hardened zero-trust Azure topology validated within the $550/mo budget. All data paths isolated behind Private Endpoints with zero plaintext credentials." }
        }
      },
      aws: {
        public_rapid: {
          150: { feasible: true, cost: 112, fe: "CloudFront + S3 Origin", be: "AWS App Runner (1 vCPU)", db: "RDS Postgres db.t4g.micro", gr: "IAM OIDC + Secrets Manager", note: "Lean AWS rapid stack under $150/mo using serverless App Runner and burstable RDS, with zero idle NAT Gateway burn." },
          550: { feasible: true, cost: 298, fe: "CloudFront + S3 Origin", be: "ECS Fargate (2 tasks)", db: "RDS Postgres db.t4g.medium", gr: "IAM OIDC + ALB + Secrets Mgr", note: "Production-ready public AWS stack with ECS Fargate task redundancy and managed RDS within the $550/mo cap." }
        },
        enterprise_hardened: {
          150: { feasible: false, minCost: 410, fe: "CloudFront + AWS WAF", be: "Private ECS Fargate + NAT", db: "Multi-AZ RDS (Private Subnet)", gr: "Private VPC + WAF + KMS CMK", note: "CONSTRAINT VETO: enterprise_hardened on AWS requires private subnets, VPC endpoints/NAT, and WAF (minimum ~$410/mo). Terrakit-IaC blocks insecure silent downgrades and reports the closest valid tier." },
          550: { feasible: true, cost: 488, fe: "CloudFront + AWS WAF", be: "ECS Fargate (Private Subnets)", db: "RDS Postgres Multi-AZ + KMS", gr: "Private VPC + WAF + IAM OIDC", note: "Hardened AWS topology validated under $550/mo with private subnets, KMS encryption, WAF edge protection, and short-lived OIDC credentials." }
        }
      },
      gcp: {
        public_rapid: {
          150: { feasible: true, cost: 105, fe: "Cloud Storage + Cloud CDN", be: "Cloud Run (scale-to-zero)", db: "Cloud SQL db-f1-micro", gr: "Workload Identity + Secret Mgr", note: "Ultra-lean GCP stack under $150/mo leveraging Cloud Run scale-to-zero and Workload Identity Federation." },
          550: { feasible: true, cost: 274, fe: "Cloud CDN + LB", be: "Cloud Run (min-instances=2)", db: "Cloud SQL db-custom-2-4096", gr: "Workload Identity + Secret Mgr", note: "Warm-instance GCP topology with predictable latency and managed Cloud SQL comfortably under $550/mo." }
        },
        enterprise_hardened: {
          150: { feasible: false, minCost: 375, fe: "Global LB + Cloud Armor", be: "Cloud Run (Private VPC)", db: "Cloud SQL Private IP + HA", gr: "VPC SC + Cloud Armor + CMEK", note: "CONSTRAINT VETO: enterprise_hardened on GCP requires Private Service Connect, Cloud Armor WAF, and HA Cloud SQL (minimum ~$375/mo). Increase budget or relax posture explicitly." },
          550: { feasible: true, cost: 452, fe: "Global LB + Cloud Armor WAF", be: "Cloud Run (Direct VPC Egress)", db: "Cloud SQL Regional HA (Private)", gr: "Private IP + Cloud Armor + CMEK", note: "Enterprise-hardened GCP architecture validated under $550/mo with Private IP networking, Cloud Armor, and CMEK encryption." }
        }
      }
    };

    function render() {
      const plan = catalog[state.cloud][state.posture][state.budget];
      const avail = state.budget === "150" ? "dev_lean" : "prod_ha";

      cliCmd.textContent = `terrakit-iac plan --cloud ${state.cloud} --posture ${state.posture} --budget ${state.budget} --availability ${avail}`;
      fe.textContent = plan.fe;
      be.textContent = plan.be;
      db.textContent = plan.db;
      gr.textContent = plan.gr;
      rationale.textContent = plan.note;

      if (plan.feasible) {
        statusPill.textContent = "PLAN FEASIBLE · VALIDATED";
        statusPill.className = "verdict-pill verdict-pill--approve";
        estCost.textContent = `Est. $${plan.cost} / mo`;
        estCost.style.color = "var(--accent-emerald-text)";
        jsonOut.textContent = JSON.stringify({
          cloud: state.cloud,
          posture: state.posture,
          availability: avail,
          private_endpoints: state.posture === "enterprise_hardened",
          waf_enabled: state.posture === "enterprise_hardened",
          estimated_monthly_usd: plan.cost,
          status: "ready_for_tofu_apply"
        }, null, 2);
      } else {
        statusPill.textContent = "INFEASIBLE · CONSTRAINT VETO";
        statusPill.className = "verdict-pill verdict-pill--veto";
        estCost.textContent = `Min. $${plan.minCost} / mo`;
        estCost.style.color = "var(--accent-red)";
        jsonOut.textContent = JSON.stringify({
          status: "vetoed_infeasible_budget",
          requested_budget_usd: Number(state.budget),
          minimum_required_usd: plan.minCost,
          posture: state.posture,
          closest_tradeoffs: [
            `Raise budget to >= $${plan.minCost}/mo`,
            "Switch posture to public_rapid for dev_lean"
          ]
        }, null, 2);
      }
    }

    groups.forEach((group) => {
      const key = group.getAttribute("data-tk-group");
      group.querySelectorAll(".seg-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          state[key] = btn.getAttribute("data-tk-val");
          group.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
          render();
        });
      });
    });

    render();
  }

  /* ------------------------------------------------------------------------
     TIMELINE SCROLL FILL
     ------------------------------------------------------------------------ */
  function initTimelineFill() {
    const timeline = document.querySelector(".timeline");
    const fill = document.getElementById("timelineFill");
    if (!timeline || !fill) return;

    function update() {
      const rect = timeline.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const total = rect.height + viewportH;
      const traveled = viewportH - rect.top;
      const progress = Math.min(Math.max(traveled / total, 0), 1);
      fill.style.height = `${progress * 100}%`;
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }

  /* ------------------------------------------------------------------------
     CURSOR GLOW & SPOTLIGHT CARDS
     ------------------------------------------------------------------------ */
  function initCursorGlow() {
    const glow = document.getElementById("cursorGlow");
    if (!glow || prefersReducedMotion || window.matchMedia("(hover: none)").matches) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;

    window.addEventListener("mousemove", (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    }, { passive: true });

    function animate() {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      glow.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }

  function initSpotlightCards() {
    if (prefersReducedMotion || window.matchMedia("(hover: none)").matches) return;

    document.querySelectorAll("[data-spotlight]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }, { passive: true });
    });
  }

  /* ------------------------------------------------------------------------
     CARD TILT (PROJECT CARDS)
     ------------------------------------------------------------------------ */
  function initCardTilt() {
    if (prefersReducedMotion || window.matchMedia("(hover: none)").matches) return;

    const MAX_TILT = 4.5;
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.style.transformStyle = "preserve-3d";
      card.style.willChange = "transform";

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-3px) perspective(720px) rotateX(${(-py * MAX_TILT).toFixed(2)}deg) rotateY(${(px * MAX_TILT).toFixed(2)}deg)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     WALKTHROUGH CTA HIGHLIGHT
     ------------------------------------------------------------------------ */
  function initWalkthroughHighlight() {
    const btn = document.getElementById("requestDemoBtn");
    const card = document.getElementById("walkthroughRow") || document.getElementById("walkthroughCard");
    if (!btn || !card) return;

    btn.addEventListener("click", () => {
      card.classList.add("is-highlighted");
      setTimeout(() => card.classList.remove("is-highlighted"), 2600);
    });
  }

  /* ------------------------------------------------------------------------
     COPY EMAIL
     ------------------------------------------------------------------------ */
  function initCopyEmail() {
    const btn = document.getElementById("copyEmailBtn");
    if (!btn) return;

    btn.addEventListener("click", async (e) => {
      e.preventDefault();
      const email = btn.getAttribute("data-email");
      const label = btn.querySelector(".copy-btn__label");

      try {
        await navigator.clipboard.writeText(email);
      } catch (err) {
        const temp = document.createElement("textarea");
        temp.value = email;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }

      btn.classList.add("is-copied");
      if (label) label.textContent = "Copied";
      setTimeout(() => {
        btn.classList.remove("is-copied");
        if (label) label.textContent = "Copy";
      }, 1800);
    });
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE SKILLS STACK FILTER & TELEMETRY INSPECTOR
     ------------------------------------------------------------------------ */
  function initSkillsInspector() {
    const filterBtns = Array.from(document.querySelectorAll("[data-skill-filter]"));
    const layers = Array.from(document.querySelectorAll("[data-skill-group]"));
    const pills = Array.from(document.querySelectorAll(".skill-layer .pill"));
    const tagEl = document.getElementById("skillInspTag");
    const textEl = document.getElementById("skillInspText");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-skill-filter");
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        layers.forEach((layer) => {
          const match = filter === "all" || layer.getAttribute("data-skill-group") === filter;
          layer.classList.toggle("is-hidden", !match);
        });
      });
    });

    function inspectPill(pill) {
      pills.forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      if (tagEl) tagEl.textContent = pill.textContent.trim();
      if (textEl) textEl.textContent = pill.getAttribute("data-usage") || "";
    }

    pills.forEach((pill) => {
      pill.addEventListener("mouseenter", () => inspectPill(pill));
      pill.addEventListener("click", () => inspectPill(pill));
      pill.addEventListener("focus", () => inspectPill(pill));
    });
  }

  /* ------------------------------------------------------------------------
     WALKTHROUGH EMAIL BUTTON - COPIES EMAIL + TRIGGERS MAIL CLIENT
     ------------------------------------------------------------------------ */
  function initWalkthroughMailButton() {
    const btn = document.getElementById("walkthroughMailBtn");
    if (!btn) return;

    let resetTimer = null;

    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email") || "harshilkumarpindikuru@gmail.com";
      const label = btn.querySelector(".walkthrough-btn__label");
      const iconUse = btn.querySelector("#walkthroughBtnIcon use");

      try {
        await navigator.clipboard.writeText(email);
      } catch (err) {
        const temp = document.createElement("textarea");
        temp.value = email;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }

      if (resetTimer) clearTimeout(resetTimer);
      if (iconUse) iconUse.setAttribute("href", "#i-checks");
      if (label) label.textContent = "Email Copied";

      resetTimer = setTimeout(() => {
        if (iconUse) iconUse.setAttribute("href", "#i-mail");
        if (label) label.textContent = "Request Walkthrough via Email";
      }, 2600);
    });
  }

  /* ------------------------------------------------------------------------
     FOOTER YEAR
     ------------------------------------------------------------------------ */
  function initFooterYear() {
    const el = document.getElementById("footerYear");
    if (el) el.textContent = new Date().getFullYear();
  }
})();
