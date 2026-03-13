// app.js
const API_BASE = 'https://script.google.com/macros/s/AKfycbwKJydNPnYIArODuD5wzw_mBLoa4f9FtVVPImolE5qeLxhbrRTTquRckVEl_cQuJNr7UA/exec'; // Replace with actual GAS URL

let products = [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];

document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    updateCartCount();
    setupEventListeners();
});

function setupEventListeners() {
    document.getElementById('checkout-btn').addEventListener('click', showCheckout);
    document.getElementById('checkout-form').addEventListener('submit', placeOrder);
}

async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE}?action=getProducts`);
        products = await response.json();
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
                <p>${product.description}</p>
                <p>Price: $${product.price}</p>
                <p>Stock: ${product.stock}</p>
            </div>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productList.appendChild(productDiv);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id == productId);
    if (product) {
        const cartItem = cart.find(item => item.id == productId);
        if (cartItem) {
            cartItem.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        alert('Added to cart');
    }
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

function showCart() {
    document.getElementById('products').style.display = 'none';
    document.getElementById('checkout').style.display = 'none';
    document.getElementById('cart').style.display = 'block';
    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <span>${item.name} - $${item.price} x ${item.quantity}</span>
            <button onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartItems.appendChild(itemDiv);
    });
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id != productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

function showCheckout() {
    document.getElementById('cart').style.display = 'none';
    document.getElementById('checkout').style.display = 'block';
}

async function placeOrder(event) {
    event.preventDefault();
    const customer = {
        name: document.getElementById('customer-name').value,
        email: document.getElementById('customer-email').value,
        phone: document.getElementById('customer-phone').value,
        address: document.getElementById('customer-address').value
    };
    try {
        const response = await fetch(`${API_BASE}?action=placeOrder`, {
            method: 'POST',
            body: JSON.stringify({ customer, items: cart })
        });
        const result = await response.json();
        if (result.success) {
            alert('Order placed successfully!');
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            window.location.href = 'index.html';
        } else {
            alert('Error placing order');
        }
    } catch (error) {
        console.error('Error placing order:', error);
    }
}

// Navigation
document.querySelector('nav a[href="#products"]').addEventListener('click', () => {
    document.getElementById('cart').style.display = 'none';
    document.getElementById('checkout').style.display = 'none';
    document.getElementById('products').style.display = 'block';
});

document.querySelector('nav a[href="#cart"]').addEventListener('click', showCart);