import { BASE_URL, apiFetch } from './api.js';

const API_ADMIN = `${BASE_URL}/admin`;

async function loadUsers() {
    try {
        const response = await apiFetch('/admin/users');
        if (!response.ok) throw new Error("Доступ заборонено або сесія вичерпана");

        const users = await response.json();
        renderUsers(users);
    } catch (err) {
        document.getElementById('usersBody').innerHTML = `
            <tr><td colspan="7" style="color:red; text-align:center">
                Помилка: ${err.message}. Переконайтеся, що ви залогінені як адмін.
            </td></tr>`;
    }
}

function renderUsers(users) {
    const body = document.getElementById('usersBody');
    body.innerHTML = users.map(u => `
        <tr>
            <td>${u.id}</td>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>${u.phoneNumber}</td>
            <td>
                <span class="badge ${u.active ? 'badge-active' : 'badge-banned'}">
                    ${u.active ? 'Активний' : 'Забанений'}
                </span>
            </td>
            <td>${u.roles.join(', ')}</td>
            <td>
                <button class="btn-edit" data-id="${u.id}">Ролі</button>
                <button class="${u.active ? 'btn-ban' : 'btn-unban'}" data-id="${u.id}" data-active="${u.active}">
                    ${u.active ? 'Бан' : 'Розбанити'}
                </button>
            </td>
        </tr>
    `).join('');

    body.querySelectorAll('.btn-edit').forEach(btn => {
        btn.onclick = () => openEditModal(btn.dataset.id);
    });
    body.querySelectorAll('.btn-ban, .btn-unban').forEach(btn => {
        btn.onclick = () => toggleBan(btn.dataset.id);
    });
}

async function toggleBan(id) {
    try {
        await apiFetch(`/admin/user/ban/${id}`, { method: 'POST' });
        loadUsers();
    } catch (err) {
        alert("Не вдалося змінити статус користувача");
    }
}

async function openEditModal(userId) {
    try {
        const response = await apiFetch(`/admin/user/${userId}`);
        const data = await response.json();

        document.getElementById('editUserId').value = data.user.id;
        document.getElementById('editUserName').innerText = `Користувач: ${data.user.email}`;

        const rolesList = document.getElementById('rolesList');
        rolesList.innerHTML = data.roles.map(role => `
            <div>
                <input type="checkbox" name="roles" value="${role}" id="r_${role}"
                    ${data.user.roles.includes(role) ? 'checked' : ''}>
                <label for="r_${role}">${role}</label>
            </div>
        `).join('');

        document.getElementById('roleModal').style.display = 'flex';
    } catch (err) {
        alert("Помилка завантаження даних користувача");
    }
}

document.getElementById('editRolesForm').onsubmit = async (e) => {
    e.preventDefault();
    const userId = document.getElementById('editUserId').value;
    const selectedRoles = Array.from(document.querySelectorAll('input[name="roles"]:checked')).map(cb => cb.value);

    const roleMap = {};
    selectedRoles.forEach(r => roleMap[r] = "on");

    const response = await apiFetch(`/admin/user/edit?userId=${userId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(roleMap)
    });

    if (response.ok) {
        closeModal();
        loadUsers();
    } else {
        alert("Не вдалося зберегти ролі");
    }
};

window.closeModal = function() {
    document.getElementById('roleModal').style.display = 'none';
};

loadUsers();