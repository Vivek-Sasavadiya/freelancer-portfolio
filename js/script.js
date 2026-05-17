(function () {
  "use strict";

  const projects = [
    {
      id: 1,
      title: "Bhagyalaxmi Enterprise Website",
      category: "Web / Business",
      filters: ["web", "backend"],
      // Replace this image with a real project screenshot.
      // Recommended project screenshot size: 1200x800 PNG or JPG.
      image: "assets/projects/bhagyalaxmi-website.png",
      icon: "fa-building",
      description: "Business website for a plywood and furniture material supplier with product, gallery, review, and contact sections.",
      tech: ["HTML", "CSS", "Bootstrap", "JavaScript", "PHP", "MySQL"],
      result: "Professional business presence with dynamic content structure.",
      overview: "A practical business website built to present product categories, gallery content, reviews, updates, and contact details in a clean customer-facing layout.",
      role: "Planned the website structure, frontend layout, backend content flow, and dynamic management areas.",
      problem: "The client needed a professional website where customers could understand the business and contact them easily.",
      live: "https://bhagyalaxmiplywood.com/"
    },
    {
      id: 2,
      title: "AI-Based Image Generation App",
      category: "App / AI",
      filters: ["app", "automation", "backend"],
      // Replace this image with a real project screenshot.
      // Recommended project screenshot size: 1200x800 PNG or JPG.
      image: "assets/projects/ai-image-app.png",
      icon: "fa-wand-magic-sparkles",
      description: "Client-based app workflow where users upload images, submit generation requests, track status, and receive generated outputs.",
      tech: ["Flutter", "PHP API", "MySQL", "Image Upload", "Admin Panel"],
      result: "Structured request flow for pending, completed, regenerate, and download stages.",
      overview: "A workflow for AI image generation requests with user upload screens, request status, admin handling, and final output delivery.",
      role: "Worked on app screens, upload flow, status states, credit logic, and admin-side workflow planning.",
      problem: "The client needed a clear way to manage generation requests and deliver completed images to users.",
      live: ""
    },
    {
      id: 3,
      title: "Local Client Mobile App",
      category: "App",
      filters: ["app", "backend"],
      // Replace this image with a real project screenshot.
      // Recommended project screenshot size: 1200x800 PNG or JPG.
      image: "assets/projects/local-client-app.png",
      icon: "fa-mobile-screen-button",
      description: "Mobile app workflow designed for a local client with forms, user-friendly screens, API flow, and backend connectivity.",
      tech: ["Flutter", "API Integration", "PHP", "MySQL"],
      result: "Practical mobile workflow for real client requirements.",
      overview: "A mobile app workflow focused on simple screens, form handling, user actions, and backend-connected data movement.",
      role: "Planned screens, UI flow, form behavior, API connection, and client requirement implementation.",
      problem: "The client needed a simple mobile workflow to support real business actions and data flow.",
      live: ""
    },
    {
      id: 4,
      title: "Career Review Platform",
      category: "Web / Backend",
      filters: ["web", "backend"],
      // Replace this image with a real project screenshot.
      // Recommended project screenshot size: 1200x800 PNG or JPG.
      image: "assets/projects/career-review-platform.png",
      icon: "fa-star-half-stroke",
      description: "Review-based platform with authentication, review management, database flow, and admin-side controls.",
      tech: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
      result: "Functional review management system with backend control.",
      overview: "A database-driven platform for collecting, managing, and displaying reviews with authentication and admin-side management.",
      role: "Designed database flow, frontend pages, backend CRUD modules, authentication flow, and admin controls.",
      problem: "The platform needed structured review handling with secure backend management.",
      live: ""
    },
    {
      id: 5,
      title: "Hospital Management System",
      category: "Web System",
      filters: ["web", "backend"],
      // Replace this image with a real project screenshot.
      // Recommended project screenshot size: 1200x800 PNG or JPG.
      image: "assets/projects/hospital-management.png",
      icon: "fa-hospital",
      description: "Management system for patients, doctors, appointments, and hospital records.",
      tech: [".NET", "ASP.NET", "SQL Server", "MySQL", "Bootstrap"],
      result: "Structured system for hospital data and appointment workflows.",
      overview: "A practical system with modules for patient records, doctor data, appointments, and admin-side hospital workflows.",
      role: "Implemented modules, validation, database CRUD operations, and structured application flow.",
      problem: "Hospital data needed organized screens and database workflows for common management tasks.",
      live: ""
    },
    {
      id: 6,
      title: "AI Transcription Automation Workflow",
      category: "Automation",
      filters: ["automation", "language"],
      // Replace this image with a real project screenshot.
      // Recommended project screenshot size: 1200x800 PNG or JPG.
      image: "assets/projects/transcription-workflow.png",
      icon: "fa-wave-square",
      description: "Audio transcription workflow using AI-assisted processing and manual review support.",
      tech: ["Python", "Whisper AI", "Audio Processing"],
      result: "Faster transcription support with organized output formatting.",
      overview: "An automation workflow that helps convert audio into draft text, then supports cleanup, formatting, and final review.",
      role: "Created the workflow structure for audio processing, transcription assistance, and quality review.",
      problem: "Long audio transcription can be repetitive and slow without a structured AI-assisted process.",
      live: ""
    },
    {
      id: 7,
      title: "Hindi-English Transcription & Translation",
      category: "Language Work",
      filters: ["language"],
      // Replace this image with a real project screenshot.
      // Recommended project screenshot size: 1200x800 PNG or JPG.
      image: "assets/projects/hindi-english-transcription.png",
      icon: "fa-closed-captioning",
      description: "Hindi audio transcription and English translation with timestamps, speaker changes, and clean formatting.",
      tech: ["Hindi", "English", "Audio-to-Text", "QA"],
      result: "Client-ready transcription and translation output.",
      overview: "Multiple Hindi transcription and translation tasks prepared with natural English conversion, timestamps where required, and readable formatting.",
      role: "Prepared transcription, translated content, maintained speaker flow, added timestamps, and reviewed final quality.",
      problem: "Clients needed accurate audio-to-text output without losing the meaning of the original Hindi content.",
      live: ""
    },
    {
      id: 8,
      title: "Gujarati Transcription & Translation",
      category: "Language Work",
      filters: ["language"],
      // Replace this image with a real project screenshot.
      // Recommended project screenshot size: 1200x800 PNG or JPG.
      image: "assets/projects/gujarati-translation-workflow.png",
      icon: "fa-language",
      description: "Gujarati transcription and Gujarati-to-English translation with human review and clean formatting.",
      tech: ["Gujarati", "English", "Translation", "Transcription"],
      result: "Readable and accurate multilingual output.",
      overview: "Gujarati audio and text workflows converted into clean written content or English translation with human review.",
      role: "Handled listening, translation, formatting, grammar cleanup where needed, and final accuracy checking.",
      problem: "Clients needed readable Gujarati transcription and natural Gujarati-to-English translation.",
      live: ""
    },
    {
      id: 9,
      title: "Smart Home Automation Concept",
      category: "Automation / IoT",
      filters: ["automation", "app"],
      // Replace this image with a real project screenshot.
      // Recommended project screenshot size: 1200x800 PNG or JPG.
      image: "assets/projects/smart-home-automation.png",
      icon: "fa-house-signal",
      description: "IoT-based automation concept for controlling lights, fans, AC, and devices using sensors and mobile signals.",
      tech: ["IoT", "Arduino/ESP", "Sensors", "Automation Logic"],
      result: "Practical smart automation concept with multiple triggers.",
      overview: "A smart-home automation concept using mobile signals, sensors, clap detection, and temperature-based triggers.",
      role: "Created automation logic, device control flow, sensor trigger planning, and system concept.",
      problem: "Users needed flexible control options beyond manual switching.",
      live: ""
    }
  ];

  const typedWords = [
    "React",
    "Angular",
    "PHP",
    "Node.js",
    "Python",
    "Flutter",
    ".NET",
    "Java",
    "Hindi-English Translation",
    "Gujarati Transcription"
  ];

  const nav = document.querySelector(".site-nav");
  const progress = document.querySelector(".scroll-progress");
  const projectGrid = document.querySelector("#projectGrid");
  const modalElement = document.querySelector("#projectModal");
  const modal = modalElement ? new bootstrap.Modal(modalElement) : null;

  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 650,
      easing: "ease-out-cubic",
      once: true,
      offset: 60
    });
  }

  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 18);
    if (progress) progress.style.width = `${percent}%`;
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  document.querySelectorAll(".navbar-nav .nav-link, .nav-cta").forEach((link) => {
    link.addEventListener("click", () => {
      const menu = document.querySelector("#navMenu");
      const collapse = menu ? bootstrap.Collapse.getInstance(menu) : null;
      if (collapse) collapse.hide();
    });
  });

  function runTyping() {
    const el = document.querySelector("#typedText");
    if (!el) return;

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const word = typedWords[wordIndex];
      el.textContent = word.slice(0, charIndex);

      if (!deleting && charIndex < word.length) {
        charIndex += 1;
        setTimeout(tick, 70);
        return;
      }

      if (!deleting && charIndex === word.length) {
        deleting = true;
        setTimeout(tick, 1050);
        return;
      }

      if (deleting && charIndex > 0) {
        charIndex -= 1;
        setTimeout(tick, 35);
        return;
      }

      deleting = false;
      wordIndex = (wordIndex + 1) % typedWords.length;
      setTimeout(tick, 180);
    }

    tick();
  }

  runTyping();

  function imageWithFallback(src, alt, icon) {
    return `
      <img src="${src}" alt="${alt}" loading="lazy" onerror="this.classList.add('broken')">
      <div class="mockup-icon" aria-hidden="true"><i class="fa-solid ${icon}"></i></div>
    `;
  }

  function renderProjects(filter = "all") {
    if (!projectGrid) return;

    projectGrid.innerHTML = projects.map((project) => {
      const hidden = filter !== "all" && !project.filters.includes(filter);
      const liveLink = project.live
        ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Link</a>`
        : "";

      return `
        <article class="project-card ${hidden ? "hide" : ""}" data-aos="fade-up">
          <div class="project-media">
            ${imageWithFallback(project.image, `${project.title} preview`, project.icon)}
          </div>
          <div class="project-content">
            <span class="project-badge">${project.category}</span>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="tech-pills">${project.tech.slice(0, 4).map((tech) => `<span>${tech}</span>`).join("")}</div>
            <div class="project-result"><i class="fa-solid fa-circle-check"></i> ${project.result}</div>
            <div class="project-actions">
              <button type="button" data-project="${project.id}"><i class="fa-solid fa-circle-info"></i> View Details</button>
              ${liveLink}
            </div>
          </div>
        </article>
      `;
    }).join("");

    if (typeof AOS !== "undefined") AOS.refresh();
  }

  renderProjects();

  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderProjects(button.dataset.filter);
    });
  });

  if (projectGrid) {
    projectGrid.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-project]");
      if (!trigger || !modal) return;

      const project = projects.find((item) => item.id === Number(trigger.dataset.project));
      if (!project) return;

      document.querySelector("#modalPreview").innerHTML = imageWithFallback(project.image, `${project.title} large preview`, project.icon);
      document.querySelector("#modalCategory").textContent = project.category;
      document.querySelector("#projectModalLabel").textContent = project.title;
      document.querySelector("#modalOverview").textContent = project.overview;
      document.querySelector("#modalRole").textContent = project.role;
      document.querySelector("#modalProblem").textContent = project.problem;
      document.querySelector("#modalResult").textContent = project.result;
      document.querySelector("#modalTech").innerHTML = project.tech.map((tech) => `<span>${tech}</span>`).join("");

      const cta = document.querySelector("#modalCta");
      if (project.live) {
        cta.href = project.live;
        cta.target = "_blank";
        cta.innerHTML = '<i class="fa-solid fa-arrow-up-right-from-square"></i> Open Live Link';
        cta.style.display = "inline-flex";
      } else {
        cta.href = "#contact";
        cta.target = "_self";
        cta.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Discuss Similar Project';
        cta.style.display = "inline-flex";
      }

      modal.show();
    });
  }

  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => img.classList.add("broken"));
  });

  const contactForm = document.querySelector("#contactForm");
  const formNote = document.querySelector("#formNote");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(contactForm);
      const name = formData.get("name") || "";
      const email = formData.get("email") || "";
      const service = formData.get("service") || "";
      const message = formData.get("message") || "";
      const subject = encodeURIComponent(`Portfolio inquiry - ${service}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nService Needed: ${service}\n\nMessage:\n${message}`
      );

      if (formNote) {
        formNote.textContent = "Thank you. Please contact me directly through email or WhatsApp if your email app does not open.";
      }

      window.location.href = `mailto:vivekpatel5862@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();
