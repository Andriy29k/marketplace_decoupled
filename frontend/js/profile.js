import { BASE_URL, apiFetch } from './api.js';

async function loadProfile() {
    try {
        const response = await apiFetch('/products');
        const data = await response.json();

        if (!data.user || !data.user.email) {
            alert("Ви не авторизовані!");
            window.location.href = 'login.html';
            return;
        }

        renderProfile(data.user);
    } catch (error) {
        console.error("Profile load error:", error);
    }
}

function renderProfile(user) {
    document.getElementById('userInfo').innerHTML = `
        <h1>${user.name}</h1>
        <p>📧 ${user.email} | 📞 ${user.phoneNumber}</p>
    `;

    const grid = document.getElementById('myProducts');
    const products = user.products || [];

    if (products.length === 0) {
        grid.innerHTML = "<p>Ви ще не додали жодного товару.</p>";
        return;
    }

    grid.innerHTML = products.map(p => `
        <div class="product-card">
            <img class="product-img" src="${p.previewImageId ? BASE_URL + '/images/' + p.previewImageId : 'https://via.placeholder.com/300x200'}" alt="${p.title}">
            <div class="product-info">
                <h3 style="margin:0">${p.title}</h3>
                <div style="color:var(--primary); font-weight:bold; margin: 5px 0;">${p.price} грн</div>
                <button class="btn-delete" data-id="${p.id}">Видалити</button>
            </div>
        </div>
    `).join('');

    grid.querySelectorAll('.btn-delete').forEach(btn => {
        btn.onclick = () => deleteProduct(btn.dataset.id);
    });
}

async function deleteProduct(id) {
    if (!confirm("Ви впевнені, що хочете видалити цей товар?")) return;

    try {
        const response = await apiFetch(`/products/delete/${id}`, {
            method: 'POST'
        });

        if (response.ok) {
            window.location.reload();
        } else {
            alert("Помилка при видаленні.");
        }
    } catch (e) {
        alert("Сервер не відповідає.");
    }
}

loadProfile();