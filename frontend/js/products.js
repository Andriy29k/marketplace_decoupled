document.getElementById('productForm').onsubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title', document.getElementById('title').value);
    formData.append('price', document.getElementById('price').value);
    formData.append('description', document.getElementById('description').value);
    formData.append('city', document.getElementById('city').value);

    const fileInput = document.getElementById('file1');
    if (fileInput.files[0]) {
        formData.append('file1', fileInput.files[0]);
    }

    const response = await fetch('http://localhost:8080/api/products/create', {
        method: 'POST',
        body: formData,
        credentials: 'include'
    });

    if (response.ok) {
        alert("Товар створено!");
        location.reload();
    } else {
        alert("Помилка! Перевір консоль.");
    }
};