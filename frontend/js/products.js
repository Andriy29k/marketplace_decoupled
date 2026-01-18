import { BASE_URL, apiFetch } from './api.js';

document.getElementById('productForm').onsubmit = async (e) => {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    btn.disabled = true;
    btn.innerText = "Завантаження...";

    const formData = new FormData();
    formData.append('title', document.getElementById('title').value);
    formData.append('price', document.getElementById('price').value);
    formData.append('city', document.getElementById('city').value);
    formData.append('description', document.getElementById('description').value);

    ['file1', 'file2', 'file3'].forEach(id => {
        const file = document.getElementById(id).files[0];
        if (file) formData.append(id, file);
    });

    try {
        const response = await apiFetch('/products/create', {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            alert("Товар успішно додано!");
            location.href = 'profile.html';
        } else if (response.status === 401 || response.status === 403) {
            alert("Потрібна авторизація.");
            location.href = 'login.html';
        } else {
            alert("Помилка при створенні.");
        }
    } catch (error) {
        console.error(error);
        alert("Сервер недоступний.");
    } finally {
        btn.disabled = false;
        btn.innerText = "Опублікувати";
    }
};