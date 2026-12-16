/* =========================================================
   META PIXEL TRACKING HELPER LAYER
   ========================================================= */
const F2FAnalytics = {
  track(eventName, params = {}) {
    if (typeof window.fbq === "function") {
      window.fbq("track", eventName, params);
    }
  },
  trackCustom(eventName, params = {}) {
    if (typeof window.fbq === "function") {
      window.fbq("trackCustom", eventName, params);
    }
  },
  getPackageMeta(packageKey) {
    const PACKAGES = window.PACKAGES || {};
    const pkg = PACKAGES[packageKey];
    // [NEW/UPDATED] Fallback package prices matching Fat2Fit Hostel + Villa Prices
    // Note: Resort & old Cozy Villa / Hostel 15d options remain commented out per client request.
    const fallbackPrices = {
      /* [COMMENTED OUT PER CLIENT REQUEST]
      hostel4: 40678,
      hostel1: 90000,
      villacozy: 121000,
      resortsingle: 235000,
      hostel15d_shared: 35000,
      hostel15d_private: 45000,
      hostel15d: 35000,
      villa15d_cozy: 60500,
      resort15d: 117500,
      */
      villadouble30d: 67797,
      villadouble15d: 42373,
      villa15d: 42373, // Alias
      villapremium: 101695,
      villa15d_premium: 59322,
      founderPt: 80000,
    };
    return {
      id: packageKey || "unknown",
      name: pkg ? pkg.label : packageKey || "Fat2Fit Program",
      value: pkg ? pkg.base : fallbackPrices[packageKey] || 0,
      durationDays: pkg && pkg.durationDays ? pkg.durationDays : 30,
      category:
        pkg && pkg.tier === "hostel"
          ? "Shimla Hostel Camp"
          : "Shimla Villa Camp",
    };
  },
};

