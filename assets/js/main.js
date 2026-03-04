const WA_NUMBER = "919876543210";

const CATEGORY_MAP = {
  paper: "Paper Products",
  plastic: "Plastic Products",
  cleaning: "Cleaning & Hygiene",
  kitchen: "Kitchen Supplies",
  packaging: "Packaging & Foils",
  tissues: "Tissues & Wipes"
};

const CATEGORY_BADGE_CLASS = {
  paper: "badge-paper",
  plastic: "badge-plastic",
  cleaning: "badge-cleaning",
  kitchen: "badge-kitchen",
  packaging: "badge-packaging",
  tissues: "badge-tissues"
};

const CATEGORY_COLOR = {
  paper: "linear-gradient(135deg, #4a4a4a, #000000)",
  plastic: "linear-gradient(135deg, #4a4a4a, #000000)",
  cleaning: "linear-gradient(135deg, #4a4a4a, #000000)",
  kitchen: "linear-gradient(135deg, #4a4a4a, #000000)",
  packaging: "linear-gradient(135deg, #4a4a4a, #000000)",
  tissues: "linear-gradient(135deg, #4a4a4a, #000000)"
};

const PRODUCTS = [
  { id: "p1", name: "Paper Cafe Cups (100ml)", pack: "Pack of 100", price: 450, category: "paper", emoji: "â˜•", stock: true, popular: true, isNew: false },
  { id: "p2", name: "Paper Cafe Cups (200ml)", pack: "Pack of 100", price: 550, category: "paper", emoji: "ðŸ¥¤", stock: true, popular: true, isNew: true },
  { id: "p3", name: "Paper Dishes (round, 7 inch)", pack: "Pack of 50", price: 380, category: "paper", emoji: "ðŸ½ï¸", stock: true, popular: false, isNew: false },
  { id: "p4", name: "Paper Dishes (oval, 10 inch)", pack: "Pack of 50", price: 420, category: "paper", emoji: "ðŸ›", stock: true, popular: false, isNew: false },
  { id: "p5", name: "Paper Straws", pack: "Pack of 200", price: 299, category: "paper", emoji: "ðŸ§ƒ", stock: true, popular: false, isNew: true },
  { id: "p6", name: "Paper Bags (brown)", pack: "Pack of 100", price: 350, category: "paper", emoji: "ðŸ›ï¸", stock: true, popular: true, isNew: false },

  { id: "p7", name: "Plastic Glasses (200ml clear)", pack: "Pack of 100", price: 320, category: "plastic", emoji: "ðŸ¥›", stock: true, popular: true, isNew: false },
  { id: "p8", name: "Plastic Glasses (300ml)", pack: "Pack of 100", price: 380, category: "plastic", emoji: "ðŸ¥¤", stock: true, popular: false, isNew: false },
  { id: "p9", name: "Plastic Containers with lid (500ml)", pack: "Pack of 50", price: 650, category: "plastic", emoji: "ðŸ¥¡", stock: true, popular: true, isNew: true },
  { id: "p10", name: "Plastic Containers (1000ml)", pack: "Pack of 50", price: 850, category: "plastic", emoji: "ðŸ“¦", stock: true, popular: false, isNew: false },
  { id: "p11", name: "Plastic Spoons", pack: "Pack of 100", price: 180, category: "plastic", emoji: "ðŸ¥„", stock: true, popular: false, isNew: false },
  { id: "p12", name: "Plastic Forks", pack: "Pack of 100", price: 180, category: "plastic", emoji: "ðŸ´", stock: false, popular: false, isNew: false },

  { id: "p13", name: "Phenyl Concentrate (5L)", pack: "5 Liter", price: 480, category: "cleaning", emoji: "ðŸ§´", stock: true, popular: true, isNew: false },
  { id: "p14", name: "Dishwash Liquid (5L)", pack: "5 Liter", price: 420, category: "cleaning", emoji: "ðŸ«§", stock: true, popular: true, isNew: false },
  { id: "p15", name: "Handwash Liquid (5L)", pack: "5 Liter", price: 390, category: "cleaning", emoji: "ðŸ§¼", stock: true, popular: false, isNew: true },
  { id: "p16", name: "Floor Cleaner (5L)", pack: "5 Liter", price: 350, category: "cleaning", emoji: "ðŸ§½", stock: true, popular: false, isNew: false },
  { id: "p17", name: "Sanitizer (1L)", pack: "1 Liter", price: 280, category: "cleaning", emoji: "ðŸ§ª", stock: true, popular: false, isNew: false },
  { id: "p18", name: "Toilet Cleaner (1L)", pack: "1 Liter", price: 220, category: "cleaning", emoji: "ðŸš¿", stock: false, popular: false, isNew: false },

  { id: "p19", name: "Wooden Spoons pack (50 pcs)", pack: "Pack of 50", price: 250, category: "kitchen", emoji: "ðŸ¥„", stock: true, popular: false, isNew: true },
  { id: "p20", name: "Wooden Forks pack (50 pcs)", pack: "Pack of 50", price: 250, category: "kitchen", emoji: "ðŸ´", stock: true, popular: false, isNew: false },
  { id: "p21", name: "Wooden Coffee Stirrers (200 pcs)", pack: "Pack of 200", price: 180, category: "kitchen", emoji: "â˜•", stock: true, popular: true, isNew: false },
  { id: "p22", name: "Bamboo Skewers (100 pcs)", pack: "Pack of 100", price: 150, category: "kitchen", emoji: "ðŸ¢", stock: true, popular: false, isNew: false },

  { id: "p23", name: "Silver Foil Roll (9 inch x 100m)", pack: "Single Roll", price: 680, category: "packaging", emoji: "ðŸ§»", stock: true, popular: true, isNew: false },
  { id: "p24", name: "Cling Wrap Roll (12 inch x 100m)", pack: "Single Roll", price: 450, category: "packaging", emoji: "ðŸ“œ", stock: true, popular: false, isNew: false },
  { id: "p25", name: "Butter Paper Roll", pack: "Single Roll", price: 320, category: "packaging", emoji: "ðŸ“„", stock: true, popular: false, isNew: true },
  { id: "p26", name: "Zip Lock Bags (100 pcs)", pack: "Pack of 100", price: 280, category: "packaging", emoji: "ðŸ‘œ", stock: true, popular: false, isNew: false },

  { id: "p27", name: "Facial Tissues box (200 pulls)", pack: "Single Box", price: 120, category: "tissues", emoji: "ðŸ¤§", stock: true, popular: true, isNew: false },
  { id: "p28", name: "Kitchen Tissue Roll (2-ply, 6 pack)", pack: "Pack of 6", price: 280, category: "tissues", emoji: "ðŸ§»", stock: true, popular: false, isNew: false },
  { id: "p29", name: "Napkins pack (100 pcs)", pack: "Pack of 100", price: 160, category: "tissues", emoji: "ðŸ«“", stock: true, popular: true, isNew: false }
];

