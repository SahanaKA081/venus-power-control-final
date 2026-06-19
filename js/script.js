// --- Venus Power Controls Interactive System ---

// Product Catalog Data
const PRODUCTS_DATA = [
  {
    id: "circuit-breakers",
    name: "Air & Vacuum Circuit Breakers",
    category: "circuit-breakers",
    tag: "Circuit Breakers",
    desc: "High-performance air and vacuum circuit breakers engineered for electrical system protection and switching, suitable for heavy industrial environments and substations.",
    specs: {
      capacity: "Up to 6300A",
      voltage: "415V - 12kV",
      standard: "IEC 60947-2",
      weight: "45 kg",
      efficiency: "99.8%",
      cooling: "Natural Air"
    },
    features: [
      "Microprocessor-based trip unit for smart trip curves",
      "High breaking capacity up to 100kA",
      "Draw-out and fixed versions available",
      "Advanced communication capabilities (Modbus/Profibus)"
    ]
  },
  {
    id: "transformers",
    name: "Industrial Power Transformers",
    category: "transformers",
    tag: "Transformers",
    desc: "Robust dry-type and oil-filled distribution/power transformers designed to withstand extreme thermal conditions and operate with minimal core loss.",
    specs: {
      capacity: "Up to 10 MVA",
      voltage: "11kV - 33kV",
      standard: "IS 2026 / IEC 60076",
      weight: "1200 kg",
      efficiency: "98.9%",
      cooling: "ONAN / ONAF"
    },
    features: [
      "Corrosion-resistant powder-coated enclosure",
      "High-grade CRGO steel core for maximum efficiency",
      "Low noise and vibration levels during load peaks",
      "Equipped with Buchholz relay and thermal scanners"
    ]
  },
  {
    id: "relays",
    name: "Numerical Protective Relays",
    category: "relays",
    tag: "Relays",
    desc: "Digital protective relays delivering ultra-fast fault detection, motor protection, and real-time power analytics for industrial switchboards.",
    specs: {
      capacity: "Microprocessor-based",
      voltage: "24V - 220V DC",
      standard: "IEC 60255",
      weight: "2.5 kg",
      efficiency: "99.9%",
      cooling: "Convection"
    },
    features: [
      "Programmable digital logic and graphic display",
      "Fault recording with high-resolution oscillography",
      "Self-diagnostic routine for failsafe operations",
      "Interoperable with SCADA systems via IEC 61850"
    ]
  },
  {
    id: "contactors",
    name: "Heavy-Duty Power Contactors",
    category: "contactors",
    tag: "Contactors",
    desc: "Electromagnetic power contactors designed for frequent switching of large electrical motors, heaters, and lighting loads in severe manufacturing cycles.",
    specs: {
      capacity: "9A to 1000A",
      voltage: "Up to 690V",
      standard: "IEC 60947-4-1",
      weight: "1.8 kg",
      efficiency: "99.2%",
      cooling: "Natural Ventilation"
    },
    features: [
      "AC/DC wide-band operating coils",
      "High electrical and mechanical endurance (million cycles)",
      "Built-in auxiliary contacts for secondary signaling",
      "Easy din-rail mounting or plate assembly"
    ]
  },
  {
    id: "stabilizers",
    name: "Servo Voltage Stabilizers",
    category: "voltage-stabilizers",
    tag: "Voltage Stabilizers",
    desc: "Servo-controlled stabilizers offering continuous, high-precision voltage correction for CNC machinery, medical equipment, and complete factory plants.",
    specs: {
      capacity: "10 kVA to 2000 kVA",
      voltage: "340V - 460V Input",
      standard: "IS 9815",
      weight: "180 kg",
      efficiency: "98.5%",
      cooling: "Air/Oil Cooled"
    },
    features: [
      "Microcontroller-based correction system",
      "Over-voltage and under-voltage safety cutoffs",
      "High correction speed (up to 70V per second)",
      "No waveform distortion or phase displacements"
    ]
  },
  {
    id: "vfds",
    name: "Variable Frequency Drives (VFD)",
    category: "vfds",
    tag: "VFDs",
    desc: "Advanced VFD units optimized for dynamic motor speed regulation, heavy starting torque control, and massive industrial energy savings.",
    specs: {
      capacity: "0.75 kW to 800 kW",
      voltage: "380V - 480V 3-Phase",
      standard: "EN 61800-3",
      weight: "12 kg",
      efficiency: "97.5%",
      cooling: "Forced Air Cooling"
    },
    features: [
      "Sensorless vector control and torque optimization",
      "Built-in EMC filter to suppress electrical noise",
      "PID control loop integration for pressure/flow regulation",
      "Comprehensive motor failure defense protocol"
    ]
  }
];