document.addEventListener("DOMContentLoaded", () => {
  /* POPUP */
  const popup = document.getElementById("popupOverlay");
  const closePopup = document.querySelector(".close-popup");

  if (popup && closePopup) {
    setTimeout(() => {
      popup.classList.add("show");
      F2FAnalytics.trackCustom("PopupShown", { popup_type: "welcome_overlay" });
    }, 800);

    closePopup.addEventListener("click", () => {
      popup.classList.remove("show");
    });

    popup.addEventListener("click", (e) => {
      if (e.target === popup) {
        popup.classList.remove("show");
      }
    });
  }

  /* HAMBURGER */
  const hamburger = document.getElementById("hamburger");
  const menu = document.getElementById("menu");

  if (hamburger && menu) {
    hamburger.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("active");
      hamburger.classList.toggle("active", isOpen);
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });

    document.querySelectorAll(".menu a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        menu.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (menu && menu.classList.contains("active")) {
      menu.classList.remove("active");
      if (hamburger) {
        hamburger.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
      }
    }
    if (popup && popup.classList.contains("show")) {
      popup.classList.remove("show");
    }
    const progModal = document.getElementById("programModal");
    if (progModal && progModal.classList.contains("show")) {
      progModal.classList.remove("show");
    }
    const lbModal = document.getElementById("lightboxModal");
    if (lbModal && lbModal.classList.contains("show")) {
      lbModal.classList.remove("show");
    }
    const rModal = document.getElementById("registrationModal");
    if (rModal && rModal.classList.contains("show")) {
      rModal.classList.remove("show");
    }
  });

  /* [NEW] VILLA CARD THUMBNAIL GALLERY SWITCHER */
  document.querySelectorAll(".villa-thumb-strip img").forEach((thumb) => {
    thumb.addEventListener("click", function () {
      const strip = this.closest(".villa-thumb-strip");
      if (!strip) return;
      const targetId = strip.getAttribute("data-target-main");
      const mainImg = document.getElementById(targetId);
      if (mainImg) {
        mainImg.src = this.getAttribute("src");
        mainImg.alt = this.getAttribute("alt") || "Fat2Fit Villa room";
      }
      strip.querySelectorAll("img").forEach((t) => t.classList.remove("active-thumb"));
      this.classList.add("active-thumb");
    });
  });

  /* PROGRAM DETAILS MODAL */
  const modal = document.getElementById("programModal");
  const closeBtn = document.querySelector(".close-program");
  const title = document.getElementById("programTitle");
  const details = document.getElementById("programDetails");
  const roomMedia = document.querySelector(".room-media");
  const programRegisterBtn = document.getElementById("programRegisterBtn");

  const programData = {
    /* ========================================================================
     * [COMMENTED OUT PER CLIENT REQUEST] HOSTEL — FOUR SHARING MODAL DETAILS & PRE-EXISTING HOSTEL PHOTOS
     * Uncomment if Hostel Four Sharing tier is re-enabled.
     *
    "hostel-program": {
      packageKey: "hostel4",
      title: "Fat2Fit Hostel — Four Sharing (30-Day Program Only)",
      images: [
        { src: "assets/hostel-1.jpeg" },
        { src: "assets/hostel-2.jpeg" },
        { src: "assets/hostel-3.jpeg" },
      ],
      html: `
        <h3>Simple, Budget-Friendly Weight Loss Reset</h3>
        <p>
          Designed for focused weight loss on a budget — staying at <strong>Fat2Fit Hostel, Shimla</strong>
          with 4 people sharing a room, standard group workouts, morning walks, and wholesome vegetarian meals.
        </p>

        <h3>Hostel Program Highlights &amp; Limitations</h3>
        <ul>
          <li><strong>Accommodation:</strong> <strong>4 People Sharing</strong> one room</li>
          <li><strong>Program:</strong> Basic &amp; simple weight-loss program with standard workouts &amp; morning walks</li>
          <li><strong>Nutrition:</strong> Clean <strong>Vegetarian meals</strong> included (Breakfast 9:30 AM &middot; Dinner 7:30 PM)</li>
          <li><strong>Joining Date:</strong> Strictly <strong>1st of every month only</strong></li>
          <li><strong>15-Day Option:</strong> <strong>Not available</strong> in Hostel (30-Day camp only)</li>
          <li><strong>Connectivity &amp; Utilities:</strong> <strong>No Wi-Fi / Internet</strong> &middot; <strong>No power backup</strong></li>
        </ul>

        <h3>Hostel Pricing Plan (Excl. GST &rarr; Incl. 18% GST)</h3>
        <div class="modal-price-box">
          <p><strong>30-Day Package &middot; Four Sharing:</strong> <span>₹40,678</span> <small>(<strong>₹48,000 incl. 18% GST</strong> &middot; 100% Full Payment)</small></p>
          <small>Includes stay, standard workouts &amp; vegetarian meals &middot; Laundry &amp; heater charges extra &middot; 100% full payment (₹48,000) required in advance upon registration</small>
        </div>
      `,
    },
     * ======================================================================== */

    /* ========================================================================
     * [COMMENTED OUT PER CLIENT REQUEST] RESORT MODAL DETAILS
     * Uncomment if Resort tier is re-enabled.
     *
     * "resort-program": { packageKey: "resortsingle", title: "Fat2Fit Resorts", ... },
     * ======================================================================== */

    // [UPDATED] VILLA — DOUBLE SHARING MODAL DETAILS & UPLOADED ROOM PHOTOS
    "villa-double-program": {
      packageKey: "villadouble30d",
      title: "Fat2Fit Villa — Double Sharing (30-Day & 15-Day)",
      images: [
        { src: "assets/vila/double-sharing-1.jpg" },
        { src: "assets/vila/double-sharing-2.jpg" },
        { src: "assets/vila/double-sharing-3.jpg" },
        { src: "assets/vila/double-sharing-4.jpg" },
      ],
      html: `
        <h3>This Is Not A Holiday. This Is A Weight Loss Reset.</h3>
        <p>
          An effective, comfortable residential weight-loss retreat inside our scenic Shimla Villa —
          featuring twin-bed Double Sharing rooms (2 people sharing), wholesome vegetarian meals,
          specialized exercises, rehabilitation &amp; corrective fitness sessions, plus Wi-Fi and power backup.
        </p>

        <h3>Key Program Highlights</h3>
        <ul>
          <li><strong>Accommodation:</strong> <strong>2 People Sharing one room</strong> with twin beds, attached modern washroom, wardrobe &amp; TV</li>
          <li><strong>Nutrition:</strong> Wholesome <strong>Vegetarian meals</strong> included (Breakfast 9:30 AM &middot; Dinner 7:30 PM)</li>
          <li><strong>Specialized Coaching:</strong> Exercises tailored as per individual health conditions + <strong>rehabilitation &amp; corrective fitness sessions</strong> (Group of 12)</li>
          <li><strong>Villa Amenities:</strong> <strong>Wi-Fi / Internet facility</strong> &amp; <strong>Power backup</strong></li>
          <li><strong>Joining Dates &amp; Options:</strong> <strong>1st or 15th of every month</strong> &middot; Available in <strong>30-Day &amp; 15-Day</strong> durations (Sunday Off)</li>
        </ul>

        <h3>Bootcamp Pricing Plans (Excl. GST &rarr; Incl. 18% GST)</h3>
        <div class="modal-price-box">
          <p><strong>30-Day Package &middot; Double Sharing:</strong> <span>₹67,797</span> <small>(<strong>₹80,000 incl. 18% GST</strong> &middot; 50% Advance: ₹40,000)</small></p>
          <hr style="border: 0; border-top: 1px dashed rgba(255,255,255,0.25); margin: 8px 0;" />
          <p><strong>15-Day Package &middot; Double Sharing:</strong> <span>₹42,373</span> <small>(<strong>₹50,000 incl. 18% GST</strong> &middot; 100% Full Payment)</small></p>
          <small>Prices include stay, training, and meals &middot; Laundry &amp; heater charges extra &middot; 30 Days: 50% advance &middot; 15 Days: 100% full payment</small>
        </div>
      `,
    },

    // [NEW/UPDATED] VILLA — SINGLE PREMIUM MODAL DETAILS
    "villa-premium-program": {
      packageKey: "villapremium",
      title: "Fat2Fit Villa — Single Premium (30-Day & 15-Day)",
      images: [
        { src: "assets/vila/img1.jpeg" },
        { src: "assets/vila/img2.jpeg" },
        { src: "assets/vila/img3.jpeg" },
        { src: "assets/vila/img4.jpeg" },
        { src: "assets/vila/img5.jpeg" },
        { src: "assets/vila/aerial-villa.jpeg" },
        { src: "assets/vila/swimming-villa.jpeg" },
      ],
      html: `
        <h3>This Is Not A Holiday. This Is A Weight Loss Reset.</h3>
        <p>
          Our flagship, ultra-focused Villa transformation experience — combining a
          <strong>Private Room (Single Occupancy) / Big Room &amp; Washroom</strong> with an intimate workout
          group of just <strong>4 people</strong>, customized meal planning, specialized health-condition exercises,
          rehabilitation &amp; corrective fitness sessions, Wi-Fi, power backup, and maximum personal comfort.
        </p>

        <h3>Single Premium Privileges</h3>
        <ul>
          <li><strong>Accommodation:</strong> <strong>Private Room (Single Occupancy)</strong> — Big Room &amp; Washroom with more privacy &amp; personal comfort</li>
          <li><strong>Workouts &amp; Rehab:</strong> Exclusive <strong>Group of 4 People</strong> + specialized exercises as per health conditions &amp; <strong>rehabilitation / corrective fitness sessions</strong></li>
          <li><strong>Nutrition:</strong> <strong>Customized meal planning</strong> (Single Stay exclusive — vegetarian nutrition tailored specifically to your body &amp; goals)</li>
          <li><strong>Villa Amenities:</strong> <strong>Wi-Fi / Internet facility</strong> &amp; <strong>Power backup</strong></li>
          <li><strong>Joining Dates &amp; Options:</strong> <strong>1st or 15th batches</strong> &amp; <strong>Join ANY Date</strong> flexibility &middot; 30-Day &amp; 15-Day options (Sunday Off)</li>
        </ul>

        <h3>Bootcamp Pricing Plans (Excl. GST &rarr; Incl. 18% GST)</h3>
        <div class="modal-price-box">
          <p><strong>30-Day Package &middot; Single Premium:</strong> <span>₹1,01,695</span> <small>(<strong>₹1,20,000 incl. 18% GST</strong> &middot; 50% Advance: ₹60,000)</small></p>
          <hr style="border: 0; border-top: 1px dashed rgba(255,255,255,0.25); margin: 8px 0;" />
          <p><strong>15-Day Package &middot; Single Premium:</strong> <span>₹59,322</span> <small>(<strong>₹70,000 incl. 18% GST</strong> &middot; 100% Full Payment)</small></p>
          <small>Prices include stay, training, and meals &middot; Laundry &amp; heater charges extra &middot; 30 Days: 50% advance &middot; 15 Days: 100% full payment</small>
        </div>
      `,
    },
  };

  // Backwards-compatible aliases pointing to active Villa tiers
  programData["villa-program"] = programData["villa-premium-program"];
  programData["resort-double-program"] = programData["villa-double-program"];

  document.querySelectorAll(".view-room-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      if (!modal || !title || !details || !roomMedia) return;

      const type = this.dataset.program;
      const data = programData[type];
      if (!data) return;

      modal.classList.add("show");
      title.innerText = data.title;

      roomMedia.innerHTML = data.images
        .map((img, i) => {
          return `<div class="room-media-item"><img src="${img.src}" alt="Program image ${i + 1}"></div>`;
        })
        .join("");

      details.innerHTML = data.html;

      if (programRegisterBtn) {
        programRegisterBtn.dataset.registerPackage = data.packageKey || "villadouble30d";
      }

      // Track ViewContent when user views full details of a camp tier
      const meta = F2FAnalytics.getPackageMeta(data.packageKey);
      F2FAnalytics.track("ViewContent", {
        content_name: data.title,
        content_ids: [meta.id],
        content_type: "product",
        content_category: meta.category,
        value: meta.value,
        currency: "INR",
      });

      initializeLightbox();
    });
  });

  if (programRegisterBtn) {
    programRegisterBtn.addEventListener("click", () => {
      if (modal) modal.classList.remove("show");
      const pkg = programRegisterBtn.dataset.registerPackage || "villadouble30d";
      if (typeof window.openRegModal === "function") {
        window.openRegModal(pkg);
      }
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => modal.classList.remove("show"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("show");
    });
  }

  /* LIGHTBOX */
  function initializeLightbox() {
    const lightboxModal = document.getElementById("lightboxModal");
    const lightboxImage = document.getElementById("lightboxImage");
    const closeLightbox = document.querySelector(".close-lightbox");
    const prevBtn = document.querySelector(".lightbox-prev");
    const nextBtn = document.querySelector(".lightbox-next");
    const counter = document.querySelector(".lightbox-counter");

    const images = Array.from(document.querySelectorAll(".room-media img"));
    let currentIndex = 0;

    if (!lightboxModal || !lightboxImage || images.length === 0) return;

    function showImage(index) {
      currentIndex = index;
      lightboxImage.src = images[currentIndex].src;
      lightboxImage.alt = images[currentIndex].alt || "Program image";

      if (counter) {
        counter.innerText = `${currentIndex + 1} / ${images.length}`;
      }
    }

    images.forEach((img, index) => {
      img.onclick = () => {
        showImage(index);
        lightboxModal.classList.add("show");
        F2FAnalytics.trackCustom("ViewRoomPhoto", {
          image_src: img.getAttribute("src"),
          image_index: index + 1,
        });
      };
    });

    if (closeLightbox) {
      closeLightbox.onclick = () => lightboxModal.classList.remove("show");
    }

    if (nextBtn) {
      nextBtn.onclick = () => showImage((currentIndex + 1) % images.length);
    }

    if (prevBtn) {
      prevBtn.onclick = () => showImage((currentIndex - 1 + images.length) % images.length);
    }

    lightboxModal.onclick = (e) => {
      if (e.target === lightboxModal) lightboxModal.classList.remove("show");
    };

    document.addEventListener("keydown", (e) => {
      if (!lightboxModal.classList.contains("show")) return;
      if (e.key === "Escape") lightboxModal.classList.remove("show");
      if (e.key === "ArrowRight") showImage((currentIndex + 1) % images.length);
      if (e.key === "ArrowLeft") showImage((currentIndex - 1 + images.length) % images.length);
    });
  }

  /* =========================================================
     BEHAVIORAL & ENGAGEMENT TRACKING (CTAs, Scroll, Sections)
     ========================================================= */

  // 1. WhatsApp Contact Clicks (Navbar, Hero, Popup, Founder PT, Footer)
  document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (link.id === "regWhatsappCopyBtn") return; // Handled separately in invoice flow
      let placement = "general";
      if (link.classList.contains("nav-btn")) placement = "navbar_join_now";
      else if (link.classList.contains("founder-pt-btn")) placement = "founder_1on1_pt";
      else if (link.classList.contains("footer-whatsapp")) placement = "footer_whatsapp";
      else if (link.closest("#popupOverlay")) placement = "welcome_popup";
      else if (link.closest(".hero")) placement = "hero_book_appointment";

      F2FAnalytics.track("Contact", {
        content_name: "WhatsApp Inquiry",
        content_category: placement,
        value: placement === "founder_1on1_pt" ? 80000 : 0,
        currency: "INR",
      });
    });
  });

  // Google Maps Location Clicks
  document.querySelectorAll(".location-map-btn, .footer-location-link").forEach((link) => {
    link.addEventListener("click", () => {
      F2FAnalytics.track("FindLocation", {
        content_name: "Fat2Fit Shimla Camp Location (171219)",
      });
    });
  });

  // 4. Transformation Reels & Instagram Social Proof
  document.querySelectorAll(".person-details-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const personCard = btn.closest(".person");
      const personName = personCard?.querySelector("h4")?.innerText || "Transformation Story";
      F2FAnalytics.trackCustom("ViewTransformationReel", {
        person_name: personName,
      });
    });
  });

  document.querySelectorAll('.instagram-section a[href*="instagram.com"]').forEach((link) => {
    link.addEventListener("click", () => {
      F2FAnalytics.trackCustom("FollowInstagram", {
        account: "@fat2fitbyeddeys",
      });
    });
  });

  // 5. Scroll Depth Tracking (25%, 50%, 75%, 100%)
  const scrollMilestones = new Set();
  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const scrolledPct = Math.round((scrollTop / docHeight) * 100);

      [25, 50, 75, 100].forEach((milestone) => {
        if (scrolledPct >= milestone && !scrollMilestones.has(milestone)) {
          scrollMilestones.add(milestone);
          F2FAnalytics.trackCustom("ScrollDepth", {
            percentage: milestone,
          });
        }
      });
    },
    { passive: true }
  );

  // 6. Section Visibility Tracking
  if ("IntersectionObserver" in window) {
    const seenSections = new Set();
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id && !seenSections.has(entry.target.id)) {
            seenSections.add(entry.target.id);
            F2FAnalytics.trackCustom("SectionView", {
              section_id: entry.target.id,
            });
          }
        });
      },
      { threshold: 0.35 }
    );

    ["programs", "founder-pt", "routine", "location", "terms", "faq", "testimonials", "coach", "about"].forEach(
      (id) => {
        const el = document.getElementById(id);
        if (el) sectionObserver.observe(el);
      }
    );
  }

  /* =========================================================
     [NEW] INTERACTIVE ROUTINE DURATION SWITCHER (15-DAY VS 30-DAY)
     Toggles between the new 15-day camp routine and 30-day camp routine
     ========================================================= */
  const routineTabBtns = document.querySelectorAll(".routine-tab-btn");
  const routineGrid15d = document.getElementById("routineGrid15d");
  const routineGrid30d = document.getElementById("routineGrid30d");

  if (routineTabBtns.length > 0 && routineGrid15d && routineGrid30d) {
    routineTabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-routine-target");
        routineTabBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        if (target === "15d") {
          routineGrid15d.style.display = "grid";
          routineGrid30d.style.display = "none";
          F2FAnalytics.trackCustom("ViewRoutineDuration", { duration: "15-day" });
        } else {
          routineGrid15d.style.display = "none";
          routineGrid30d.style.display = "grid";
          F2FAnalytics.trackCustom("ViewRoutineDuration", { duration: "30-day" });
        }
      });
    });
  }
});

