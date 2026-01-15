const API_URL = "http://localhost:8080/api";

async function getProducts() {
    const response = await fetch(`${API_URL}/products`, {
        method: 'GET',
        credentials: 'include'
    });
    return await response.json();
}