const CART = {};
let filteredProducts = [...PRODUCTS];

function formatINR(value) {
  return `₹${value.toLocaleString("en-IN")}`;
}

function initCommonAnimations() {
  if (typeof gsap === "undefined") {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray(".reveal-up").forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 40,
      duration: 0.9,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%"
      }
    });
  });
}

function initHomePage() {
  if (!document.querySelector(".hero-scene")) {
    return;
  }

  if (typeof gsap !== "undefined") {
    gsap.from(".hero-copy > *", {
      y: 35,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: "power3.out"
    });

    const orbit = document.querySelector(".orbit");
    gsap.to(orbit, {
      rotationY: 360,
      duration: 24,
      repeat: -1,
      ease: "none"
    });

    gsap.utils.toArray(".product-orbit-card").forEach((card, i) => {
      gsap.from(card, {
        opacity: 0,
        x: (i % 2 === 0 ? -1 : 1) * (180 + i * 10),
        y: 120,
        rotation: i * 15,
        duration: 1.1,
        delay: i * 0.12,
        ease: "back.out(1.2)"
      });

      gsap.to(card, {
        y: "+=12",
        rotationX: "+=7",
        rotationY: "+=8",
        duration: 2.2 + i * 0.24,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });
    });

    gsap.utils.toArray(".feature-card").forEach((card) => {
      card.addEventListener("mouseenter", () => {
        gsap.to(card, { y: -8, boxShadow: "0 20px 42px rgba(0,0,0,0.2)", duration: 0.24 });
      });
      card.addEventListener("mouseleave", () => {
        gsap.to(card, { y: 0, boxShadow: "0 16px 40px rgba(0,0,0,0.12)", duration: 0.24 });
      });
    });
  }

    document.querySelectorAll("[data-count]").forEach((counter) => {
      const target = Number(counter.dataset.count || 0);
      const state = { value: 0 };
      gsap.to(state, {
        value: target,
        duration: 2.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: counter,
          start: "top 90%"
        },
        onUpdate: () => {
          counter.textContent = Math.floor(state.value);
        }
      });
    });
  }
}

