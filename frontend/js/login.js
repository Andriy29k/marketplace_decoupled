import { apiFetch } from './api.js';

document.getElementById('loginForm').onsubmit = async (e) => {
    e.preventDefault();
    const errorMsg = document.getElementById('errorMsg');
    errorMsg.style.display = 'none';

    const formData = new URLSearchParams();
    formData.append('username', document.getElementById('email').value);
    formData.append('password', document.getElementById('password').value);

    try {
        const response = await apiFetch('/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: formData
        });

        console.log("Login status:", response.status);

        if (response.ok) {
            window.location.href = 'index.html';
        } else {
            errorMsg.style.display = 'block';
        }
    } catch (error) {
        console.error("Login error:", error);
        alert("Сервер авторизації недоступний. Перевірте Stage Checker.");
    }
};