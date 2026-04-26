// Demo E-Commerce App Logic

// Hardcoded credentials
const USERS = [
    { username: 'test_user', password: 'password123' },
    // Intentional bug: admin can login with any password
    { username: 'admin', password: null }
];

let cart = [];

function showSection(id) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
}

function updateCart() {
    const cartList = document.getElementById('cart-list');
    cartList.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} ($${item.price}) x${item.qty}`;
        cartList.appendChild(li);
        total += item.price * item.qty;
    });
    document.getElementById('cart-total').textContent = cart.length ? `Total: $${total}` : '';
}

document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('login-error');
    errorDiv.textContent = '';

    const user = USERS.find(u => u.username === username);
    if (
        (user && user.password === password) ||
        (user && user.username === 'admin') // Intentional bug: admin can login with any password
    ) {
        showSection('shop-section');
    } else {
        errorDiv.textContent = 'Invalid credentials.';
    }
});

document.querySelectorAll('.add-to-cart, .add-to-cart-typo').forEach(btn => {
    btn.addEventListener('click', function() {
        const name = this.getAttribute('data-product');
        const price = parseInt(this.getAttribute('data-price'), 10);
        const existing = cart.find(item => item.name === name);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ name, price, qty: 1 });
        }
        updateCart();
    });
});

document.getElementById('checkout-btn').addEventListener('click', function() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    cart = [];
    updateCart();
    showSection('success-section');
});

document.getElementById('logout-btn').addEventListener('click', function() {
    showSection('login-section');
    document.getElementById('login-form').reset();
    document.getElementById('login-error').textContent = '';
    cart = [];
    updateCart();
});
