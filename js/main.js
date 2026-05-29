/* ============================================================
   ATELIOR — Main JavaScript
   Features: Loader, Cursor, Nav, Scroll reveals, Counter,
   Carousel, Filter, Cart, Form validation, Toast, Quick View
============================================================ */

(function () {
  "use strict";

  /* =========================================================
     LOADER
  ========================================================= */
  const loader = document.getElementById("loader");
  const loaderFill = document.getElementById("loaderFill");
  const loaderPct = document.getElementById("loaderPct");
  let pct = 0;
  const loaderInterval = setInterval(() => {
    pct += Math.random() * 18;
    if (pct >= 100) {
      pct = 100;
      clearInterval(loaderInterval);
      loaderFill.style.width = "100%";
      loaderPct.textContent = "100%";
      setTimeout(() => {
        loader.classList.add("hidden");
        document.body.style.overflow = "";
        startReveal();
      }, 300);
    } else {
      loaderFill.style.width = pct + "%";
      loaderPct.textContent = Math.floor(pct) + "%";
    }
  }, 60);

  document.body.style.overflow = "hidden";

  /* =========================================================
     CUSTOM CURSOR
  ========================================================= */
  const cursor = document.getElementById("cursor");
  const follower = document.getElementById("cursorFollower");
  let mx = 0,
    my = 0,
    fx = 0,
    fy = 0;

  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + "px";
    cursor.style.top = my + "px";
  });

  function animateFollower() {
    fx += (mx - fx) * 0.1;
    fy += (my - fy) * 0.1;
    follower.style.left = fx + "px";
    follower.style.top = fy + "px";
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  document.addEventListener("mouseleave", () => {
    cursor.style.opacity = "0";
    follower.style.opacity = "0";
  });
  document.addEventListener("mouseenter", () => {
    cursor.style.opacity = "1";
    follower.style.opacity = "1";
  });

  /* =========================================================
     NAV SCROLL BEHAVIOR
  ========================================================= */
  const nav = document.getElementById("nav");
  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 60) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
    },
    { passive: true },
  );

  /* =========================================================
     HAMBURGER / MOBILE MENU
  ========================================================= */
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    mobileMenu.classList.toggle("open");
  });

  // Close on link click
  document.querySelectorAll(".mob-link, [data-scroll]").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("open");
      mobileMenu.classList.remove("open");
    });
  });

  /* =========================================================
     SMOOTH SCROLL
  ========================================================= */
  document.querySelectorAll("[data-scroll]").forEach((el) => {
    el.addEventListener("click", (e) => {
      const href = el.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offset = 80;
          const top =
            target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }
    });
  });

  /* =========================================================
     SCROLL REVEAL
  ========================================================= */
  function startReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
              entry.target.classList.add("visible");
            }, delay * 120);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    document
      .querySelectorAll(".reveal, .reveal-item")
      .forEach((el) => observer.observe(el));
  }

  /* =========================================================
     HERO COUNTER ANIMATION
  ========================================================= */
  const counters = document.querySelectorAll(".hstat-num");

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 2000;
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    };
    tick();
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );

  counters.forEach((c) => counterObserver.observe(c));

  /* =========================================================
     TESTIMONIAL CAROUSEL
  ========================================================= */
  const track = document.getElementById("testTrack");
  const slides = track ? track.querySelectorAll(".test-slide") : [];
  const dots = document.querySelectorAll(".tcdot");
  let currentSlide = 0;
  let autoSlide;

  function goToSlide(n) {
    currentSlide = (n + slides.length) % slides.length;
    if (track) track.style.transform = `translateX(-₹{currentSlide * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === currentSlide));
  }

  document.getElementById("testPrev")?.addEventListener("click", () => {
    goToSlide(currentSlide - 1);
    resetAuto();
  });

  document.getElementById("testNext")?.addEventListener("click", () => {
    goToSlide(currentSlide + 1);
    resetAuto();
  });

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      goToSlide(i);
      resetAuto();
    });
  });

  function resetAuto() {
    clearInterval(autoSlide);
    autoSlide = setInterval(() => goToSlide(currentSlide + 1), 5000);
  }

  resetAuto();

  /* =========================================================
     PRODUCT FILTER TABS
  ========================================================= */
  const filterTabs = document.querySelectorAll(".ftab");
  const productCards = document.querySelectorAll(".prod-card");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const filter = tab.dataset.filter;

      productCards.forEach((card) => {
        const cat = card.dataset.cat;
        if (filter === "all" || cat === filter) {
          card.classList.remove("filtered-out");
          card.style.animation = "fadeInUp 0.4s ease forwards";
        } else {
          card.classList.add("filtered-out");
        }
      });
    });
  });

  /* =========================================================
     QUICK VIEW
  ========================================================= */
  const quickBtns = document.querySelectorAll(".pc-quick");
  const modalOverlay = document.getElementById("modalOverlay");
  const quickModal = document.getElementById("quickModal");
  const qmInner = document.getElementById("qmInner");

  const productData = [
    {
      name: "Royal Club Chair",
      cat: "Accent Chair",
      price: "₹470",
      img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=700&q=85&auto=format&fit=crop",
      desc: "The Royal Club Chair merges classic silhouette with contemporary craft. Upholstered in premium wool boucle over a beech wood frame, its the perfect statement piece for any living room or reading corner.",
    },
    {
      name: "Windsor Armchair",
      cat: "Armchair",
      price: "₹695",
      img: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=700&q=85&auto=format&fit=crop",
      desc: "Inspired by the great English country estates, the Windsor Armchair brings warmth and authority. Rich walnut timber, hand-turned spindles, and a plush seat cushion in tufted velvet.",
    },
    {
      name: "Luxury Sofa",
      cat: "Living Sofa",
      price: "₹295",
      img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&q=85&auto=format&fit=crop",
      desc: "Sink into the Luxury Sofa — wide seats, deep cushions, and a low-slung profile that signals relaxation. Perfect for open-plan living spaces. Available in 6 fabric options.",
    },
    {
      name: "Oakley Coffee Table",
      cat: "Coffee Table",
      price: "₹380",
      img: "https://images.unsplash.com/photo-1586158291800-2665f07bba79?w=700&q=85&auto=format&fit=crop",
      desc: "Solid white oak top over hand-blackened steel legs. The Oakley Coffee Table anchors your seating arrangement with effortless presence. Sealed with a matte protective finish.",
    },
  ];

  quickBtns.forEach((btn, i) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const p = productData[i];
      if (!p) return;
      qmInner.innerHTML = `
        <div class="qm-img"><img src="₹{p.img}" alt="₹{p.name}"/></div>
        <div class="qm-cat">₹{p.cat}</div>
        <div class="qm-name">₹{p.name}</div>
        <div class="qm-desc">₹{p.desc}</div>
        <div class="qm-footer">
          <div class="qm-price">₹{p.price}</div>
          <button class="btn-primary magnetic" onclick="addToCart(this, '₹{p.name}', ₹{parseInt(p.price.replace(/\D/g,''))})">
            <span class="btn-text">ADD TO CART</span><span class="btn-arrow">→</span>
          </button>
        </div>
      `;
      modalOverlay.classList.add("open");
      quickModal.classList.add("open");
    });
  });

  window.closeModal = function () {
    modalOverlay.classList.remove("open");
    quickModal.classList.remove("open");
  };

  /* =========================================================
     CART
  ========================================================= */
  let cartItems = [];

  window.addToCart = function (btn, name, price) {
    const existing = cartItems.find((i) => i.name === name);
    if (existing) {
      existing.qty++;
    } else {
      const imgEl = btn.closest(".prod-card, .qm-inner");
      const img = imgEl ? imgEl.querySelector("img")?.src : "";
      cartItems.push({ name, price, qty: 1, img });
    }
    renderCart();
    showToast(`✓ ₹{name} added to cart`);
    closeModal();
  };

  function renderCart() {
    const cartItemsEl = document.getElementById("cartItems");
    const cartEmpty = document.getElementById("cartEmpty");
    const cartFooter = document.getElementById("cartFooter");
    const cartTotal = document.getElementById("cartTotal");
    const cartCount = document.getElementById("cartCount");

    if (cartItems.length === 0) {
      cartEmpty.style.display = "flex";
      cartFooter.style.display = "none";
      cartCount.classList.add("hidden");
      return;
    }

    cartEmpty.style.display = "none";
    cartFooter.style.display = "flex";
    cartCount.classList.remove("hidden");

    const totalQty = cartItems.reduce((sum, i) => sum + i.qty, 0);
    const totalPrice = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
    cartCount.textContent = totalQty;
    cartTotal.textContent = "₹" + totalPrice.toLocaleString();

    // Remove existing cart item elements (not the empty div)
    Array.from(cartItemsEl.querySelectorAll(".cart-item")).forEach((el) =>
      el.remove(),
    );

    cartItems.forEach((item, index) => {
      const el = document.createElement("div");
      el.className = "cart-item";
      el.innerHTML = `
        <div class="ci-thumb">
          <img src="₹{item.img}" alt="₹{item.name}" onerror="this.style.display='none'"/>
        </div>
        <div class="ci-details">
          <div class="ci-name">₹{item.name}</div>
          <div class="ci-price">₹₹{(item.price * item.qty).toLocaleString()}</div>
          <div class="ci-qty">
            <button class="qty-btn" onclick="changeQty(₹{index}, -1)">−</button>
            <span class="qty-val">₹{item.qty}</span>
            <button class="qty-btn" onclick="changeQty(₹{index}, 1)">+</button>
          </div>
        </div>
        <button class="ci-remove" onclick="removeItem(₹{index})" aria-label="Remove">✕</button>
      `;
      cartItemsEl.appendChild(el);
    });
  }

  window.changeQty = function (index, delta) {
    cartItems[index].qty += delta;
    if (cartItems[index].qty <= 0) cartItems.splice(index, 1);
    renderCart();
  };

  window.removeItem = function (index) {
    const name = cartItems[index].name;
    cartItems.splice(index, 1);
    renderCart();
    showToast(`₹{name} removed from cart`);
  };

  window.toggleCart = function () {
    const overlay = document.getElementById("cartOverlay");
    const drawer = document.getElementById("cartDrawer");
    overlay.classList.toggle("open");
    drawer.classList.toggle("open");
    document.body.style.overflow = drawer.classList.contains("open")
      ? "hidden"
      : "";
  };

  window.handleCheckout = function () {
    showToast("Redirecting to checkout...");
    setTimeout(() => toggleCart(), 1500);
  };

  /* =========================================================
     TOAST
  ========================================================= */
  let toastTimer;

  window.showToast = function (msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
  };

  /* =========================================================
     CONTACT FORM
  ========================================================= */
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      // Clear previous errors
      document
        .querySelectorAll(".field-err")
        .forEach((el) => (el.textContent = ""));

      let valid = true;

      const fname = document.getElementById("fname");
      const lname = document.getElementById("lname");
      const email = document.getElementById("email");
      const interest = document.getElementById("interest");
      const message = document.getElementById("message");
      const consent = document.getElementById("consent");

      if (!fname.value.trim()) {
        document.getElementById("fnameErr").textContent =
          "First name is required.";
        valid = false;
      }

      if (!lname.value.trim()) {
        document.getElementById("lnameErr").textContent =
          "Last name is required.";
        valid = false;
      }

      if (
        !email.value.trim() ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+₹/.test(email.value)
      ) {
        document.getElementById("emailErr").textContent =
          "Please enter a valid email address.";
        valid = false;
      }

      if (!interest.value) {
        document.getElementById("interestErr").textContent =
          "Please select a category.";
        valid = false;
      }

      if (!message.value.trim() || message.value.trim().length < 15) {
        document.getElementById("messageErr").textContent =
          "Message must be at least 15 characters.";
        valid = false;
      }

      if (!consent.checked) {
        valid = false;
        showToast("Please agree to the terms to continue.");
      }

      if (!valid) return;

      // Simulate submission
      const submitBtn = document.getElementById("submitBtn");
      const submitText = document.getElementById("submitText");
      const submitSpinner = document.getElementById("submitSpinner");
      const formSuccess = document.getElementById("formSuccess");

      submitBtn.disabled = true;
      submitText.classList.add("hidden");
      submitSpinner.classList.remove("hidden");

      await new Promise((r) => setTimeout(r, 1800));

      submitSpinner.classList.add("hidden");
      submitBtn.classList.add("hidden");
      formSuccess.classList.remove("hidden");
      showToast("Message sent! We'll be in touch soon.");
      contactForm.reset();
    });

    // Live validation on blur
    ["fname", "lname", "email", "interest", "message"].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("blur", () => {
        const errEl = document.getElementById(id + "Err");
        if (!errEl) return;
        if (!el.value.trim()) {
          errEl.textContent = "This field is required.";
        } else {
          errEl.textContent = "";
        }
      });
    });
  }

  /* =========================================================
     FOOTER NEWSLETTER
  ========================================================= */
  const footerForm = document.getElementById("footerNewsletterForm");

  if (footerForm) {
    footerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailEl = document.getElementById("fnEmail");
      if (!emailEl.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+₹/.test(emailEl.value)) {
        showToast("Please enter a valid email address.");
        return;
      }
      showToast("✓ Subscribed! Welcome to the Atelior family.");
      emailEl.value = "";
    });
  }

  /* =========================================================
     PARALLAX HERO IMAGE (light)
  ========================================================= */
  const heroBg = document.getElementById("heroBg");

  window.addEventListener(
    "scroll",
    () => {
      if (!heroBg) return;
      const y = window.scrollY * 0.3;
      heroBg.style.transform = `translateY(₹{y}px)`;
    },
    { passive: true },
  );

  /* =========================================================
     MAGNETIC EFFECT
  ========================================================= */
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.3;
      const dy = (e.clientY - cy) * 0.3;
      el.style.transform = `translate(₹{dx}px, ₹{dy}px)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "translate(0,0)";
    });
  });

  /* =========================================================
     FEAT IMAGE TILT
  ========================================================= */
  const featImg = document.getElementById("featImg");

  if (featImg) {
    featImg.closest(".feat-img-frame")?.addEventListener("mousemove", (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
      featImg.style.transform = `perspective(800px) rotateY(₹{x}deg) rotateX(₹{y}deg) scale(1.03)`;
    });

    featImg.closest(".feat-img-frame")?.addEventListener("mouseleave", () => {
      featImg.style.transform =
        "perspective(800px) rotateY(0) rotateX(0) scale(1)";
    });
  }
})();