let comparedProducts = [];

// --- Global Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  // 1. Preloader Fadeout
  const preloader = document.getElementById("preloader");
  if (preloader) {
    window.addEventListener("load", () => {
      preloader.style.opacity = "0";
      preloader.style.visibility = "hidden";
    });
    // Fallback if load event already fired
    setTimeout(() => {
      preloader.style.opacity = "0";
      preloader.style.visibility = "hidden";
    }, 1500);
  }

  // 2. Initialize Scroll Progress
  window.addEventListener("scroll", updateScrollProgress);

  // 3. Initialize Sticky Navigation
  const header = document.querySelector("header");
  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        header.classList.add("sticky");
      } else {
        header.classList.remove("sticky");
      }
    });
  }

  // 4. Mobile Hamburger Menu
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("active");
    });
    // Close on link clicks
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
      });
    });
  }

  // 5. Dark Mode Handler
  initDarkMode();

  // 6. Lenis Smooth Scroll Integration
  initLenisScroll();

  // 7. GSAP & ScrollTrigger Animations
  initGSAPAnimations();

  // 8. Tab Control (Home - Manufacturing)
  initTabSystem();

  // 9. Back To Top & WhatsApp Actions
  initScrollWidgets();

  // 10. Product Page Catalog Controls
  if (document.body.classList.contains("products-page")) {
    initProductCatalog();
  }

  // 11. Custom Form Submissions (Inquiry / Contact / Careers / Newsletter)
  initFormHandlers();
});

// --- Scroll Progress Indicator ---
function updateScrollProgress() {
  const scrollProgress = document.getElementById("scroll-progress");
  if (scrollProgress) {
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPosition = window.scrollY;
    const progressPercentage = (scrollPosition / scrollHeight) * 100;
    scrollProgress.style.width = progressPercentage + "%";
  }
}

// --- Dark Mode Engine ---
function initDarkMode() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const currentTheme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", currentTheme);
  updateThemeIcon(currentTheme);

  toggleBtn.addEventListener("click", () => {
    const newTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.innerHTML = theme === "dark" 
      ? '<i class="fa-solid fa-sun"></i>' 
      : '<i class="fa-solid fa-moon"></i>';
  }
}

// --- Lenis Momentum Scrolling ---
function initLenisScroll() {
  if (typeof Lenis !== "undefined") {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Bind Lenis to GSAP ScrollTrigger
    lenis.on('scroll', () => {
      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.update();
      }
    });

    // Make anchors work with Lenis
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === "#") return;
        
        const target = document.querySelector(targetId);
        if (target) {
          lenis.scrollTo(target, { offset: -80 });
        }
      });
    });
  }
}

// --- GSAP & ScrollTrigger Configuration ---
function initGSAPAnimations() {
  if (typeof gsap === "undefined") return;

  // Enable ScrollTrigger
  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Hero Animations on Home
  const heroContent = document.querySelector(".hero-content");
  if (heroContent) {
    gsap.from(".hero-title", {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power4.out",
      delay: 0.5
    });

    gsap.from(".hero-tagline", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power4.out",
      delay: 0.8
    });

    gsap.from(".hero-subtitle", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power4.out",
      delay: 1.0
    });

    gsap.from(".hero-btns", {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power4.out",
      delay: 1.2
    });
  }

  // Generic Fade-Up Animations for Sections
  const fadeUps = document.querySelectorAll(".reveal-fade-up");
  fadeUps.forEach((elem) => {
    gsap.from(elem, {
      scrollTrigger: {
        trigger: elem,
        start: "top 85%",
        toggleActions: "play none none none"
      },
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: "power3.out"
    });
  });

  // Statistics counters
  const counters = document.querySelectorAll(".counter-value");
  counters.forEach((counter) => {
    const target = parseInt(counter.getAttribute("data-target"), 10);
    const suffix = counter.getAttribute("data-suffix") || "";
    
    gsap.fromTo(counter, 
      { textContent: "0" }, 
      {
        scrollTrigger: {
          trigger: counter,
          start: "top 90%"
        },
        textContent: target,
        duration: 2,
        ease: "power2.out",
        snap: { textContent: 1 },
        onUpdate: function() {
          counter.textContent = Math.floor(this.targets()[0].textContent) + suffix;
        }
      }
    );
  });
}

