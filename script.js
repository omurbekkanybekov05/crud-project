// === ИМИТАЦИЯ БАЗЫ ДАННЫХ ===
function getProductsFromStorage() {
  return JSON.parse(localStorage.getItem('products')) || [];
}

function saveProductsToStorage(products) {
  localStorage.setItem('products', JSON.stringify(products));
}


// GET — получить список продуктов
function getProducts() {
  const products = getProductsFromStorage();
  renderProducts(products);
}

// POST — добавить продукт
function addProduct() {
  const name = document.getElementById('name').value.trim();
  const description = document.getElementById('description').value.trim();
  const price = document.getElementById('price').value.trim();
  const photo = document.getElementById('photo').value.trim();

  if (!name || !description || !price || !photo) {
    alert("Пожалуйста, заполните все поля!");
    return;
  }

  const products = getProductsFromStorage();
  const newProduct = {
    id: Date.now(),
    name,
    description,
    price,
    photo
  };

  products.push(newProduct);
  saveProductsToStorage(products);
  clearForm();
  getProducts();
}

// PUT — обновить продукт
function updateProduct(id) {
  const products = getProductsFromStorage();
  const index = products.findIndex(p => p.id === id);

  if (index === -1) return;

  const p = products[index];
  const newName = prompt("Новое имя:", p.name);
  const newDescription = prompt("Новое описание:", p.description);
  const newPrice = prompt("Новая цена:", p.price);
  const newPhoto = prompt("Новый URL фото:", p.photo);

  products[index] = {
    ...p,
    name: newName || p.name,
    description: newDescription || p.description,
    price: newPrice || p.price,
    photo: newPhoto || p.photo
  };

  saveProductsToStorage(products);
  getProducts();
}

// DELETE — удалить продукт
function deleteProduct(id) {
  let products = getProductsFromStorage();
  products = products.filter(p => p.id !== id);
  saveProductsToStorage(products);
  getProducts();
}

// === Отображение ===
function renderProducts(products) {
  const container = document.getElementById('products');
  container.innerHTML = "";

  if (products.length === 0) {
    container.innerHTML = "<p>Нет продуктов 😔</p>";
    return;
  }

  products.forEach(p => {
    const div = document.createElement('div');
    div.classList.add('product');
    div.innerHTML = `
      <img src="${p.photo}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <p class="price">${p.price} ₽</p>
      <button onclick="updateProduct(${p.id})">Изменить</button>
      <button style="background-color:red" onclick="deleteProduct(${p.id})">Удалить</button>
    `;
    container.appendChild(div);
  });
}

// === Вспомогательные функции ===
function clearForm() {
  document.getElementById('name').value = "";
  document.getElementById('description').value = "";
  document.getElementById('price').value = "";
  document.getElementById('photo').value = "";
}

// === События ===
document.getElementById('addProductBtn').addEventListener('click', addProduct);

// === Инициализация ===
getProducts();
