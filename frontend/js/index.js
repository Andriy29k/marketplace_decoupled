import { BASE_URL, apiFetch } from './api.js';

async function init() {
    await applyStageConfig();
    await fetchProducts();
}

document.getElementById('searchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

window.handleSearch = async () => {
    const query = document.getElementById('searchInput').value;
    await fetchProducts(query);
};

window.clearSearch = async () => {
    document.getElementById('searchInput').value = '';
    await fetchProducts();
};

async function fetchProducts(title = "") {
    try {
        let endpoint = '/products';
        if (title) endpoint += `?title=${encodeURIComponent(title)}`;

        const response = await apiFetch(endpoint);
        const data = await response.json();

        renderProducts(data.products);
        updateUI(data.user);
    } catch (error) {
        console.error("Fetch error:", error);
        document.getElementById('productGrid').innerHTML = "<p style='color:red'>Помилка завантаження товарів</p>";
    }
}

function renderProducts(products) {
    const grid = document.getElementById('productGrid');
    if (!products || products.length === 0) {
        grid.innerHTML = "<p>Нічого не знайдено за вашим запитом.</p>";
        return;
    }
    grid.innerHTML = products.map(p => `
        <div class="product-card" onclick="location.href='product.html?id=${p.id}'">
            <img class="product-img" src="${p.previewImageId ? BASE_URL + '/images/' + p.previewImageId : 'https://via.placeholder.com/300x200'}" alt="${p.title}">
            <div class="product-info">
                <h3>${p.title}</h3>
                <p style="color:#64748b; font-size:0.9rem;">📍 ${p.city}</p>
                <div class="price">${p.price} грн</div>
            </div>
        </div>
    `).join('');
}

function updateUI(user) {
    const authNav = document.getElementById('authNav');
    if (user && user.email) {
        authNav.innerHTML = `
            ${user.roles && user.roles.includes('ROLE_ADMIN') ? '<button class="outline" style="color:red; border-color:red" onclick="location.href=\'admin.html\'">Адмінка</button>' : ''}
            <span class="user-info">Привіт, ${user.name}</span>
            <button class="outline" onclick="location.href='profile.html'">Профіль</button>
            <button class="btn-logout" id="logoutBtn">Вийти</button>
        `;
        document.getElementById('logoutBtn').onclick = logout;
    }
}

async function applyStageConfig() {
    try {
        const response = await apiFetch('/config/theme');
        const config = await response.json();
        if (config.backgroundColor) document.documentElement.style.setProperty('--bg', config.backgroundColor);
        if (config.stageName) {
            const badge = document.getElementById('stageBadge');
            badge.innerText = `Stage: ${config.stageName}`;
            badge.style.display = 'block';
            badge.style.background = config.stageName.toLowerCase().includes('prod') ? '#ef4444' : '#2563eb';
        }
    } catch (e) {}
}

async function logout() {
    await apiFetch('/logout', { method: 'POST' });
    location.reload();
}

init();