function syncMirrorFilters() {
  const desktopChecks = document.querySelectorAll(".desktop-filter .category-check");
  const mobileChecks = document.querySelectorAll(".mobile-filter .category-check");
  desktopChecks.forEach((el) => {
    el.addEventListener("change", () => {
      const twin = document.querySelector(`.mobile-filter .category-check[value="${el.value}"]`);
      if (twin) twin.checked = el.checked;
      applyFilters();
    });
  });
  mobileChecks.forEach((el) => {
    el.addEventListener("change", () => {
      const twin = document.querySelector(`.desktop-filter .category-check[value="${el.value}"]`);
      if (twin) twin.checked = el.checked;
      applyFilters();
    });
  });

  ["sortByDesktop", "sortByMobile", "availabilityDesktop", "availabilityMobile", "priceRangeDesktop", "priceRangeMobile"].forEach((id) => {
    const elem = document.getElementById(id);
    if (!elem) return;
    elem.addEventListener("input", () => {
      if (id.includes("Desktop")) {
        const twin = document.getElementById(id.replace("Desktop", "Mobile"));
        if (twin) twin.value = elem.value;
        if (id.includes("availability")) {
          if (twin) twin.checked = elem.checked;
        }
      }
      if (id.includes("Mobile")) {
        const twin = document.getElementById(id.replace("Mobile", "Desktop"));
        if (twin) twin.value = elem.value;
        if (id.includes("availability")) {
          if (twin) twin.checked = elem.checked;
        }
      }
      applyFilters();
    });
    elem.addEventListener("change", applyFilters);
  });
}

function getActiveCategories() {
  return Array.from(document.querySelectorAll(".desktop-filter .category-check:checked")).map((el) => el.value);
}

function getFilterState() {
  const search = document.getElementById("searchInput")?.value.trim().toLowerCase() || "";
  const categories = getActiveCategories();
  const sortBy = document.getElementById("sortByDesktop")?.value || "default";
  const priceMax = Number(document.getElementById("priceRangeDesktop")?.value || 5000);
  const inStockOnly = document.getElementById("availabilityDesktop")?.checked || false;
  return { search, categories, sortBy, priceMax, inStockOnly };
}

function productMatches(product, state) {
  const text = `${product.name} ${product.pack} ${CATEGORY_MAP[product.category]}`.toLowerCase();
  const searchOk = !state.search || text.includes(state.search);
  const categoryOk = state.categories.length === 0 || state.categories.includes(product.category);
  const priceOk = product.price <= state.priceMax;
  const stockOk = !state.inStockOnly || product.stock;
  return searchOk && categoryOk && priceOk && stockOk;
}