/* =========================================================
   REGISTRATION -> RAZORPAY PAYMENT -> INVOICE FLOW
   ========================================================= */

const SUPABASE_URL = "https://xizhqapprrojjftplqbi.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_C7z4mUIERb9kTQseuMJQhA_FODOq_Ei";
const RAZORPAY_KEY_ID = "rzp_live_TorLuZvWLLSzRN";
const BUSINESS_WHATSAPP = "919873420987";
const BUSINESS_EMAIL = "info@fat2fit.in";

const supabaseClient =
  window.supabase && typeof window.supabase.createClient === "function"
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

let razorpayLoadPromise = null;
function ensureRazorpayLoaded() {
  if (typeof window.Razorpay === "function") {
    return Promise.resolve();
  }
  if (razorpayLoadPromise) {
    return razorpayLoadPromise;
  }
  razorpayLoadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[src*="checkout.razorpay.com/v1/checkout.js"]');
    if (existing) {
      existing.addEventListener("load", resolve, { once: true });
      existing.addEventListener("error", () => reject(new Error("Failed to load Razorpay Checkout")), { once: true });
      return;
    }
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.async = true;
    s.onload = resolve;
    s.onerror = () => {
      razorpayLoadPromise = null;
      reject(new Error("Unable to load Razorpay Checkout. Please check your network connection."));
    };
    document.head.appendChild(s);
  });
  return razorpayLoadPromise;
}

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/**
 * Strictly populates only upcoming selectable months (never any past month).
 * Since batches start on the 1st and 15th:
 * - If today's date is >= 15th, both batches for the current month have already started/passed,
 *   so we start the dropdown from NEXT month (startOffset = 1).
 * - If today's date is < 15th, the 15th batch of the current month is still upcoming,
 *   so the current month is included (startOffset = 0) and the 1st is marked "Passed".
 */
