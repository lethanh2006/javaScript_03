class Product {
  constructor(id, name, price, quantity) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
  }
}

let products = [
  new Product(1, 'Iphone 12', 6000000, 3),
  new Product(2, 'Samsung S6', 1000000, 4),
];

const idInput = document.getElementById('id');
const nameInput = document.getElementById('name');
const priceInput = document.getElementById('price');
const quantityInput = document.getElementById('quantity');
const btnAdd = document.getElementById('btnAdd');
const btnUpdate = document.getElementById('btnUpdate');
const btnCancel = document.getElementById('btnCancel');
const tbody = document.querySelector('#productTable tbody');
const totalValueEl = document.getElementById('totalValue');
const mostExpensiveEl = document.getElementById('mostExpensive');

const searchIdInput = document.getElementById('searchId');
const btnSearch = document.getElementById('btnSearch');
const btnReset = document.getElementById('btnReset');

let editIndex = -1;

const renderTable = () => {
  tbody.innerHTML = '';
  products.forEach((p, index) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${p.id}</td>
      <td>${p.name}</td>
      <td>${p.price.toLocaleString()} VNĐ</td>
      <td>${p.quantity}</td>
      <td>${(p.price * p.quantity).toLocaleString()} VNĐ</td>
      <td>
        <button class="edit" onclick="editProduct(${index})">Sửa</button>
        <button class="delete" onclick="deleteProduct(${index})">Xóa</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
  updateSummary();
};

const updateSummary = () => {
  const total = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  totalValueEl.textContent = total.toLocaleString() + ' VNĐ';

  if (products.length > 0) {
    let maxProduct = products.reduce(
      (maxP, p) => (p.price > maxP.price ? p : maxP),
      products[0]
    );
    mostExpensiveEl.textContent = `${maxProduct.name} (${maxProduct.price.toLocaleString()} VNĐ)`;
  } else {
    mostExpensiveEl.textContent = 'Chưa có';
  }
};

const clearInputs = () => {
  idInput.value = '';
  nameInput.value = '';
  priceInput.value = '';
  quantityInput.value = '';
};

const isIdDuplicate = (id) => products.some((p, idx) => p.id === id && idx !== editIndex);

btnAdd.onclick = () => {
  const id = Number(idInput.value.trim());
  const name = nameInput.value.trim();
  const price = Number(priceInput.value.trim());
  const quantity = Number(quantityInput.value.trim());

  if (!id || !name || !price || !quantity) {
    alert('Vui lòng nhập đầy đủ thông tin hợp lệ!');
    return;
  }

  if (isIdDuplicate(id)) {
    alert('ID đã tồn tại. Vui lòng chọn ID khác.');
    return;
  }

  products.push(new Product(id, name, price, quantity));
  clearInputs();
  renderTable();
};

const editProduct = (index) => {
  const p = products[index];
  idInput.value = p.id;
  nameInput.value = p.name;
  priceInput.value = p.price;
  quantityInput.value = p.quantity;
  editIndex = index;

  btnAdd.style.display = 'none';
  btnUpdate.style.display = 'inline-block';
  btnCancel.style.display = 'inline-block';
};

btnUpdate.onclick = () => {
  const id = Number(idInput.value.trim());
  const name = nameInput.value.trim();
  const price = Number(priceInput.value.trim());
  const quantity = Number(quantityInput.value.trim());

  if (!id || !name || !price || !quantity) {
    alert('Vui lòng nhập đầy đủ thông tin hợp lệ!');
    return;
  }

  if (isIdDuplicate(id)) {
    alert('ID đã tồn tại. Vui lòng chọn ID khác.');
    return;
  }

  products[editIndex] = new Product(id, name, price, quantity);
  clearInputs();
  editIndex = -1;

  btnAdd.style.display = 'inline-block';
  btnUpdate.style.display = 'none';
  btnCancel.style.display = 'none';

  renderTable();
};

btnCancel.onclick = () => {
  clearInputs();
  editIndex = -1;
  btnAdd.style.display = 'inline-block';
  btnUpdate.style.display = 'none';
  btnCancel.style.display = 'none';
};

const deleteProduct = (index) => {
  if (confirm(`Bạn có chắc muốn xóa sản phẩm: ${products[index].name}?`)) {
    products.splice(index, 1);
    if (editIndex === index) {
      clearInputs();
      editIndex = -1;
      btnAdd.style.display = 'inline-block';
      btnUpdate.style.display = 'none';
      btnCancel.style.display = 'none';
    }
    renderTable();
  }
};

// Xử lý tìm kiếm theo mã sản phẩm
btnSearch.onclick = () => {
  const searchId = Number(searchIdInput.value.trim());
  if (!searchId) {
    alert('Vui lòng nhập mã sản phẩm hợp lệ để tìm kiếm!');
    return;
  }

  const foundProduct = products.find((p) => p.id === searchId);

  if (foundProduct) {
    tbody.innerHTML = '';
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${foundProduct.id}</td>
      <td>${foundProduct.name}</td>
      <td>${foundProduct.price.toLocaleString()} VNĐ</td>
      <td>${foundProduct.quantity}</td>
      <td>${(foundProduct.price * foundProduct.quantity).toLocaleString()} VNĐ</td>
      <td>
        <button class="edit" onclick="editProduct(${products.indexOf(foundProduct)})">Sửa</button>
        <button class="delete" onclick="deleteProduct(${products.indexOf(foundProduct)})">Xóa</button>
      </td>
    `;
    tbody.appendChild(tr);

    // Cập nhật tổng giá trị và sản phẩm đắt nhất cho sản phẩm duy nhất
    totalValueEl.textContent = (foundProduct.price * foundProduct.quantity).toLocaleString() + ' VNĐ';
    mostExpensiveEl.textContent = `${foundProduct.name} (${foundProduct.price.toLocaleString()} VNĐ)`;

    btnReset.style.display = 'inline-block';
  } else {
    alert('Không tìm thấy sản phẩm với mã đã nhập.');
  }
};

btnReset.onclick = () => {
  searchIdInput.value = '';
  btnReset.style.display = 'none';
  renderTable();
};

window.editProduct = editProduct;
window.deleteProduct = deleteProduct;

renderTable();
