import { BASE_URL, apiFetch } from './api.js';

const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

async function loadProduct() {
    if (!productId) {
        document.body.innerHTML = "<h2>Товар не знайдено</h2>";
        return;
    }

    try {
        const response = await apiFetch(`/products/${productId}`);
        const data = await response.json();
        renderProduct(data);
    } catch (error) {
        console.error(error);
        document.getElementById('productContainer').innerHTML = "<p style='color:red'>Помилка завантаження</p>";
    }
}

function renderProduct(data) {
    const p = data.product;
    const images = data.images || [];

    const mainPhotoUrl = images.length > 0
        ? `${BASE_URL}/images/${images[0].id}`
        : 'https://via.placeholder.com/600x400?text=No+Image';

    const container = document.getElementById('productContainer');
    container.innerHTML = `
        <div class="gallery-section">
            <a href="index.html" class="btn-back">← На головну</a>
            <img id="mainImage" src="${mainPhotoUrl}" class="main-img" alt="${p.title}">

            <div class="thumbnails">
                ${images.map((img, index) => `
                    <img src="${BASE_URL}/images/${img.id}"
                         class="thumb ${index === 0 ? 'active' : ''}"
                         onclick="changePhoto(this)">
                `).join('')}
            </div>
        </div>

        <div class="info-section">
            <h1>${p.title}</h1>
            <p class="city">📍 ${p.city}</p>
            <div class="price">${p.price} грн</div>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
            <h3>Опис товару</h3>
            <p class="description">${p.description || 'Опис відсутній'}</p>
        </div>
    `;
}

window.changePhoto = function(el) {
    document.getElementById('mainImage').src = el.src;
    document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
};

loadProduct();