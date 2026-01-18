import { apiFetch } from './api.js';

document.getElementById('regForm').onsubmit = async (e) => {
    e.preventDefault();

    const userDto = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phoneNumber: document.getElementById('phoneNumber').value,
        password: document.getElementById('password').value
    };

    try {
        const response = await apiFetch('/registration', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userDto)
        });

        if (response.ok) {
            alert("Реєстрація успішна! Тепер увійдіть.");
            window.location.href = 'login.html';
        } else {
            const errorData = await response.json().catch(() => ({}));
            alert(errorData.message || "Помилка реєстрації. Можливо, такий email вже існує.");
        }
    } catch (error) {
        console.error("Registration error:", error);
        alert("Сервер недоступний. Перевірте з'єднання.");
    }
};