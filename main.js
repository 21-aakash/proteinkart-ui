const API_URL = 'https://proteinkart-google-adk-431844677592.europe-west1.run.app/api/products';

let allProducts = [];
let visibleCount = 6;
let currentFilter = 'all';

// ── Fetch Products ──
async function fetchProducts() {
    try {
        const response = await fetch(API_URL);
        allProducts = await response.json();
    } catch (error) {
        console.error('Error fetching products:', error);
        allProducts = [
            { id: 10, name: 'Impact Whey Isolate', brand: 'MyProtein', type: 'isolate', price: 1999, rating: 4.5, rating_count: 340, veg: true, in_stock: true, protein_per_serving: 21, servings: 40, weight_kg: 1, flavour: 'Chocolate', certified: true, image_url: 'https://static.thcdn.com/images/large/webp//productimg/1600/1600/10530911-3964890253457199.jpg' },
            { id: 11, name: 'Perform Whey Protein', brand: 'Nakpro', type: 'whey', price: 2699, rating: 4.2, rating_count: 210, veg: true, in_stock: true, protein_per_serving: 24, servings: 30, weight_kg: 1, flavour: 'Vanilla', certified: true, image_url: 'https://m.media-amazon.com/images/I/71r9W41FqZL._SL1500_.jpg' },
            { id: 19, name: 'Syntha-6 Protein Blend', brand: 'BSN', type: 'blend', price: 4299, rating: 4.6, rating_count: 520, veg: false, in_stock: true, protein_per_serving: 22, servings: 48, weight_kg: 2.27, flavour: 'Cookies & Cream', certified: true, image_url: 'https://m.media-amazon.com/images/I/71Xm3zLgPcL._SL1500_.jpg' },
            { id: 13, name: 'Plant Protein (Pea + Rice)', brand: 'OZiva', type: 'plant', price: 1299, rating: 4.0, rating_count: 180, veg: true, in_stock: true, protein_per_serving: 25, servings: 20, weight_kg: 0.5, flavour: 'Unflavoured', certified: true, image_url: 'https://m.media-amazon.com/images/I/61s0O52tK0L._SL1200_.jpg' },
            { id: 5, name: 'Raw Whey Protein', brand: 'MuscleBlaze', type: 'whey', price: 999, rating: 4.3, rating_count: 890, veg: true, in_stock: true, protein_per_serving: 24, servings: 33, weight_kg: 1, flavour: 'Unflavoured', certified: true, image_url: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=400' },
            { id: 17, name: '100% Whey Professional', brand: 'Scitec Nutrition', type: 'whey', price: 4499, rating: 4.7, rating_count: 310, veg: false, in_stock: true, protein_per_serving: 22, servings: 30, weight_kg: 0.92, flavour: 'Chocolate', certified: true, image_url: 'https://m.media-amazon.com/images/I/61GoyH6+MhL._SL1500_.jpg' },
            { id: 1, name: 'Gold Standard Whey', brand: 'Optimum Nutrition', type: 'whey', price: 4599, rating: 4.8, rating_count: 1200, veg: false, in_stock: true, protein_per_serving: 24, servings: 29, weight_kg: 0.9, flavour: 'Double Rich Chocolate', certified: true, image_url: 'https://m.media-amazon.com/images/I/71JY-sGMf7L._SL1500_.jpg' },
            { id: 3, name: 'Casein Protein', brand: 'Dymatize', type: 'casein', price: 3799, rating: 4.4, rating_count: 400, veg: false, in_stock: true, protein_per_serving: 25, servings: 28, weight_kg: 0.9, flavour: 'Rich Chocolate', certified: true, image_url: 'https://m.media-amazon.com/images/I/71mL2VzxZwL._SL1500_.jpg' },
            { id: 8, name: 'Biozyme Whey Isolate', brand: 'MuscleBlaze', type: 'isolate', price: 3499, rating: 4.5, rating_count: 650, veg: true, in_stock: false, protein_per_serving: 25, servings: 28, weight_kg: 1, flavour: 'Chocolate Hazelnut', certified: true, image_url: 'https://m.media-amazon.com/images/I/61R7u8QFWFL._SL1500_.jpg' },
        ];
    }
    renderProducts();
}

// ── Render Products ──
function renderProducts() {
    const grid = document.getElementById('productGrid');
    let filtered = currentFilter === 'all' ? allProducts : allProducts.filter(p => p.type && p.type.toLowerCase().includes(currentFilter));
    const toShow = filtered.slice(0, visibleCount);
    
    grid.innerHTML = toShow.map((p, i) => {
        let badge = '';
        if (!p.in_stock) badge = '<span class="product-badge out">Sold Out</span>';
        else if (p.veg) badge = '<span class="product-badge veg">🌱 Veg</span>';
        else if (p.rating >= 4.5) badge = '<span class="product-badge">⭐ Top Rated</span>';
        
        const stars = '★'.repeat(Math.floor(p.rating || 4)) + (p.rating % 1 >= 0.5 ? '½' : '');
        
        return `
        <div class="product-card" onclick="openModal(${i})" style="animation: fadeInUp 0.5s ease ${i * 0.08}s both;">
            <div class="product-card-img-wrap">
                ${badge}
                <img src="${p.image_url}" alt="${p.name}" loading="lazy">
            </div>
            <div class="product-info">
                <p class="product-brand">${p.brand || ''}</p>
                <h3>${p.name}</h3>
                <div class="product-rating">
                    <span class="stars">${stars}</span>
                    <span>${p.rating || '4.0'} (${p.rating_count || 0})</span>
                </div>
                <div class="product-meta">
                    <span class="price">₹${(p.price || 0).toLocaleString()}</span>
                    <button class="btn-shop-sm" onclick="event.stopPropagation(); openModal(${i})">Details</button>
                </div>
            </div>
        </div>`;
    }).join('');
    
    const btn = document.getElementById('loadMoreBtn');
    btn.style.display = visibleCount >= filtered.length ? 'none' : 'inline-flex';
}

// ── Filters ──
document.getElementById('filterBar').addEventListener('click', e => {
    if (!e.target.classList.contains('filter-chip')) return;
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    e.target.classList.add('active');
    currentFilter = e.target.dataset.filter;
    visibleCount = 6;
    renderProducts();
});

document.getElementById('loadMoreBtn').addEventListener('click', () => {
    visibleCount += 6;
    renderProducts();
});

// ── Modal ──
function openModal(index) {
    const filtered = currentFilter === 'all' ? allProducts : allProducts.filter(p => p.type && p.type.toLowerCase().includes(currentFilter));
    const p = filtered[index];
    if (!p) return;
    
    document.getElementById('modalImg').src = p.image_url;
    document.getElementById('modalBrand').textContent = p.brand || '';
    document.getElementById('modalName').textContent = p.name;
    document.getElementById('modalRating').innerHTML = `${'★'.repeat(Math.floor(p.rating || 4))} ${p.rating || '4.0'} (${p.rating_count || 0} reviews)`;
    document.getElementById('modalDesc').textContent = `${p.name} by ${p.brand}. ${p.flavour ? p.flavour + ' flavour.' : ''} ${p.weight_kg ? p.weight_kg + 'kg pack.' : ''} Premium quality protein for serious athletes.`;
    
    document.getElementById('modalSpecs').innerHTML = `
        <div class="spec-item"><strong>Protein/Serving</strong>${p.protein_per_serving || '—'}g</div>
        <div class="spec-item"><strong>Servings</strong>${p.servings || '—'}</div>
        <div class="spec-item"><strong>Weight</strong>${p.weight_kg || '—'}kg</div>
        <div class="spec-item"><strong>Flavour</strong>${p.flavour || '—'}</div>
        <div class="spec-item"><strong>Type</strong>${(p.type || '—').toUpperCase()}</div>
        <div class="spec-item"><strong>Certified</strong>${p.certified ? '✅ Yes' : '❌ No'}</div>
    `;
    
    document.getElementById('modalPrice').textContent = `₹${(p.price || 0).toLocaleString()}`;
    const stockEl = document.getElementById('modalStock');
    stockEl.textContent = p.in_stock ? '✅ In Stock' : '❌ Out of Stock';
    stockEl.className = `modal-stock ${p.in_stock ? 'in' : 'out'}`;
    
    document.getElementById('modalOrderBtn').onclick = () => {
        alert(`Connect to the ProteinKart MCP Agent to order "${p.name}" (ID: ${p.id})!\n\nTry saying: "Order 1 unit of product ${p.id}, name: Your Name, email: you@email.com"`);
    };
    
    document.getElementById('productModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('productModal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
});

function closeModal() {
    document.getElementById('productModal').classList.remove('active');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── Navbar scroll ──
window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
    document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 600);
});

// ── Back to top ──
document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Hamburger ──
document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
});

// ── Stat counter animation ──
function animateCounters() {
    document.querySelectorAll('.stat-number[data-target]').forEach(el => {
        const target = parseInt(el.dataset.target);
        let current = 0;
        const increment = target / 40;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = Math.floor(current);
        }, 40);
    });
}

// ── Intersection Observer for animations ──
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            if (entry.target.classList.contains('stats-ticker')) animateCounters();
        }
    });
}, { threshold: 0.2 });

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.step-card, .testimonial-card, .stats-ticker').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
});

// ── Hero particles ──
function createParticles() {
    const container = document.getElementById('heroParticles');
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `position:absolute;width:${Math.random()*4+2}px;height:${Math.random()*4+2}px;background:${Math.random()>.5?'rgba(212,175,55,0.2)':'rgba(10,31,26,0.05)'};border-radius:50%;left:${Math.random()*100}%;top:${Math.random()*100}%;animation:float ${Math.random()*4+4}s ease-in-out infinite;animation-delay:${Math.random()*4}s;`;
        container.appendChild(particle);
    }
}

// ── Init ──
fetchProducts();
createParticles();