function populateMonths(selectEl) {
  if (!selectEl) return;
  selectEl.innerHTML = "";
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const currentDate = now.getDate();

  const startOffset = currentDate >= 15 ? 1 : 0;

  for (let i = startOffset; i < startOffset + 12; i++) {
    const d = new Date(currentYear, currentMonth + i, 1);
    const label = `${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
    const opt = document.createElement("option");
    opt.value = label;
    opt.textContent = label;
    selectEl.appendChild(opt);
  }
}

function generateBookingId() {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const counterKey = "f2f_booking_counter_" + ymd;
  let n = parseInt(localStorage.getItem(counterKey) || "0", 10) + 1;
  try {
    localStorage.setItem(counterKey, String(n));
  } catch (err) {
    n = Math.floor(Math.random() * 900) + 100;
  }
  return `FTF-${ymd}-${String(n).padStart(3, "0")}`;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str == null ? "" : String(str);
  return div.innerHTML;
}

document.addEventListener("DOMContentLoaded", () => {
  const PACKAGES = window.PACKAGES || {};
  const formatINR =
    window.formatINR ||
    function (n) {
      return "₹" + Math.round(n).toLocaleString("en-IN");
    };

  const regModal = document.getElementById("registrationModal");
  if (!regModal) return;

  const closeReg = document.querySelector(".close-registration");
  const step1 = document.getElementById("regStep1");
  const step2 = document.getElementById("regStep2");
  const step3 = document.getElementById("regStep3");
  const form = document.getElementById("registrationForm");
  const formError = document.getElementById("regFormError");
  const packageSelect = document.getElementById("regPackage");
  const gstinInput = document.getElementById("regGstin");
  const monthSelect = document.getElementById("regMonth");

  if (gstinInput) {
    gstinInput.addEventListener("input", () => {
      gstinInput.value = gstinInput.value.toUpperCase().replace(/\s+/g, "");
    });
  }
  const campDatesRow = document.getElementById("campDatesRow");
  const customDateRow = document.getElementById("customDateRow");
  const customDateInput = document.getElementById("regCustomDate");
  const regSummary = document.getElementById("regSummary");
  const regPayBtn = document.getElementById("regPayBtn");
  const regLoadingNote = document.getElementById("regLoadingNote");
  const regBackBtn = document.getElementById("regBackBtn");
  const invoiceContent = document.getElementById("invoiceContent");
  const regPrintBtn = document.getElementById("regPrintBtn");
  const regWhatsappCopyBtn = document.getElementById("regWhatsappCopyBtn");
  const regNewBookingBtn = document.getElementById("regNewBookingBtn");

  populateMonths(monthSelect);

  // [NEW] Set minimum selectable date (tomorrow) for Single Premium "Join Any Date"
  function setCustomDateMin() {
    if (!customDateInput) return;
    const now = new Date();
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const dd = String(tomorrow.getDate()).padStart(2, "0");
    const minStr = `${yyyy}-${mm}-${dd}`;
    customDateInput.min = minStr;
    if (!customDateInput.value || customDateInput.value < minStr) {
      customDateInput.value = minStr;
    }
  }

  function formatCustomDate(yyyyMmDd) {
    if (!yyyyMmDd) return "";
    const [y, m, d] = yyyyMmDd.split("-").map((v) => parseInt(v, 10));
    if (!y || !m || !d) return yyyyMmDd;
    return `${d} ${MONTH_NAMES[m - 1]} ${y}`;
  }

  function updateBatchDayOptions() {
    if (!monthSelect) return;

    const selectedPkg = packageSelect ? PACKAGES[packageSelect.value] : null;
    const isFirstOnly = !!(selectedPkg && selectedPkg.joiningType === "first_only");

    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const parseMonthVal = (val) => {
      const p = (val || "").split(" ");
      return { monthIndex: MONTH_NAMES.indexOf(p[0]), year: parseInt(p[1], 10) };
    };

    // For Hostel (1st of every month only), if current month's 1st has passed, advance to next upcoming 1st
    if (isFirstOnly && monthSelect.options.length > 1) {
      const cur = parseMonthVal(monthSelect.value);
      const cur1Date = new Date(cur.year, cur.monthIndex, 1);
      if (isNaN(cur1Date.getTime()) || cur1Date <= todayStart) {
        for (let i = 0; i < monthSelect.options.length; i++) {
          const optParsed = parseMonthVal(monthSelect.options[i].value);
          const opt1Date = new Date(optParsed.year, optParsed.monthIndex, 1);
          if (!isNaN(opt1Date.getTime()) && opt1Date > todayStart) {
            monthSelect.selectedIndex = i;
            break;
          }
        }
      }
    }

    const monthVal = monthSelect.value;
    if (!monthVal) return;

    const day1Input = document.getElementById("regDay1");
    const day15Input = document.getElementById("regDay15");
    const day1Label = document.getElementById("regDay1Label");
    const day15Label = document.getElementById("regDay15Label");

    if (!day1Input || !day15Input) return;

    const { monthIndex, year } = parseMonthVal(monthVal);
    const batch1Date = new Date(year, monthIndex, 1);
    const batch15Date = new Date(year, monthIndex, 15);

    // Strictly require future batch dates (today or earlier is considered passed)
    const isBatch1Past = batch1Date <= todayStart;
    const isBatch15Past = batch15Date <= todayStart;

    // 1st of Month
    day1Input.disabled = isBatch1Past;
    if (day1Label) {
      if (isBatch1Past) {
        day1Label.classList.add("disabled");
        day1Label.title = "This batch date has already passed";
        let tag = day1Label.querySelector(".batch-passed-tag");
        if (!tag) {
          tag = document.createElement("span");
          tag.className = "batch-passed-tag";
          day1Label.appendChild(tag);
        }
        tag.textContent = "Passed";
      } else {
        day1Label.classList.remove("disabled");
        day1Label.removeAttribute("title");
        const tag = day1Label.querySelector(".batch-passed-tag");
        if (tag) tag.remove();
      }
    }

    // 15th of Month (disabled if past OR if package is Hostel first_only)
    const disable15 = isBatch15Past || isFirstOnly;
    day15Input.disabled = disable15;
    if (day15Label) {
      if (disable15) {
        day15Label.classList.add("disabled");
        day15Label.title = isFirstOnly
          ? "Hostel joining is strictly 1st of every month only"
          : "This batch date has already passed";
        let tag = day15Label.querySelector(".batch-passed-tag");
        if (!tag) {
          tag = document.createElement("span");
          tag.className = "batch-passed-tag";
          day15Label.appendChild(tag);
        }
        tag.textContent = isFirstOnly ? "1st Only" : "Passed";
      } else {
        day15Label.classList.remove("disabled");
        day15Label.removeAttribute("title");
        const tag = day15Label.querySelector(".batch-passed-tag");
        if (tag) tag.remove();
      }
    }

    // Auto-switch radio if currently checked option is disabled
    const currentChecked = form.querySelector('input[name="regDay"]:checked');
    if (!currentChecked || currentChecked.disabled) {
      if (!day1Input.disabled) {
        day1Input.checked = true;
      } else if (!day15Input.disabled) {
        day15Input.checked = true;
      }
    }
  }

  if (monthSelect) {
    monthSelect.addEventListener("change", updateBatchDayOptions);
  }

  let currentBooking = null;

  // [NEW/UPDATED] Switch date picker UI based on package:
  // - Online Pass: hide date selectors
  // - Single Premium (joiningType === "any"): show custom calendar input ("Join Any Date")
  // - Hostel (joiningType === "first_only"): show 1st-of-month-only batch selector
  // - Double Sharing (joiningType === "fixed"): show 1st / 15th batch selector
  function handlePackageChange() {
    const pkg = PACKAGES[packageSelect.value];
    if (pkg && pkg.type === "online") {
      if (campDatesRow) campDatesRow.style.display = "none";
      if (customDateRow) customDateRow.style.display = "none";
    } else if (pkg && pkg.joiningType === "any") {
      if (campDatesRow) campDatesRow.style.display = "none";
      if (customDateRow) customDateRow.style.display = "block";
      setCustomDateMin();
    } else {
      if (campDatesRow) campDatesRow.style.display = "grid";
      if (customDateRow) customDateRow.style.display = "none";
      updateBatchDayOptions();
    }
  }

  if (packageSelect) {
    packageSelect.addEventListener("change", () => {
      handlePackageChange();
      const meta = F2FAnalytics.getPackageMeta(packageSelect.value);
      F2FAnalytics.trackCustom("SelectProgramOption", {
        content_name: meta.name,
        content_ids: [meta.id],
        duration_days: meta.durationDays,
        value: meta.value,
        currency: "INR",
      });
    });
  }

  function showStep(step) {
    [step1, step2, step3].forEach((s) => (s.style.display = "none"));
    step.style.display = "block";
  }

  function openRegModal(packageKey) {
    ensureRazorpayLoaded().catch(() => {});
    currentBooking = null;
    form.reset();
    formError.textContent = "";
    resetPayBtn();
    populateMonths(monthSelect);
    setCustomDateMin();

    if (packageKey && PACKAGES[packageKey]) {
      packageSelect.value = packageKey;
    }
    handlePackageChange();
    updateBatchDayOptions();
    showStep(step1);
    regModal.classList.add("show");

    // Track AddToCart when user opens registration modal for a specific package
    const selectedKey = packageSelect ? packageSelect.value : packageKey || "villadouble30d";
    const meta = F2FAnalytics.getPackageMeta(selectedKey);
    F2FAnalytics.track("AddToCart", {
      content_name: meta.name,
      content_ids: [meta.id],
      content_type: "product",
      content_category: meta.category,
      duration_days: meta.durationDays,
      value: meta.value,
      currency: "INR",
    });
  }

  window.openRegModal = openRegModal;

  function closeRegModal() {
    regModal.classList.remove("show");
    resetPayBtn();
    showStep(step1);
  }

  document.querySelectorAll("[data-register-package]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openRegModal(btn.dataset.registerPackage);
    });
  });

  if (closeReg) {
    closeReg.addEventListener("click", closeRegModal);
  }

  regModal.addEventListener("click", (e) => {
    if (e.target === regModal) closeRegModal();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    formError.textContent = "";

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const place = document.getElementById("regPlace").value.trim();
    const age = document.getElementById("regAge").value.trim();
    const weight = document.getElementById("regWeight").value.trim();
    const height = document.getElementById("regHeight").value.trim();
    const goal = document.getElementById("regGoal").value;
    const allergies = document.getElementById("regAllergies").value.trim() || "None declared";
    const additional = document.getElementById("regAdditional").value.trim() || "None";
    const gstinRaw = gstinInput ? gstinInput.value.trim().toUpperCase().replace(/\s+/g, "") : "";
    const packageKey = packageSelect.value;

    if (!name || !email || !phone || !place || !age || !weight || !height || !packageKey) {
      formError.textContent = "Please fill in all required fields marked with an asterisk (*).";
      return;
    }

    if (gstinRaw && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(gstinRaw)) {
      formError.textContent = "Please enter a valid 15-character Indian GSTIN (e.g. 07FJKPS7637P1Z1), or leave it blank.";
      if (gstinInput) gstinInput.focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formError.textContent = "Please enter a valid email address.";
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone.replace(/\D/g, "").slice(-10))) {
      formError.textContent = "Please enter a valid 10-digit phone number.";
      return;
    }

    const pkg = PACKAGES[packageKey];
    if (!pkg) {
      formError.textContent = "Please select a valid program package.";
      return;
    }

    let month = "Immediate Activation";
    let day = "Immediate";
    let scheduleDisplay = "Starts Immediately after onboarding";

    if (pkg.type === "camp") {
      const now = new Date();
      const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

      if (pkg.joiningType === "any") {
        // [NEW] Single Premium Flexible Joining Date Validation
        const rawDate = customDateInput ? customDateInput.value : "";
        if (!rawDate) {
          formError.textContent = "Please select your preferred joining date.";
          return;
        }
        const [y, m, d] = rawDate.split("-").map((v) => parseInt(v, 10));
        const chosenDate = new Date(y, m - 1, d);
        if (isNaN(chosenDate.getTime()) || chosenDate <= todayStart) {
          formError.textContent = "Please choose an upcoming future date for joining.";
          return;
        }
        const formatted = formatCustomDate(rawDate);
        month = `${MONTH_NAMES[m - 1]} ${y}`;
        day = `${d}`;
        scheduleDisplay = `${formatted} (Join Any Date)`;
      } else {
        // Fixed Batch Date (Double Sharing: 1st or 15th; Hostel: 1st only)
        month = monthSelect ? monthSelect.value : "";
        const dayInput = form.querySelector('input[name="regDay"]:checked');
        if (!month || !dayInput || dayInput.disabled) {
          formError.textContent =
            "The selected batch date has already passed. Please select an upcoming batch date.";
          return;
        }
        day = dayInput.value;

        if (pkg.joiningType === "first_only" && day !== "1") {
          formError.textContent =
            "Fat2Fit Hostel joining is strictly on the 1st of every month only.";
          return;
        }

        // Strictly block any previous month or past batch date
        const parts = month.split(" ");
        if (parts.length >= 2) {
          const mIdx = MONTH_NAMES.indexOf(parts[0]);
          const yr = parseInt(parts[1], 10);
          const dayNum = parseInt(day, 10);
          const batchDate = new Date(yr, mIdx, dayNum);

          if (mIdx < 0 || isNaN(yr) || batchDate <= todayStart) {
            formError.textContent =
              "Bookings for past dates or previous months are not allowed. Please select an upcoming joining batch.";
            return;
          }
        }
        scheduleDisplay = `${month}, ${day === "1" ? "1st" : "15th"}`;
      }
    }

    let gst = 0;
    let total = pkg.base;
    let advance = pkg.base;
    let balance = 0;

    // [NEW/UPDATED] Pricing & Advance Payment Separation (Fat2Fit Hostel + Villa):
    // 1. Online Transformation Pass: One-time all-inclusive fee (No separate GST, 100% full payment)
    // 2. Full-Payment Camp Packages (Fat2Fit Hostel 30-Day & Villa 15-Day): Base + 18% GST, Requires 100% FULL PAYMENT
    //    in advance upon registration (Advance = Total, Remaining Balance Due on Arrival = 0).
    // 3. 30-Day Villa Camp (villadouble30d, villapremium): Base + 18% GST,
    //    Requires 50% Advance now, with the remaining 50% balance due upon arrival at Fat2Fit Villa, Shimla.
    const isOnlineProgram = pkg.type === "online";
    const isFullPayCamp = pkg.durationDays === 15 || (pkg.type === "camp" && !!pkg.isFullPayment);

    if (isOnlineProgram) {
      // 3-Month Online Pass: Full one-time payment
      gst = 0;
      total = pkg.base;
      advance = pkg.base;
      balance = 0;
    } else if (isFullPayCamp) {
      // 15-Day Villa Camp & 30-Day Hostel Camp: 100% Full Payment upon registration (exact GST-inclusive finalPrice)
      total = pkg.finalPrice ? pkg.finalPrice : pkg.base + Math.round(pkg.base * 0.18);
      gst = total - pkg.base;
      advance = total; // 100% full payment required in advance
      balance = 0;     // Balance due on arrival is ₹0
    } else {
      // 30-Day Villa Camp: 50% advance now & 50% on arrival (exact GST-inclusive finalPrice)
      total = pkg.finalPrice ? pkg.finalPrice : pkg.base + Math.round(pkg.base * 0.18);
      gst = total - pkg.base;
      advance = Math.round(total / 2);
      balance = total - advance;
    }

    currentBooking = {
      name,
      email,
      phone,
      place,
      age,
      weight,
      height,
      goal,
      allergies,
      additional,
      gstin: gstinRaw,
      packageKey,
      packageLabel: pkg.label,
      durationDays: pkg.durationDays || (isOnlineProgram ? 90 : 30),
      isOnline: isOnlineProgram,
      isFullPayment: isFullPayCamp,
      joiningType: pkg.joiningType || "fixed",
      month,
      day,
      scheduleDisplay,
      base: pkg.base,
      gst,
      total,
      advance,
      balance,
      txnId: "",
      bookingId: null,
    };

    // Track Lead when user completes registration & health assessment (Step 1)
    F2FAnalytics.track("Lead", {
      content_name: currentBooking.packageLabel,
      content_category: currentBooking.goal,
      content_ids: [currentBooking.packageKey],
      duration_days: currentBooking.durationDays,
      city: currentBooking.place,
      value: currentBooking.total,
      currency: "INR",
    });

    renderSummary(currentBooking);
    resetPayBtn();
    regPayBtn.textContent = `Pay ${formatINR(currentBooking.advance)} via Razorpay`;
    showStep(step2);
  });

  function renderSummary(b) {
    const isHostel =
      b.packageKey === "hostel4" ||
      (PACKAGES[b.packageKey] && PACKAGES[b.packageKey].tier === "hostel");
    const durationText = b.isOnline
      ? "3 Months (90 Days)"
      : `${b.durationDays} Days ${isHostel ? "Hostel" : "Villa"} Camp`;
    const payNowLabel = b.isOnline
      ? "Full Payment"
      : b.balance === 0
      ? "100% Full Payment"
      : "50% Advance";

    regSummary.innerHTML = `
      <div class="reg-summary-section">
        <h5>Customer &amp; Health Profile</h5>
        <div class="reg-summary-row"><span>Name</span><span><strong>${escapeHtml(b.name)}</strong></span></div>
        <div class="reg-summary-row"><span>Email / Phone</span><span>${escapeHtml(b.email)} | ${escapeHtml(b.phone)}</span></div>
        <div class="reg-summary-row"><span>Age / City</span><span>${escapeHtml(b.age)} yrs &middot; ${escapeHtml(b.place)}</span></div>
        ${b.gstin ? `<div class="reg-summary-row"><span>Customer GSTIN</span><span><strong>${escapeHtml(b.gstin)}</strong></span></div>` : ""}
        <div class="reg-summary-row"><span>Weight &amp; Height</span><span>${escapeHtml(b.weight)} &middot; ${escapeHtml(b.height)}</span></div>
        <div class="reg-summary-row"><span>Primary Goal</span><span>${escapeHtml(b.goal)}</span></div>
        <div class="reg-summary-row"><span>Diet / Allergies</span><span>${escapeHtml(b.allergies)}</span></div>
      </div>

      <div class="reg-summary-section">
        <h5>Selected Program &amp; Batch</h5>
        <div class="reg-summary-row"><span>Program</span><span><strong>${escapeHtml(b.packageLabel)}</strong></span></div>
        <div class="reg-summary-row"><span>Duration</span><span>${escapeHtml(durationText)}</span></div>
        <div class="reg-summary-row"><span>Joining Date</span><span>${escapeHtml(b.scheduleDisplay || (b.isOnline ? "Starts Immediately after onboarding" : `${b.month}, ${b.day === "1" ? "1st" : "15th"}`))}</span></div>
      </div>

      <div class="reg-summary-section">
        <h5>Payment Details (GST Breakdown)</h5>
        <div class="reg-summary-row"><span>${b.isOnline ? "Plan Fee" : `Base Camp Fee (${b.durationDays} Days)`}</span><span>${formatINR(b.base)}</span></div>
        ${b.gst > 0 ? `<div class="reg-summary-row"><span>GST (18%)</span><span>+ ${formatINR(b.gst)}</span></div>` : ""}
        <div class="reg-summary-row reg-total"><span>Total Payable (Incl. GST)</span><span>${formatINR(b.total)}</span></div>
        <div class="reg-summary-row reg-advance"><span>Pay Now (${payNowLabel})</span><span>${formatINR(b.advance)}</span></div>
        ${
          b.balance > 0
            ? `<div class="reg-summary-row"><span>Remaining 50% Due on Arrival</span><span>${formatINR(b.balance)}</span></div>`
            : `<div class="reg-summary-row" style="color:#2c7a3f;"><span>Balance Due on Arrival</span><span><strong>₹0 (Paid in Full)</strong></span></div>`
        }
      </div>

      <!-- [NEW] Terms & Cancellation Policy Acknowledgment in Step 2 Review -->
      <div class="reg-summary-section" style="font-size: 12px; color: #475569; background: #f8fafc; border-left: 3px solid #2c7a3f; padding: 10px 14px; border-radius: 6px; margin-top: 14px; line-height: 1.5;">
        <span>&#10003; <strong>Retreat Rules &amp; Strict Refund Policy Acknowledged:</strong> Includes quiet hours [10 PM &ndash; 6 AM], professional boundaries, zero drug/alcohol tolerance, and strict cancellation timeline (&lt;30 days non-refundable).</span>
      </div>
    `;
  }

  regBackBtn.addEventListener("click", () => {
    resetPayBtn();
    showStep(step1);
  });

  regPayBtn.addEventListener("click", async () => {
    if (!currentBooking) return;

    // Track InitiateCheckout when user clicks Pay via Razorpay
    F2FAnalytics.track("InitiateCheckout", {
      content_name: currentBooking.packageLabel,
      content_ids: [currentBooking.packageKey],
      content_type: "product",
      duration_days: currentBooking.durationDays,
      num_items: 1,
      value: currentBooking.advance,
      currency: "INR",
    });

    regPayBtn.style.display = "none";
    regBackBtn.style.display = "none";
    if (regLoadingNote) {
      regLoadingNote.innerText = "Securely opening Razorpay... Please wait.";
      regLoadingNote.style.display = "block";
    }

    try {
      if (!supabaseClient) {
        throw new Error("Payment service is still initializing. Please refresh and try again.");
      }
      await ensureRazorpayLoaded();

      // 1. Create Razorpay order on backend (attach optional Customer GSTIN to order notes)
      const { data: orderData, error: orderError } = await supabaseClient.functions.invoke(
        "create-order",
        {
          body: {
            packageKey: currentBooking.packageKey,
            gstin: currentBooking.gstin || "",
            customerName: currentBooking.name,
            customerEmail: currentBooking.email,
            customerPhone: currentBooking.phone,
          },
        }
      );

      if (orderError || !orderData) {
        let errorMsg = "Failed to create order on server";
        if (orderError) {
          try {
            const errBody = await orderError.context.json();
            if (errBody && errBody.error) errorMsg = errBody.error;
          } catch (_) {
            errorMsg = orderError.message || errorMsg;
          }
        }
        throw new Error(errorMsg);
      }

      // 2. Open Razorpay Checkout modal
      const options = {
        key: RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: "INR",
        name: "Fat2Fit",
        // [NEW/UPDATED] Hostel (30-Day) & Villa (15-Day) are 100% Full Payment; Villa (30-Day) is 50% Advance
        description: currentBooking.isOnline
          ? "3-Month Online Pass (Full Payment)"
          : currentBooking.balance === 0
          ? `${currentBooking.durationDays}-Day Camp Full Payment (100%)`
          : `${currentBooking.durationDays}-Day Camp 50% Advance Payment`,
        order_id: orderData.order_id,
        prefill: {
          name: currentBooking.name,
          email: currentBooking.email,
          contact: currentBooking.phone,
        },
        notes: {
          package_key: currentBooking.packageKey,
          booking_type: currentBooking.balance === 0 ? "full_payment" : "50_percent_advance",
          ...(currentBooking.gstin ? { customer_gstin: currentBooking.gstin } : {}),
        },
        theme: {
          color: "#2c7a3f",
        },
        handler: async function (response) {
          try {
            currentBooking.txnId = response.razorpay_payment_id;
            currentBooking.bookingId = generateBookingId();

            if (regLoadingNote)
              regLoadingNote.innerText = "Verifying payment... Please do not close this window.";

            // 3. Verify payment on backend
            const { data: verifyData, error: verifyError } =
              await supabaseClient.functions.invoke("verify-payment", {
                body: {
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_signature: response.razorpay_signature,
                  bookingData: currentBooking,
                },
              });

            if (verifyError || !verifyData?.success) {
              console.error("Payment Verification Error:", verifyError, verifyData);
              let detailMsg = "Payment verification failed on server";
              if (verifyData && verifyData.error) {
                detailMsg = verifyData.error;
              } else if (verifyError) {
                try {
                  const errorBody = await verifyError.context.json();
                  if (errorBody && errorBody.error) detailMsg = errorBody.error;
                } catch (_) {
                  detailMsg = verifyError.message || detailMsg;
                }
              }
              throw new Error(detailMsg);
            }

            if (verifyData && verifyData.pdfBase64) {
              currentBooking.pdfBase64 = verifyData.pdfBase64;
            }

            // Track verified Purchase in Meta Pixel
            F2FAnalytics.track("Purchase", {
              content_name: currentBooking.packageLabel,
              content_ids: [currentBooking.packageKey],
              content_type: "product",
              duration_days: currentBooking.durationDays,
              value: currentBooking.advance,
              total_contract_value: currentBooking.total,
              currency: "INR",
              order_id: currentBooking.bookingId,
              transaction_id: currentBooking.txnId,
            });

            // 4. Show Invoice
            renderInvoice(currentBooking);
            saveBookingLocally(currentBooking);
            buildWhatsappCopyLink(currentBooking);

            resetPayBtn();
            showStep(step3);
          } catch (err) {
            console.error(err);
            F2FAnalytics.trackCustom("PaymentVerificationError", {
              error_message: err.message,
              package_key: currentBooking?.packageKey,
            });
            alert("Payment recorded, but server verification failed: " + err.message);
            resetPayBtn();
          }
        },
        modal: {
          ondismiss: function () {
            F2FAnalytics.trackCustom("CheckoutDismissed", {
              content_name: currentBooking?.packageLabel,
              value: currentBooking?.advance,
            });
            resetPayBtn();
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      F2FAnalytics.trackCustom("PaymentInitError", {
        error_message: err.message,
        package_key: currentBooking?.packageKey,
      });
      alert("Error initiating payment: " + err.message);
      resetPayBtn();
    }
  });

  function resetPayBtn() {
    if (regPayBtn) {
      regPayBtn.style.display = "block";
      regPayBtn.disabled = false;
    }
    if (regBackBtn) {
      regBackBtn.style.display = "block";
      regBackBtn.disabled = false;
    }
    if (regLoadingNote) {
      regLoadingNote.style.display = "none";
      regLoadingNote.innerText = "Securely opening Razorpay... Please wait.";
    }
  }

  function renderInvoice(b) {
    const issueDate = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    const paid = !!b.txnId;
    const isHostel =
      b.packageKey === "hostel4" ||
      (PACKAGES[b.packageKey] && PACKAGES[b.packageKey].tier === "hostel");
    const campLocationLabel = isHostel
      ? "Fat2Fit Hostel, Shimla (Pincode 171219)"
      : "Fat2Fit Villa, Shimla (Pincode 171219)";
    const durationText = b.isOnline ? "3 Months (Online)" : `${b.durationDays} Days ${isHostel ? "Hostel" : "Villa"} Camp`;

    invoiceContent.innerHTML = `
      <div class="invoice-topbar"></div>
      <div class="invoice-header">
        <img class="invoice-logo-img" src="assets/logo.png" alt="Fat2Fit logo" />
        <div>
          <h2>FAT2FIT</h2>
          <p>Weight Loss &amp; Detox Camp Retreat, Shimla</p>
          <p class="invoice-tagline">Better Health, A Brighter You</p>
        </div>
      </div>

      <div class="invoice-meta-strip">
        <div><strong>Booking ID:</strong> ${b.bookingId}</div>
        <div><strong>Issue Date:</strong> ${issueDate}</div>
        <div><strong>Payment ID:</strong> ${b.txnId || "N/A"}</div>
      </div>

      <div class="invoice-body">
        <div class="invoice-box">
          <h4>Client &amp; Health Profile</h4>
          <div class="invoice-row"><span>Name</span><span><strong>${escapeHtml(b.name)}</strong></span></div>
          <div class="invoice-row"><span>Email</span><span>${escapeHtml(b.email)}</span></div>
          <div class="invoice-row"><span>Phone</span><span>${escapeHtml(b.phone)}</span></div>
          <div class="invoice-row"><span>City</span><span>${escapeHtml(b.place)}</span></div>
          ${b.gstin ? `<div class="invoice-row"><span>Customer GSTIN</span><span><strong>${escapeHtml(b.gstin)}</strong></span></div>` : ""}
          <div class="invoice-row"><span>Age / Weight / Height</span><span>${escapeHtml(b.age)} yrs &middot; ${escapeHtml(b.weight)} &middot; ${escapeHtml(b.height)}</span></div>
          <div class="invoice-row"><span>Primary Goal</span><span>${escapeHtml(b.goal)}</span></div>
          <div class="invoice-row"><span>Diet / Allergies</span><span>${escapeHtml(b.allergies)}</span></div>
        </div>

        <div class="invoice-box">
          <h4>Program Details</h4>
          <div class="invoice-row"><span>Program</span><span><strong>${escapeHtml(b.packageLabel)}</strong></span></div>
          <div class="invoice-row"><span>Duration</span><span>${escapeHtml(durationText)}</span></div>
          <div class="invoice-row"><span>Schedule</span><span>${escapeHtml(b.scheduleDisplay || (b.isOnline ? "Starts Immediately upon onboarding" : `${b.month}, ${b.day === "1" ? "1st" : "15th"}`))}</span></div>
          <div class="invoice-row"><span>Location</span><span>${b.isOnline ? "Online (Home Transformation)" : campLocationLabel}</span></div>
          <div class="invoice-row"><span>Payment Status</span><span><strong>${paid ? "PAID" : "PENDING"}</strong></span></div>
        </div>
      </div>

      <div class="invoice-table-wrap">
        <table class="invoice-table">
          <thead>
            <tr><th>Description</th><th>Amount (₹)</th></tr>
          </thead>
          <tbody>
            <tr><td>${b.isOnline ? "3-Month Online Pass Fee" : `Program Fee (${b.durationDays} Days, per person)`}</td><td>${formatINR(b.base)}</td></tr>
            ${b.gst > 0 ? `<tr><td>GST (18%)</td><td>${formatINR(b.gst)}</td></tr>` : ""}
            <tr class="invoice-table-total"><td>Total Amount (Incl. GST)</td><td>${formatINR(b.total)}</td></tr>
            <!-- [NEW/UPDATED] Distinguish 100% Full Payment (15-day camp & online) vs 50% Advance (30-day camp) -->
            <tr><td>${b.balance === 0 ? "Amount Paid (100% Full Payment)" : "Advance Paid Now (50%)"}</td><td>${formatINR(b.advance)}</td></tr>
            ${b.balance > 0 ? `<tr><td>Remaining Balance Due on Arrival (50%)</td><td>${formatINR(b.balance)}</td></tr>` : `<tr><td>Remaining Balance Due on Arrival</td><td>₹0 (Paid in Full)</td></tr>`}
            ${b.txnId ? `<tr><td>Razorpay Transaction ID</td><td>${escapeHtml(b.txnId)}</td></tr>` : ""}
          </tbody>
        </table>
      </div>

      <div class="invoice-confirmed ${paid ? "" : "pending"}">
        <div class="invoice-confirmed-icon">${paid ? "&#10003;" : "!"}</div>
        <div>
          <strong>${paid ? "Registration & Payment Confirmed!" : "Booking Received — Pending Confirmation"}</strong>
          <p>${
            paid
              ? b.isOnline
                ? "Your 3-Month Online Pass is confirmed! Coach Aditya's team will contact you on WhatsApp/Email for onboarding."
                : "Thank you for choosing Fat2Fit! Your slot is confirmed. We will follow up with travel and joining guidance."
              : "We have recorded your details. Please share your payment ID on WhatsApp to complete verification."
          }</p>
        </div>
      </div>

      <div class="invoice-footer">
        <p><strong>Next Steps:</strong> ${b.isOnline ? "Look out for your onboarding message on WhatsApp and Week 1 guide over email." : "We'll be in touch regarding travel instructions and camp arrival protocols."}</p>
        <p>+91 9873420987 &middot; ${BUSINESS_EMAIL} &middot; Fat2Fit Hostel &amp; Villa, Shimla &middot; fat2fitbyeddeys.com</p>
        <p>GSTIN: 07FJKPS7637P1Z1 &middot; Aditya Sharma, trading as Eddey's</p>
      </div>
    `;
  }

  function saveBookingLocally(b) {
    try {
      const key = "f2f_bookings";
      const existing = JSON.parse(localStorage.getItem(key) || "[]");
      existing.push(b);
      localStorage.setItem(key, JSON.stringify(existing));
    } catch (err) {
      console.warn("Could not save booking locally:", err);
    }
  }

  function buildWhatsappCopyLink(b) {
    // [NEW/UPDATED] Clarify Full Payment vs 50% Advance and custom vs fixed joining date in WhatsApp copy text
    const isHostel =
      b.packageKey === "hostel4" ||
      (PACKAGES[b.packageKey] && PACKAGES[b.packageKey].tier === "hostel");
    const scheduleStr = b.scheduleDisplay || (b.isOnline ? "Immediate Online Start" : `${b.month}, ${b.day === "1" ? "1st" : "15th"}`);
    const lines = [
      "New Fat2Fit Registration & Payment",
      `Booking ID: ${b.bookingId}`,
      `Name: ${b.name}`,
      `Email: ${b.email}`,
      `Phone: ${b.phone}`,
      `City: ${b.place}`,
      b.gstin ? `Customer GSTIN: ${b.gstin}` : null,
      `Age: ${b.age}`,
      `Weight: ${b.weight}`,
      `Height: ${b.height}`,
      `Goal: ${b.goal}`,
      `Allergies/Diet: ${b.allergies}`,
      `Medical History: ${b.additional}`,
      `Program: ${b.packageLabel}`,
      `Duration: ${b.isOnline ? "3 Months Online" : `${b.durationDays} Days ${isHostel ? "Hostel" : "Villa"} Camp`}`,
      `Joining Date: ${scheduleStr}`,
      `Base Fee: ${formatINR(b.base)}`,
      b.gst > 0 ? `GST (18%): ${formatINR(b.gst)}` : null,
      `Total Fee: ${formatINR(b.total)}`,
      `Amount Paid: ${formatINR(b.advance)} (${b.balance === 0 ? "100% Full Payment" : "50% Advance"})`,
      b.balance > 0 ? `Balance Due on Arrival: ${formatINR(b.balance)}` : "Balance Due on Arrival: ₹0 (Paid in Full)",
      b.txnId ? `Razorpay Payment ID: ${b.txnId}` : "Razorpay Payment ID: (Pending)",
    ].filter(Boolean);
    const text = encodeURIComponent(lines.join("\n"));
    regWhatsappCopyBtn.href = `https://wa.me/${BUSINESS_WHATSAPP}?text=${text}`;
  }

  if (regWhatsappCopyBtn) {
    regWhatsappCopyBtn.addEventListener("click", () => {
      F2FAnalytics.track("Contact", {
        content_name: "Invoice WhatsApp Confirmation",
        booking_id: currentBooking?.bookingId,
      });
    });
  }

  function downloadPdfInvoice(base64Data, filename) {
    try {
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: "application/pdf" });
      const blobUrl = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.style.display = "none";
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch (err) {
      console.error("PDF Download error, falling back to window.print():", err);
      window.print();
    }
  }

  if (regPrintBtn) {
    regPrintBtn.addEventListener("click", () => {
      F2FAnalytics.trackCustom("DownloadInvoice", {
        booking_id: currentBooking?.bookingId,
        package_key: currentBooking?.packageKey,
      });
      if (currentBooking && currentBooking.pdfBase64) {
        const fname = `Fat2Fit_Invoice_${currentBooking.bookingId || "receipt"}.pdf`;
        downloadPdfInvoice(currentBooking.pdfBase64, fname);
      } else {
        window.print();
      }
    });
  }

  if (regNewBookingBtn) {
    regNewBookingBtn.addEventListener("click", () => {
      openRegModal();
    });
  }
});
