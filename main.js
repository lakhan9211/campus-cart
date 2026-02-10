// CAMPUS CART - Main JavaScript

// Product Data - Campus Essentials
const products = [
    {
        id: 1,
        name: "Study Lamp LED",
        price: 299,
        image: "💡",
        category: "Study"
    },
    {
        id: 2,
        name: "Notebook Set (5 pcs)",
        price: 150,
        image: "📓",
        category: "Stationery"
    },
    {
        id: 3,
        name: "Pen Set (10 pcs)",
        price: 120,
        image: "🖊️",
        category: "Stationery"
    },
    {
        id: 4,
        name: "Backpack College",
        price: 899,
        image: "🎒",
        category: "Bags"
    },
    {
        id: 5,
        name: "Water Bottle Steel",
        price: 350,
        image: "🥤",
        category: "Hostel"
    },
    {
        id: 6,
        name: "Bedsheet Double",
        price: 499,
        image: "🛏️",
        category: "Hostel"
    },
    {
        id: 7,
        name: "Pillow Soft",
        price: 249,
        image: "🛏️",
        category: "Hostel"
    },
    {
        id: 8,
        name: "Calculator Scientific",
        price: 399,
        image: "🔢",
        category: "Study"
    },
    {
        id: 9,
        name: "Headphones Bluetooth",
        price: 799,
        image: "🎧",
        category: "Electronics"
    },
    {
        id: 10,
        name: "USB Cable Set",
        price: 199,
        image: "🔌",
        category: "Electronics"
    },
    {
        id: 11,
        name: "Sandals Casual",
        price: 299,
        image: "🩴",
        category: "Footwear"
    },
    {
        id: 12,
        name: "Towel Bath",
        price: 179,
        image: "🧖",
        category: "Hostel"
    },
    {
        id: 13,
        name: "Mirror Wall Mount",
        price: 149,
        image: "🪞",
        category: "Hostel"
    },
    {
        id: 14,
        name: "Locker Small",
        price: 599,
        image: "🔒",
        category: "Security"
    },
    {
        id: 15,
        name: "Poster Set (3 pcs)",
        price: 99,
        image: "🖼️",
        category: "Decor"
    },
    {
        id: 16,
        name: "Study Table Small",
        price: 1299,
        image: "🪑",
        category: "Furniture"
    }
];

// Cart Management
let cart = [];

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('campusCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('campusCart', JSON.stringify(cart));
}

// Add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    showNotification('Product added to cart!');
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCartItems();
}

// Update item quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartCount();
        renderCartItems();
    }
}

// Update cart count in navigation
function updateCartCount() {
    const countElements = document.querySelectorAll('.cart-count');
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    countElements.forEach(el => {
        el.textContent = `(${totalCount})`;
    });
}

// Calculate total price
function calculateTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #388e3c;
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        font-weight: 500;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Get URL parameter
function getUrlParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Order Management
let orders = [];

// Load orders from localStorage
function loadOrders() {
    const savedOrders = localStorage.getItem('campusOrders');
    if (savedOrders) {
        orders = JSON.parse(savedOrders);
    }
}

// Save orders to localStorage
function saveOrders() {
    localStorage.setItem('campusOrders', JSON.stringify(orders));
}

// Add new order
function addOrder(customerDetails, cartItems, total) {
    const order = {
        id: 'ORD' + Date.now(),
        date: new Date().toLocaleDateString('en-IN'),
        customer: customerDetails,
        items: cartItems,
        total: total,
        status: 'Confirmed'
    };
    
    orders.unshift(order);
    saveOrders();
    return order;
}

// Admin Authentication
const ADMIN_PASSWORD = 'vs@1234';

function checkAdminPassword(inputPassword) {
    return inputPassword === ADMIN_PASSWORD;
}

// Admin Session Management
function setAdminSession() {
    sessionStorage.setItem('adminLoggedIn', 'true');
}

function clearAdminSession() {
    sessionStorage.removeItem('adminLoggedIn');
}

function isAdminLoggedIn() {
    return sessionStorage.getItem('adminLoggedIn') === 'true';
}

// Complete an order
function completeOrder(orderId) {
    const modal = document.getElementById('completeModal');
    const confirmBtn = document.getElementById('confirmComplete');
    const cancelBtn = document.getElementById('cancelComplete');
    
    modal.style.display = 'flex';
    modal.dataset.orderId = orderId;
}

function closeCompleteModal() {
    document.getElementById('completeModal').style.display = 'none';
}

function confirmCompleteOrder() {
    const orderId = document.getElementById('completeModal').dataset.orderId;
    if (orderId) {
        orders = orders.filter(order => order.id !== orderId);
        saveOrders();
        renderOrders();
    }
    closeCompleteModal();
}

function cancelCompleteOrder() {
    closeCompleteModal();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    updateCartCount();
    loadOrders();
});

