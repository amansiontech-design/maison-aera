const catalog = [
    {
        id: 1,
        title: "Obsidian Double-Breasted Coat",
        category: "outerwear",
        price: 34900,
        img: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85",
        desc: "Structured coat with clean lapels, horn buttons, and a relaxed tailored cut.",
        fabric: "Composition: Heavyweight Wool Blend • Dry Clean Only"
    },
    {
        id: 2,
        title: "Silk Bias Slip Gown",
        category: "evening",
        price: 27500,
        img: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85",
        desc: "Bias-cut evening gown designed for fluid movement and a subtle sheen.",
        fabric: "Composition: Silk Satin • Specialist Care"
    },
    {
        id: 3,
        title: "Structured Wool Blazer",
        category: "tailoring",
        price: 22400,
        img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85",
        desc: "Tailored blazer with crisp shoulder line and full interior lining.",
        fabric: "Composition: Woven Suiting Wool • Dry Clean"
    },
    {
        id: 4,
        title: "Sandstorm Belted Trench",
        category: "outerwear",
        price: 31200,
        img: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=900&q=85",
        desc: "Classic belted trench silhouette with storm flap and adjustable waist tie.",
        fabric: "Composition: Cotton Twill • Weather-Resistant Finish"
    },
    {
        id: 5,
        title: "Nocturne Velvet Column Dress",
        category: "evening",
        price: 25800,
        img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=85",
        desc: "Minimalist column dress with soft drape suited for evening occasions.",
        fabric: "Composition: Velvet Blend • Gentle Care"
    },
    {
        id: 6,
        title: "Pleated Atelier Trouser",
        category: "tailoring",
        price: 16900,
        img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85",
        desc: "High-rise wide-leg trousers with clean front pleats and tailored drape.",
        fabric: "Composition: Tailored Blend • Dry Clean Recommended"
    },
    {
        id: 7,
        title: "Cashmere Crewneck Knit",
        category: "tailoring",
        price: 14500,
        img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85",
        desc: "Soft fine-knit pullover with ribbed collar, cuffs, and hem.",
        fabric: "Composition: Soft Knit Yarn • Gentle Hand/Dry Care"
    },
    {
        id: 8,
        title: "Ivory Draped Cape Coat",
        category: "outerwear",
        price: 38000,
        img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",
        desc: "Editorial cape-inspired coat offering generous volume and clean lines.",
        fabric: "Composition: Brushed Wool Blend • Dry Clean Only"
    }
];

const lookbookSlides = [
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=1200&q=85"
];

let activeCategory = "all";
let selectedSize = "S";
let bag = [];
let savedIds = [];

const formatINR = (num) => "₹" + Number(num).toLocaleString("en-IN");

function renderCatalog() {
    const grid = document.getElementById("products-grid");
    const query = document.getElementById("search-input").value.trim().toLowerCase();
    const sortBy = document.getElementById("sort-select").value;

    let list = catalog.filter((item) => {
        const matchCat = activeCategory === "all" || item.category === activeCategory;
        const matchSearch =
            item.title.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query);
        return matchCat && matchSearch;
    });

    if (sortBy === "price-asc") {
        list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
        list = [...list].sort((a, b) => b.price - a.price);
    }

    if (!list.length) {
        grid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: var(--text-secondary); padding: 40px 0;">No garments matched your filter.</p>`;
        return;
    }

    grid.innerHTML = list
        .map((item) => {
            const isSaved = savedIds.includes(item.id);
            return `
            <article class="card">
                <div class="card-media">
                    <img src="${item.img}" alt="${item.title}" loading="lazy">
                    <button class="save-btn ${isSaved ? "saved" : ""}" onclick="toggleSave(${item.id})" aria-label="Save piece">
                        <i class="${isSaved ? "fa-solid" : "fa-regular"} fa-heart"></i>
                    </button>
                    <div class="card-actions">
                        <button class="card-btn light" onclick="openQuickView(${item.id})">Quick View</button>
                        <button class="card-btn gold" onclick="addToBag(${item.id}, 'S')">Add Bag</button>
                    </div>
                </div>
                <div class="card-body">
                    <span class="card-cat">${item.category}</span>
                    <h3 class="card-title">${item.title}</h3>
                    <div class="card-price">${formatINR(item.price)}</div>
                </div>
            </article>
        `;
        })
        .join("");
}

function toggleSave(id) {
    if (savedIds.includes(id)) {
        savedIds = savedIds.filter((itemId) => itemId !== id);
        showToast("Removed from saved pieces");
    } else {
        savedIds.push(id);
        showToast("Saved to personal edit");
    }
    document.getElementById("saved-count").textContent = savedIds.length;
    renderCatalog();
    renderSavedList();
}

function openSavedModal() {
    renderSavedList();
    document.getElementById("saved-modal").classList.add("open");
}

function closeSavedModal() {
    document.getElementById("saved-modal").classList.remove("open");
}

