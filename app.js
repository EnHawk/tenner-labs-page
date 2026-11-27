(() => {
  "use strict";

  document.documentElement.classList.add("js-ready");

  const projects = [
    {
      id: "800v-sic",
      title: "800V Battery Packs & SiC Power Semiconductors",
      categories: ["automotive", "electronics", "clean-energy"],
      tags: ["Automotive", "Electronics", "800V SiC"],
      stage: "Production Ready",
      metric: "98.7% Peak Efficiency",
      image: "assets/images/project-800v-sic.jpg",
      imageAlt: "800V EV battery pack module and silicon carbide power semiconductor inverter",
      summary:
        "Dual-side cooled silicon carbide (SiC) MOSFET inverter paired with a structural 800V cell-to-pack battery architecture for ultra-fast charging.",
      specs: ["98.7% Inverter Efficiency", "10–80% Charge in 14 min", "-38% Switching Loss"],
      challenge:
        "High-voltage EV drivetrains face severe thermal bottlenecks and switching ringing at 800V+ DC buses, limiting sustained track and towing performance.",
      architecture:
        "Custom silver-sintered SiC half-bridge power modules, low-inductance laminated copper busbars, and an isolated BMS monitoring 216 series cells with active thermal balancing.",
      impact:
        "Cut inverter volume by 28%, reduced switching losses by 38% over silicon IGBTs, and enabled repeatable 350 kW+ fast-charging profiles."
    },
    {
      id: "ai-mcu",
      title: "AI-Integrated Autonomous Automotive MCU & Microchips",
      categories: ["automotive", "electronics", "robotics"],
      tags: ["Automotive", "Electronics", "AI Silicon"],
      stage: "SIL / Track Validated",
      metric: "< 4.2 ms Loop Latency",
      image: "assets/images/project-ai-mcu.jpg",
      imageAlt: "Custom automotive AI controller MCU microchip on multilayer black PCB",
      summary:
        "Heterogeneous lockstep automotive MCU and custom neural-accelerator microchip executing real-time sensor fusion and trajectory control at the edge.",
      specs: ["ASIL-D Lockstep Cores", "32 TOPS Edge NPU", "10G TSN Ethernet"],
      challenge:
        "Centralizing camera, 4D radar, and LiDAR inference without sacrificing deterministic ASIL-D braking and steering deadlines.",
      architecture:
        "Custom 7nm-class automotive SoC combining dual-core lockstep safety islands with quantized INT8 NPU tiles on a 12-layer blind-via PCB with deterministic TSN networking.",
      impact:
        "Achieved sub-4.2 ms end-to-end perception-to-actuation latency while consuming 42% less power than discrete GPU compute modules."
    },
    {
      id: "solar-ev",
      title: "Integrated Solar Panel Vehicle Design",
      categories: ["automotive", "clean-energy"],
      tags: ["Automotive", "Solar PV", "Aerodynamics"],
      stage: "Prototype Fleet",
      metric: "+42 km/day Solar Gain",
      image: "assets/images/project-solar-ev.jpg",
      imageAlt: "Aerodynamic electric vehicle with integrated curved solar photovoltaic body panels",
      summary:
        "Compound-curved monocrystalline IBC solar skin laminated directly into vehicle roof and hood panels with distributed micro-MPPT step-up converters.",
      specs: ["24.1% Cell Efficiency", "42 km/day Peak Yield", "IP68 Hail-Rated Glass"],
      challenge:
        "Flat rigid solar panels ruin vehicle aerodynamics, while partial shading across curved body surfaces collapses string output.",
      architecture:
        "12-zone shingled interdigitated back-contact (IBC) photovoltaic laminate bonded to composite panels, feeding high-frequency GaN boost converters tied directly into the 800V pack.",
      impact:
        "Recovers up to 42 km of daily range from ambient sunlight and eliminates auxiliary 12V battery drain during extended parking."
    },
    {
      id: "protection-systems",
      title: "Enhanced Protection Systems & Solid-State eFuses",
      categories: ["automotive", "electronics", "robotics"],
      tags: ["Electronics", "Safety", "Robotics"],
      stage: "HIL Validated",
      metric: "< 1.5 µs Fault Trip",
      image: "assets/images/project-protection.jpg",
      imageAlt: "Solid-state high-voltage eFuse protection module beside a robotic assembly arm",
      summary:
        "Sub-microsecond solid-state HV eFuse, predictive arc-fault detection, and redundant collision interlocks safeguarding human-robot and EV high-voltage environments.",
      specs: ["< 1.5 µs Trip Time", "1200V Isolation", "Zero-Arc Solid State"],
      challenge:
        "Mechanical pyro-fuses are single-use and slow to coordinate against short-circuit energy in next-gen 800V vehicles and high-torque industrial robots.",
      architecture:
        "Back-to-back SiC solid-state switches paired with real-time di/dt current sensing, hardware-isolated gate supervisors, and AI anomaly pre-warning telemetry.",
      impact:
        "Isolated multi-kiloamp faults 500x faster than mechanical contactors while allowing resettable diagnostics and zero contact wear."
    },
    {
      id: "hydrogen-powertrain",
      title: "700-Bar Hydrogen Fuel-Cell Hybrid Powertrain",
      categories: ["automotive", "clean-energy"],
      tags: ["Hydrogen H₂", "Automotive", "800V Buffer"],
      stage: "Field Pilot",
      metric: "850 km Fleet Range",
      image: "assets/images/project-hydrogen.jpg",
      imageAlt: "Hydrogen fuel-cell vehicle chassis with twin 700-bar storage tanks and PEM stack",
      summary:
        "Integrated hydrogen propulsion combining dual Type-IV 700-bar tanks, a compact PEM fuel-cell stack, and an 800V SiC regenerative buffer pack.",
      specs: ["15 min Refuel", "850 km Range", "-30°C Cold Start"],
      challenge:
        "Heavy commercial vehicles cannot afford multi-hour battery charging downtime or massive battery weight penalties on long corridors.",
      architecture:
        "Dual-stack 240 kW PEM architecture coupled via bidirectional multiphase DC/DC converters to a compact 60 kWh 800V Li-ion peak-shaving buffer.",
      impact:
        "Delivered diesel-equivalent refueling times with zero tailpipe emissions and 22% higher payload capacity than battery-only equivalents."
    },
    {
      id: "robotics-hil",
      title: "Autonomous Robotic Assembly & HIL Lab Cell",
      categories: ["robotics", "electronics"],
      tags: ["Robotics", "Electronics", "HIL Lab"],
      stage: "Deployed",
      metric: "±0.02 mm Repeatability",
      image: "assets/images/hero-lab.jpg",
      imageAlt: "Precision robotic arm and hardware-in-the-loop electronics workbench",
      summary:
        "Closed-loop robotic test and micro-assembly cell integrating force-torque feedback, automated optical inspection, and live ECU fault injection.",
      specs: ["±0.02 mm Precision", "1 kHz Servo Loop", "Automated HIL Suite"],
      challenge:
        "Manual probing and assembly of dense automotive PCBs and HV busbars introduced variance during pilot production.",
      architecture:
        "6-DOF collaborative manipulator synchronized over EtherCAT with custom machine-vision cameras and programmable high-current load banks.",
      impact:
        "Accelerated board qualification cycles by 3.4x and eliminated thermal-paste and busbar-torque assembly defects."
    }
  ];

  const hydrogenCases = {
    freight: {
      title: "Case Study 01 — Long-Haul Commercial Freight (40-Ton Class)",
      summary:
        "Replacing diesel long-distance tractors with a 240 kW dual-stack PEM fuel cell and 800V SiC hybrid drive—preserving payload while slashing refueling time to 15 minutes.",
      stats: [
        { value: "850 km", label: "Loaded Corridor Range" },
        { value: "15 min", label: "700-Bar Refuel Time" },
        { value: "+2.4 tons", label: "Payload vs. BEV Truck" },
        { value: "62% Peak", label: "System Thermal Efficiency" }
      ],
      bullets: [
        "<strong>Architecture:</strong> Twin 700-bar Type-IV composite tanks (68 kg H₂) feeding modular 120 kW PEM stacks managed by our AI thermal-humidity MCU.",
        "<strong>800V Buffer Synergy:</strong> Compact 60 kWh high-power battery absorbs 400 kW downhill regenerative braking and boosts grade-climbing torque.",
        "<strong>Safety &amp; Protection:</strong> Triplicated ultrasonic H₂ leak sensors tied directly to solid-state isolation valves and < 2 ms purge logic."
      ]
    },
    "robotics-fleet": {
      title: "Case Study 02 — Autonomous Port & Yard Robotics Fleet",
      summary:
        "24/7 continuous container-yard AGVs and heavy autonomous movers powered by hot-swappable hydrogen powerpacks—eliminating 4-hour charging queues.",
      stats: [
        { value: "23.5 hr/day", label: "Operational Uptime" },
        { value: "4 min", label: "Automated Pack Swap" },
        { value: "-30°C", label: "Freeze-Start Verified" },
        { value: "0 g CO₂", label: "Terminal Emissions" }
      ],
      bullets: [
        "<strong>Continuous Duty:</strong> Autonomous straddle carriers swap depleted H₂ cartridges robotically in under 4 minutes instead of parking at megawatt chargers.",
        "<strong>Edge Autonomy:</strong> Powered by Tenner Labs™ AI-MCU running multi-LiDAR localization and predictive fuel-cell load smoothing.",
        "<strong>Fleet Telemetry:</strong> Live stack impedance health monitoring predicts membrane hydration needs before shifts begin."
      ]
    },
    transit: {
      title: "Case Study 03 — Solar-Assisted Hydrogen Regional Transit",
      summary:
        "Next-generation commuter shuttle pairing a 110 kW hydrogen fuel-cell powertrain with an integrated solar-panel roof and waste-heat cabin climate recovery.",
      stats: [
        { value: "-18%", label: "H₂ Consumption Saved" },
        { value: "3.2 kW", label: "Solar Roof Peak Output" },
        { value: "640 km", label: "Single-Fill Urban Route" },
        { value: "99.6%", label: "Schedule Availability" }
      ],
      bullets: [
        "<strong>Dual-Clean Energy:</strong> Integrated solar roof directly powers HVAC blowers, passenger displays, and autonomous telemetry electronics.",
        "<strong>Waste Heat Recovery:</strong> Fuel-cell coolant loop pre-warms the passenger cabin in winter, cutting auxiliary battery draw by 31%.",
        "<strong>Compact Packaging:</strong> Flat under-floor tank layout preserves full low-floor accessibility for urban transit riders."
      ]
    }
  };

  /* Theme Handling */
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("tl-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
  root.setAttribute("data-theme", initialTheme);

  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("tl-theme", next);
  });

  /* Mobile Drawer */
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function setDrawerOpen(open) {
    mobileDrawer.hidden = !open;
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
  }

  mobileMenuBtn.addEventListener("click", () => {
    setDrawerOpen(mobileDrawer.hidden);
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  /* Render Projects Grid */
  const projectsGrid = document.getElementById("projects-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  let activeFilter = "all";

  /* Scroll Reveal Observer */
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const revealObserver =
    !prefersReducedMotion && "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries, obs) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            });
          },
          { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
        )
      : null;

  function observeReveals(scope = document) {
    const targets = scope.querySelectorAll("[data-reveal]:not(.is-visible)");
    targets.forEach((el) => {
      const delay = el.dataset.delay;
      if (delay) {
        el.style.setProperty("--reveal-delay", `${delay}ms`);
      }
      if (revealObserver) {
        revealObserver.observe(el);
      } else {
        el.classList.add("is-visible");
      }
    });
  }

  /* Scroll Progress & Header Elevation */
  const siteHeader = document.querySelector(".site-header");
  const scrollProgress = document.getElementById("scroll-progress");
  let scrollTicking = false;

  function updateScrollUI() {
    const scrollY = window.scrollY || window.pageYOffset;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollY > 12);
    }
    scrollTicking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollUI);
        scrollTicking = true;
      }
    },
    { passive: true }
  );

  function renderProjects() {
    const filtered =
      activeFilter === "all"
        ? projects
        : projects.filter((p) => p.categories.includes(activeFilter));

    projectsGrid.innerHTML = filtered
      .map(
        (p, idx) => `
      <article class="project-card" data-reveal="up" data-delay="${(idx % 3) * 80}">
        <div class="project-media">
          <img src="${p.image}" alt="${p.imageAlt}" loading="lazy" />
          <span class="project-stage-badge">${p.stage}</span>
        </div>
        <div class="project-body">
          <div class="tag-row">
            ${p.tags.map((t) => `<span class="domain-tag">${t}</span>`).join("")}
          </div>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
          <div class="project-footer">
            <span class="project-metric">${p.metric}</span>
            <button type="button" class="link-btn open-modal-btn" data-id="${p.id}">
              Technical Brief <span class="btn-arrow" aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    projectsGrid.querySelectorAll(".open-modal-btn").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.id));
    });

    observeReveals(projectsGrid);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b.dataset.filter === activeFilter;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderProjects();
    });
  });

  /* Hydrogen Case Studies Tabs */
  const h2Tabs = document.querySelectorAll(".h2-tab");
  const h2Content = document.getElementById("h2-case-content");

  function renderHydrogenCase(key, animate = false) {
    const data = hydrogenCases[key];
    if (!data) return;
    h2Content.innerHTML = `
      <div>
        <h3 class="h2-case-title">${data.title}</h3>
        <p class="h2-case-summary">${data.summary}</p>
      </div>
      <div class="h2-stats-grid">
        ${data.stats
          .map(
            (s) => `
          <div class="h2-stat-box">
            <strong>${s.value}</strong>
            <span>${s.label}</span>
          </div>
        `
          )
          .join("")}
      </div>
      <ul class="h2-list">
        ${data.bullets.map((b) => `<li>${b}</li>`).join("")}
      </ul>
    `;

    if (animate && !prefersReducedMotion) {
      h2Content.classList.remove("is-switching");
      void h2Content.offsetWidth;
      h2Content.classList.add("is-switching");
    }
  }

  h2Tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.case;
      h2Tabs.forEach((t) => {
        const active = t.dataset.case === key;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderHydrogenCase(key, true);
    });
  });

  /* Project Detail Modal */
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalImage = document.getElementById("modal-image");
  const modalMetrics = document.getElementById("modal-metrics");
  const modalChallenge = document.getElementById("modal-challenge");
  const modalArchitecture = document.getElementById("modal-architecture");
  const modalImpact = document.getElementById("modal-impact");

  function openProjectModal(id) {
    const p = projects.find((item) => item.id === id);
    if (!p) return;
    modalCategory.textContent = `${p.tags.join(" • ")} — ${p.stage}`;
    modalTitle.textContent = p.title;
    modalImage.src = p.image;
    modalImage.alt = p.imageAlt;
    modalMetrics.innerHTML = p.specs
      .map((spec) => `<span class="badge badge-accent">${spec}</span>`)
      .join("");
    modalChallenge.textContent = p.challenge;
    modalArchitecture.textContent = p.architecture;
    modalImpact.textContent = p.impact;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!modal.hidden) closeModal();
      if (!mobileDrawer.hidden) setDrawerOpen(false);
    }
  });

  /* Partner Form Handling */
  const form = document.getElementById("partner-form");
  const feedback = document.getElementById("form-feedback");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const brief = form.elements.brief.value.trim();
    const domains = Array.from(form.querySelectorAll('input[name="domain"]:checked')).map(
      (c) => c.value
    );

    if (!name || !email || !email.includes("@") || !brief) {
      feedback.textContent = "Please complete your name, a valid work email, and a short technical summary.";
      feedback.className = "form-feedback is-error";
      return;
    }

    const domainText = domains.length ? domains.join(", ") : "General Engineering";
    feedback.textContent = `Brief received for ${domainText}. Our engineering lead will reach out to ${email} shortly.`;
    feedback.className = "form-feedback is-success";
    form.reset();
  });

  /* Initial Render */
  observeReveals();
  updateScrollUI();
  renderProjects();
  renderHydrogenCase("freight");
})();
