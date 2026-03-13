// admin.js
const API_BASE = 'https://script.google.com/macros/s/AKfycbwKJydNPnYIArODuD5wzw_mBLoa4f9FtVVPImolE5qeLxhbrRTTquRckVEl_cQuJNr7UA/exec'; // Replace with actual GAS URL

document.addEventListener('DOMContentLoaded', () => {
    if (!isLoggedIn()) {
        window.location.href = 'login.html';
        return;
    }
    loadDashboard();
    setupEventListeners();
});

function isLoggedIn() {
    return localStorage.getItem('adminLoggedIn') === 'true';
}

function setupEventListeners() {
    document.getElementById('logout-btn').addEventListener('click', logout);
    document.getElementById('add-product-btn').addEventListener('click', showAddProductForm);
    document.getElementById('add-category-btn').addEventListener('click', showAddCategoryForm);
}

function logout() {
    localStorage.removeItem('adminLoggedIn');
    window.location.href = 'login.html';
}

async function loadDashboard() {
    await Promise.all([
        loadProducts(),
        loadCategories(),
        loadOrders(),
        loadCustomers(),
        loadStats()
    ]);
}

async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE}?action=getProducts`);
        const products = await response.json();
        displayProducts(products);
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

function displayProducts(products) {
    const productList = document.getElementById('product-list');
    productList.innerHTML = '';
    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        productDiv.innerHTML = `
            <div>
                <h3>${product.name}</h3>
                <p>Price: $${product.price}</p>
                <p>Stock: ${product.stock}</p>
            </div>
            <div>
                <button onclick="editProduct(${product.id})">Edit</button>
                <button onclick="deleteProduct(${product.id})">Delete</button>
            </div>
        `;
        productList.appendChild(productDiv);
    });
}

async function loadCategories() {
    try {
        const response = await fetch(`${API_BASE}?action=getCategories`);
        const categories = await response.json();
        displayCategories(categories);
    } catch (error) {
        console.error('Error loading categories:', error);
    }
}

function displayCategories(categories) {
    const categoryList = document.getElementById('category-list');
    categoryList.innerHTML = '';
    categories.forEach(category => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'category';
        categoryDiv.innerHTML = `
            <div>
                <h3>${category.name}</h3>
            </div>
            <div>
                <button onclick="editCategory(${category.id})">Edit</button>
                <button onclick="deleteCategory(${category.id})">Delete</button>
            </div>
        `;
        categoryList.appendChild(categoryDiv);
    });
}

async function loadOrders() {
    try {
        const response = await fetch(`${API_BASE}?action=getOrders`);
        const orders = await response.json();
        displayOrders(orders);
    } catch (error) {
        console.error('Error loading orders:', error);
    }
}

function displayOrders(orders) {
    const orderList = document.getElementById('order-list');
    orderList.innerHTML = '';
    orders.forEach(order => {
        const orderDiv = document.createElement('div');
        orderDiv.className = 'order';
        orderDiv.innerHTML = `
            <div>
                <h3>Order #${order.id}</h3>
                <p>Customer: ${order.customerName}</p>
                <p>Total: $${order.total}</p>
                <p>Status: ${order.status}</p>
            </div>
            <button onclick="updateOrderStatus(${order.id}, '${order.status}')">Update Status</button>
        `;
        orderList.appendChild(orderDiv);
    });
}

async function loadCustomers() {
    try {
        const response = await fetch(`${API_BASE}?action=getCustomers`);
        const customers = await response.json();
        displayCustomers(customers);
    } catch (error) {
        console.error('Error loading customers:', error);
    }
}

function displayCustomers(customers) {
    const customerList = document.getElementById('customer-list');
    customerList.innerHTML = '';
    customers.forEach(customer => {
        const customerDiv = document.createElement('div');
        customerDiv.className = 'customer';
        customerDiv.innerHTML = `
            <div>
                <h3>${customer.name}</h3>
                <p>Email: ${customer.email}</p>
                <p>Phone: ${customer.phone}</p>
            </div>
        `;
        customerList.appendChild(customerDiv);
    });
}

async function loadStats() {
    try {
        const response = await fetch(`${API_BASE}?action=getStats`);
        const stats = await response.json();
        displayStats(stats);
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

function displayStats(stats) {
    const statsDiv = document.getElementById('stats');
    statsDiv.innerHTML = `
        <p>Total Products: ${stats.totalProducts}</p>
        <p>Total Orders: ${stats.totalOrders}</p>
        <p>Total Revenue: $${stats.totalRevenue}</p>
    `;
}

function showAddProductForm() {
    // Implement modal or form for adding product
    alert('Add product form not implemented yet');
}

function showAddCategoryForm() {
    // Implement modal or form for adding category
    alert('Add category form not implemented yet');
}

async function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        try {
            await fetch(`${API_BASE}?action=deleteProduct&id=${id}`, { method: 'DELETE' });
            loadProducts();
        } catch (error) {
            console.error('Error deleting product:', error);
        }
    }
}

async function deleteCategory(id) {
    if (confirm('Are you sure you want to delete this category?')) {
        try {
            await fetch(`${API_BASE}?action=deleteCategory&id=${id}`, { method: 'DELETE' });
            loadCategories();
        } catch (error) {
            console.error('Error deleting category:', error);
        }
    }
}

async function updateOrderStatus(id, currentStatus) {
    const newStatus = prompt('Enter new status:', currentStatus);
    if (newStatus) {
        try {
            await fetch(`${API_BASE}?action=updateOrderStatus&id=${id}&status=${newStatus}`, { method: 'PUT' });
            loadOrders();
        } catch (error) {
            console.error('Error updating order status:', error);
        }
    }
}