function sortProducts(list, sortBy) {
  const sorted = [...list];
  if (sortBy === "low-high") sorted.sort((a, b) => a.price - b.price);
  if (sortBy === "high-low") sorted.sort((a, b) => b.price - a.price);
  if (sortBy === "newest") sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
  if (sortBy === "popular") sorted.sort((a, b) => Number(b.popular) - Number(a.popular));
  return sorted;
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const resultCount = document.getElementById("resultCount");
  if (!grid) return;

  if (resultCount) {
    resultCount.textContent = `${filteredProducts.length} products`;
  }

  if (filteredProducts.length === 0) {
    grid.innerHTML = `<div class="col-12"><div class="alert alert-warning">No products found for the current filter selection.</div></div>`;
    return;
  }

  grid.innerHTML = filteredProducts.map((p) => `
    <div class="col-md-6 col-xl-4 d-flex">
      <div class="product-card w-100 reveal-up">
        <div class="product-thumb" style="background:${CATEGORY_COLOR[p.category]}">${p.emoji}</div>
        <div class="quick-overlay">
          <span>Quick View: ${p.name}</span>
        </div>
        <div class="product-body">
          <span class="badge badge-category ${CATEGORY_BADGE_CLASS[p.category]}">${CATEGORY_MAP[p.category]}</span>
          <h5 class="fw-bold mb-1">${p.name}</h5>
          <p class="text-secondary mb-2">${p.pack}</p>
          <div class="d-flex justify-content-between align-items-center mb-3">
            <strong class="text-dark">${formatINR(p.price)}</strong>
            <span class="badge stock-badge ${p.stock ? "stock-in" : "stock-out"}">${p.stock ? "In Stock" : "Out of Stock"}</span>
          </div>
          <div class="d-flex align-items-center justify-content-between gap-2">
            <div class="qty-control" data-id="${p.id}">
              <button type="button" class="qty-minus">-</button>
              <input type="text" class="qty-input" value="1" inputmode="numeric" />
              <button type="button" class="qty-plus">+</button>
            </div>
            <button type="button" class="btn btn-gold btn-sm add-order-btn" data-id="${p.id}" ${!p.stock ? "disabled" : ""}>Add to Order</button>
          </div>
        </div>
      </div>
    </div>
  `).join("");

  hookQuantityControls();
  hookAddButtons();
  initCommonAnimations();
}

function hookQuantityControls() {
  document.querySelectorAll(".qty-control").forEach((control) => {
    const input = control.querySelector(".qty-input");
    control.querySelector(".qty-minus").addEventListener("click", () => {
      const current = Math.max(1, Number(input.value) || 1);
      input.value = Math.max(1, current - 1);
    });
    control.querySelector(".qty-plus").addEventListener("click", () => {
      const current = Math.max(1, Number(input.value) || 1);
      input.value = current + 1;
    });
    input.addEventListener("input", () => {
      const clean = String(input.value).replace(/[^\d]/g, "");
      input.value = clean === "" ? "1" : String(Math.max(1, Number(clean)));
    });
  });
}

function hookAddButtons() {
  document.querySelectorAll(".add-order-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.id;
      const card = button.closest(".product-card");
      const qtyInput = card.querySelector(".qty-input");
      const qty = Math.max(1, Number(qtyInput.value) || 1);
      addToCart(id, qty);
      button.textContent = "Added";
      setTimeout(() => {
        button.textContent = "Add to Order";
      }, 900);
    });
  });
}

function addToCart(productId, qty) {
  CART[productId] = (CART[productId] || 0) + qty;
  renderCart();
}

function removeFromCart(productId) {
  delete CART[productId];
  renderCart();
}

function getCartRows() {
  return Object.entries(CART).map(([id, qty]) => {
    const product = PRODUCTS.find((p) => p.id === id);
    return { product, qty, subtotal: product.price * qty };
  });
}

