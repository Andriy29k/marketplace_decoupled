const BASE_URL = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? "http://localhost:8080/api"
    : "/api";

async function getProducts() {
    const response = await fetch(`${API_URL}/products`, {
        method: 'GET',
        credentials: 'include'
    });
    return await response.json();
}

export { BASE_URL, getProducts };