// --- Tabbed Layout System ---
function initTabSystem() {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  if (tabButtons.length === 0) return;

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const tabId = btn.getAttribute("data-tab");

      tabButtons.forEach(b => b.classList.remove("active"));
      tabContents.forEach(c => c.classList.remove("active"));

      btn.classList.add("active");
      const activeContent = document.getElementById(`tab-${tabId}`);
      if (activeContent) {
        activeContent.classList.add("active");
      }
    });
  });
}

// --- Scroll Widgets & Buttons ---
function initScrollWidgets() {
  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 400) {
        backToTop.classList.add("active");
      } else {
        backToTop.classList.remove("active");
      }
    });

    backToTop.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }
}

// --- Product Catalog Engine ---
function initProductCatalog() {
  const searchInput = document.getElementById("product-search");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const productContainer = document.getElementById("products-wrapper");

  renderProducts(PRODUCTS_DATA);

  // Search filter event
  if (searchInput) {
    searchInput.addEventListener("input", filterCatalog);
  }

  // Category buttons event
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      filterCatalog();
    });
  });
}

function filterCatalog() {
  const searchVal = document.getElementById("product-search")?.value.toLowerCase() || "";
  const activeFilterBtn = document.querySelector(".filter-btn.active");
  const categoryFilter = activeFilterBtn?.getAttribute("data-filter") || "all";

  const filtered = PRODUCTS_DATA.filter(prod => {
    const matchesSearch = prod.name.toLowerCase().includes(searchVal) || prod.desc.toLowerCase().includes(searchVal);
    const matchesCategory = categoryFilter === "all" || prod.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  renderProducts(filtered);
}

function renderProducts(productsList) {
  const wrapper = document.getElementById("products-wrapper");
  if (!wrapper) return;

  if (productsList.length === 0) {
    wrapper.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary);">
        <i class="fa-solid fa-magnifying-glass" style="font-size: 2.5rem; margin-bottom: 16px;"></i>
        <p>No products match your search/filter criteria.</p>
      </div>
    `;
    return;
  }

  wrapper.innerHTML = productsList.map(prod => {
    const isCompared = comparedProducts.includes(prod.id);
    return `
      <div class="product-card" id="card-${prod.id}">
        <div class="product-img-wrapper">
          <span class="product-category-tag">${prod.tag}</span>
          <img src="${getProductImagePlaceholder(prod.id)}" alt="${prod.name}">
        </div>
        <div class="product-card-body">
          <h3>${prod.name}</h3>
          <p>${prod.desc.substring(0, 100)}...</p>
          <div class="product-specs-summary">
            <div class="spec-summary-item">
              <strong>Capacity</strong>
              ${prod.specs.capacity}
            </div>
            <div class="spec-summary-item">
              <strong>Voltage</strong>
              ${prod.specs.voltage}
            </div>
          </div>
          <div class="product-card-actions">
            <button class="btn btn-primary" onclick="openProductDetails('${prod.id}')">View Details</button>
            <button class="compare-toggle-btn-card ${isCompared ? 'active' : ''}" onclick="toggleProductComparison('${prod.id}', this)" title="Add to Compare">
              <i class="fa-solid fa-right-left"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// Fallback images using custom styled icons, background canvas or vector SVG wrappers
function getProductImagePlaceholder(id) {
  // Map standard files or generated visuals
  return "images/hero_bg.png"; // Let's use the generated image, or we can use colored layout placeholders
}

// --- Details Modal ---
function openProductDetails(id) {
  const product = PRODUCTS_DATA.find(p => p.id === id);
  if (!product) return;

  const modal = document.getElementById("details-modal");
  const modalContent = document.getElementById("details-modal-body");

  if (!modal || !modalContent) return;

  modalContent.innerHTML = `
    <div class="product-detail-modal-grid">
      <div>
        <img src="images/hero_bg.png" alt="${product.name}" style="border-radius: var(--border-radius); box-shadow: var(--shadow-md); margin-bottom: 20px;">
        <h4 style="margin-bottom: 12px; font-family: 'Outfit';">Key Features</h4>
        <ul style="padding-left: 20px; list-style-type: disc; color: var(--text-secondary); font-size: 0.9rem;">
          ${product.features.map(f => `<li style="margin-bottom: 6px;">${f}</li>`).join("")}
        </ul>
      </div>
      <div>
        <span class="section-tag" style="margin-bottom: 8px;">${product.tag}</span>
        <h2 style="font-size: 1.8rem; margin-bottom: 12px;">${product.name}</h2>
        <p style="color: var(--text-secondary); margin-bottom: 20px; font-size: 0.95rem;">${product.desc}</p>
        
        <h4 style="margin-bottom: 8px; font-family: 'Outfit';">Technical Specifications</h4>
        <table class="modal-specs-table">
          <tr>
            <th>Capacity Range</th>
            <td>${product.specs.capacity}</td>
          </tr>
          <tr>
            <th>Voltage Class</th>
            <td>${product.specs.voltage}</td>
          </tr>
          <tr>
            <th>Compliance Standard</th>
            <td>${product.specs.standard}</td>
          </tr>
          <tr>
            <th>Approx Weight</th>
            <td>${product.specs.weight}</td>
          </tr>
          <tr>
            <th>Overall Efficiency</th>
            <td>${product.specs.efficiency}</td>
          </tr>
          <tr>
            <th>Cooling Method</th>
            <td>${product.specs.cooling}</td>
          </tr>
        </table>
        
        <div style="margin-top: 30px; display: flex; gap: 16px;">
          <button class="btn btn-accent" onclick="triggerInquiryModal('${product.name}')">Enquire Now</button>
          <a href="#" class="btn btn-secondary" onclick="simulateBrochureDownload('${product.name}')">
            <i class="fa-solid fa-file-pdf"></i> Brochure
          </a>
        </div>
      </div>
    </div>
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden"; // disable scroll
}

function closeModal() {
  const modal = document.querySelector(".modal-overlay.active");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

// Global modal background click helper
document.querySelectorAll(".modal-overlay").forEach(overlay => {
  overlay.addEventListener("click", function(e) {
    if (e.target === this) {
      closeModal();
    }
  });
});

// --- Brochure Downloader Mock ---
function simulateBrochureDownload(prodName) {
  showToast(`Starting download: ${prodName} Catalog.pdf`, "success");
}

// --- Product Inquiry Modal Loader ---
function triggerInquiryModal(prodName) {
  closeModal();
  // If we are on the product page, we can open a custom inquiry modal
  const enquiryModal = document.getElementById("enquiry-modal");
  const enquiryProductInput = document.getElementById("enquiry-product");
  
  if (enquiryModal) {
    if (enquiryProductInput) {
      enquiryProductInput.value = prodName;
    }
    enquiryModal.classList.add("active");
    document.body.style.overflow = "hidden";
  } else {
    // If not, redirect or alert
    showToast(`Inquiry request received for: ${prodName}. Our sales team will email you.`, "success");
  }
}

// --- Comparison Engine ---
function toggleProductComparison(id, buttonEl) {
  const product = PRODUCTS_DATA.find(p => p.id === id);
  if (!product) return;

  if (comparedProducts.includes(id)) {
    comparedProducts = comparedProducts.filter(item => item !== id);
    if (buttonEl) buttonEl.classList.remove("active");
    showToast(`${product.name} removed from comparison.`, "info");
  } else {
    if (comparedProducts.length >= 3) {
      showToast("You can compare up to 3 products at a time.", "error");
      return;
    }
    comparedProducts.push(id);
    if (buttonEl) buttonEl.classList.add("active");
    showToast(`${product.name} added to comparison.`, "success");
  }

  updateCompareDrawer();
}

function updateCompareDrawer() {
  const drawer = document.getElementById("compare-drawer");
  const drawerList = document.getElementById("compare-drawer-list");

  if (!drawer || !drawerList) return;

  if (comparedProducts.length === 0) {
    drawer.classList.remove("active");
    return;
  }

  drawerList.innerHTML = comparedProducts.map(id => {
    const prod = PRODUCTS_DATA.find(p => p.id === id);
    return `
      <div class="compare-drawer-item">
        <span>${prod.tag}</span>
        <button onclick="toggleProductComparison('${id}'); filterCatalog();"><i class="fa-solid fa-circle-xmark"></i></button>
      </div>
    `;
  }).join("");

  drawer.classList.add("active");
}

function openComparisonMatrix() {
  const modal = document.getElementById("compare-matrix-modal");
  const matrixBody = document.getElementById("compare-matrix-body");

  if (!modal || !matrixBody) return;

  if (comparedProducts.length === 0) return;

  const productsToCompare = comparedProducts.map(id => PRODUCTS_DATA.find(p => p.id === id));

  let html = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>Technical Specs</th>
          ${productsToCompare.map(p => `<th>${p.name}</th>`).join("")}
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Category</strong></td>
          ${productsToCompare.map(p => `<td>${p.tag}</td>`).join("")}
        </tr>
        <tr>
          <td><strong>Capacity Range</strong></td>
          ${productsToCompare.map(p => `<td>${p.specs.capacity}</td>`).join("")}
        </tr>
        <tr>
          <td><strong>Voltage Class</strong></td>
          ${productsToCompare.map(p => `<td>${p.specs.voltage}</td>`).join("")}
        </tr>
        <tr>
          <td><strong>Standard</strong></td>
          ${productsToCompare.map(p => `<td>${p.specs.standard}</td>`).join("")}
        </tr>
        <tr>
          <td><strong>Approx Weight</strong></td>
          ${productsToCompare.map(p => `<td>${p.specs.weight}</td>`).join("")}
        </tr>
        <tr>
          <td><strong>Efficiency</strong></td>
          ${productsToCompare.map(p => `<td>${p.specs.efficiency}</td>`).join("")}
        </tr>
        <tr>
          <td><strong>Cooling</strong></td>
          ${productsToCompare.map(p => `<td>${p.specs.cooling}</td>`).join("")}
        </tr>
        <tr>
          <td></td>
          ${productsToCompare.map(p => `
            <td>
              <button class="btn btn-accent btn-sm" onclick="triggerInquiryModal('${p.name}')" style="padding: 6px 12px; font-size: 0.75rem;">Enquire</button>
            </td>
          `).join("")}
        </tr>
      </tbody>
    </table>
  `;

  matrixBody.innerHTML = html;
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

// --- Form Validation & Toasting ---
function initFormHandlers() {
  const forms = document.querySelectorAll("form");
  forms.forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Basic input validation check
      let isValid = true;
      const requiredInputs = form.querySelectorAll("[required]");
      requiredInputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = "var(--error)";
          input.addEventListener("input", () => {
            input.style.borderColor = "";
          });
        }
      });

      if (!isValid) {
        showToast("Please fill out all required fields.", "error");
        return;
      }

      // If it's careers form
      if (form.id === "careers-form") {
        const fileInput = document.getElementById("resume-upload");
        if (fileInput && fileInput.files.length === 0) {
          showToast("Please upload your resume.", "error");
          return;
        }
      }

      // Success animation & feedback
      showToast("Thank you! Your submission was sent successfully.", "success");
      form.reset();
      closeModal();
    });
  });

  // Custom styling mock for Careers file upload
  const fileUploader = document.querySelector(".custom-file-upload");
  const fileInput = document.getElementById("resume-upload");
  if (fileUploader && fileInput) {
    fileUploader.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", () => {
      if (fileInput.files.length > 0) {
        fileUploader.innerHTML = `<i class="fa-solid fa-file-pdf" style="font-size: 1.5rem; color: var(--primary);"></i><br><strong>${fileInput.files[0].name}</strong> (${Math.round(fileInput.files[0].size / 1024)} KB)`;
      } else {
        fileUploader.innerHTML = `<i class="fa-solid fa-cloud-arrow-up" style="font-size: 2rem;"></i><br>Drag & drop or click to upload CV (PDF/DOCX)`;
      }
    });
  }
}

// --- Toast Toasting Engine ---
function showToast(message, type = "info") {
  // Check if toast-container exists, if not, create it
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  let icon = '<i class="fa-solid fa-circle-info"></i>';
  if (type === "success") icon = '<i class="fa-solid fa-circle-check" style="color: var(--success)"></i>';
  if (type === "error") icon = '<i class="fa-solid fa-triangle-exclamation" style="color: var(--error)"></i>';

  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);

  // Trigger animation next frame
  requestAnimationFrame(() => {
    toast.classList.add("active");
  });

  // Remove toast after 3.5s
  setTimeout(() => {
    toast.classList.remove("active");
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 3500);
}