function renderCart() {
  const rows = getCartRows();
  const cartCount = rows.reduce((sum, row) => sum + row.qty, 0);
  const total = rows.reduce((sum, row) => sum + row.subtotal, 0);
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const floatingCount = document.getElementById("floatingCartCount");

  if (floatingCount) floatingCount.textContent = cartCount;
  if (cartTotal) cartTotal.textContent = formatINR(total);

  if (!cartItems) return;
  if (rows.length === 0) {
    cartItems.innerHTML = `<p class="text-secondary">Your order cart is empty.</p>`;
    return;
  }

  cartItems.innerHTML = rows.map((row) => `
    <div class="cart-line">
      <div class="d-flex justify-content-between">
        <strong>${row.product.name}</strong>
        <button type="button" class="btn btn-sm btn-link text-danger p-0 remove-cart" data-id="${row.product.id}"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="small text-secondary">${row.qty} x ${formatINR(row.product.price)} = ${formatINR(row.subtotal)}</div>
    </div>
  `).join("");

  document.querySelectorAll(".remove-cart").forEach((btn) => {
    btn.addEventListener("click", () => removeFromCart(btn.dataset.id));
  });
}

function applyFilters() {
  const state = getFilterState();
  const priceTextDesktop = document.getElementById("priceValueDesktop");
  const priceTextMobile = document.getElementById("priceValueMobile");
  if (priceTextDesktop) priceTextDesktop.textContent = formatINR(state.priceMax);
  if (priceTextMobile) priceTextMobile.textContent = formatINR(state.priceMax);
  filteredProducts = sortProducts(PRODUCTS.filter((p) => productMatches(p, state)), state.sortBy);
  renderProducts();
}

function buildWhatsAppMessage() {
  const rows = getCartRows();
  if (rows.length === 0) {
    alert("Please add at least one product to your order.");
    return null;
  }

  const requiredFields = ["customerName", "customerPhone", "businessName", "deliveryAddress"];
  let valid = true;
  requiredFields.forEach((id) => {
    const field = document.getElementById(id);
    if (!field || !field.value.trim()) {
      valid = false;
      field?.classList.add("is-invalid");
    } else {
      field.classList.remove("is-invalid");
    }
  });

  if (!valid) {
    alert("Please complete all required order details.");
    return null;
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const business = document.getElementById("businessName").value.trim();
  const address = document.getElementById("deliveryAddress").value.trim();
  const notes = document.getElementById("specialInstructions").value.trim();
  const total = rows.reduce((sum, row) => sum + row.subtotal, 0);

  const productLines = rows.map((row, idx) =>
    `${idx + 1}. ${row.product.name} | Qty: ${row.qty} | ${formatINR(row.product.price)} | Subtotal: ${formatINR(row.subtotal)}`
  ).join("\n");

  const plainMessage =
    `New Bulk Order Request - SupplyPro\n\n` +
    `Customer Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Business Name: ${business}\n` +
    `Delivery Address: ${address}\n` +
    `Special Instructions: ${notes || "None"}\n\n` +
    `Order Items:\n${productLines}\n\n` +
    `Order Total: ${formatINR(total)}`;

  return encodeURIComponent(plainMessage);
}

function initProductsPage() {
  if (!document.getElementById("productGrid")) {
    return;
  }

  document.getElementById("searchInput")?.addEventListener("input", applyFilters);
  syncMirrorFilters();
  applyFilters();
  renderCart();

  document.getElementById("sendWhatsappOrder")?.addEventListener("click", () => {
    const message = buildWhatsAppMessage();
    if (!message) return;
    const url = `https://wa.me/${WA_NUMBER}?text=${message}`;
    window.open(url, "_blank");
  });
}

function initFooterYear() {
  document.querySelectorAll(".year").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initFooterYear();
  initCommonAnimations();
  initHomePage();
  initProductsPage();
});