function renderSavedList() {
    const container = document.getElementById("saved-list");
    const items = catalog.filter((p) => savedIds.includes(p.id));
    if (!items.length) {
        container.innerHTML = `<p style="color: var(--text-secondary); padding: 24px 0;">No saved garments yet.</p>`;
        return;
    }

    container.innerHTML = items
        .map(
            (item) => `
        <div class="saved-row">
            <img src="${item.img}" alt="${item.title}">
            <div class="saved-meta">
                <strong>${item.title}</strong>
                <span>${formatINR(item.price)}</span>
            </div>
            <button class="btn-primary" style="padding: 8px 14px;" onclick="addToBag(${item.id}, 'S'); closeSavedModal();">Add</button>
        </div>
    `
        )
        .join("");
}

function filterCategory(category, btn) {
    activeCategory = category;
    document.querySelectorAll(".filter-pill").forEach((el) => el.classList.remove("active"));
    btn.classList.add("active");
    renderCatalog();
}

function setLookbook(index, cardEl) {
    document.querySelectorAll(".chapter-card").forEach((c) => c.classList.remove("active"));
    cardEl.classList.add("active");
    const img = document.getElementById("lookbook-img");
    img.style.opacity = "0.35";
    setTimeout(() => {
        img.src = lookbookSlides[index];
        img.style.opacity = "1";
    }, 180);
}

function openQuickView(id) {
    const item = catalog.find((p) => p.id === id);
    if (!item) return;

    selectedSize = "S";
    document.querySelectorAll(".size-btn").forEach((b) => {
        b.classList.toggle("active", b.textContent === "S");
    });

    document.getElementById("qv-img").src = item.img;
    document.getElementById("qv-img").alt = item.title;
    document.getElementById("qv-category").textContent = item.category;
    document.getElementById("qv-title").textContent = item.title;
    document.getElementById("qv-price").textContent = formatINR(item.price);
    document.getElementById("qv-desc").textContent = item.desc;
    document.getElementById("qv-fabric").textContent = item.fabric;

    const addBtn = document.getElementById("qv-add-btn");
    addBtn.onclick = () => {
        addToBag(item.id, selectedSize);
        closeQuickView();
    };

    document.getElementById("quick-view-modal").classList.add("open");
}

function closeQuickView() {
    document.getElementById("quick-view-modal").classList.remove("open");
}

function closeModalOnBackdrop(e, modalId) {
    if (e.target.id === modalId) {
        document.getElementById(modalId).classList.remove("open");
    }
}

function selectSize(btn, size) {
    selectedSize = size;
    document.querySelectorAll(".size-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
}

function addToBag(id, size = "S") {
    const product = catalog.find((p) => p.id === id);
    if (!product) return;

    const existing = bag.find((entry) => entry.id === id && entry.size === size);
    if (existing) {
        existing.qty += 1;
    } else {
        bag.push({ ...product, size, qty: 1 });
    }

    updateBag();
    showToast(`${product.title} (${size}) added`);
}

function changeQty(index, delta) {
    bag[index].qty += delta;
    if (bag[index].qty <= 0) {
        bag.splice(index, 1);
    }
    updateBag();
}

function updateBag() {
    const totalQty = bag.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

    document.getElementById("cart-count").textContent = totalQty;
    document.getElementById("drawer-count").textContent = totalQty;
    document.getElementById("cart-subtotal").textContent = formatINR(subtotal);

    const container = document.getElementById("cart-items");
    if (!bag.length) {
        container.innerHTML = `<p style="color: var(--text-secondary); text-align: center; margin-top: 48px;">Your shopping bag is currently empty.</p>`;
        return;
    }

    container.innerHTML = bag
        .map(
            (item, idx) => `
        <div class="bag-item">
            <img src="${item.img}" alt="${item.title}">
            <div class="bag-meta">
                <h4>${item.title}</h4>
                <div class="bag-sub">Size: ${item.size} • ${formatINR(item.price)}</div>
                <div class="qty-controls">
                    <button onclick="changeQty(${idx}, -1)">−</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${idx}, 1)">+</button>
                </div>
            </div>
        </div>
    `
        )
        .join("");
}

function toggleCart() {
    document.getElementById("cart-drawer").classList.toggle("open");
    document.getElementById("drawer-backdrop").classList.toggle("open");
}

function handleCheckout() {
    if (!bag.length) {
        showToast("Add items to your bag first");
        return;
    }
    const total = document.getElementById("cart-subtotal").textContent;
    alert(`Prototype Checkout Complete — Order Value: ${total}`);
    bag = [];
    updateBag();
    toggleCart();
}

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

window.addEventListener("scroll", () => {
    const doc = document.documentElement;
    const scrolled = doc.scrollTop / (doc.scrollHeight - doc.clientHeight || 1);
    document.getElementById("scroll-progress").style.width = `${Math.min(100, Math.max(0, scrolled * 100))}%`;
});

renderCatalog();
updateBag();