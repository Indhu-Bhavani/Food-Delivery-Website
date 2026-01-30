// Menu items with categories and placeholder images
let menu = [
    { name: "Pizza", price: 150, category: "Italian", img: "images/Pizza.jpeg" },
    { name: "Burger", price: 90, category: "Fast Food", img: "images/Burger.jpeg" },
    { name: "Pasta", price: 120, category: "Italian", img: "images/Pasta.jpeg" }
];

// Cart array
let cart = [];

// Load cart from localStorage if exists
if (localStorage.getItem("cart")) {
    cart = JSON.parse(localStorage.getItem("cart"));
}

// Load menu items
function loadMenu() {
    let menuItems = document.getElementById("menuItems");
    menuItems.innerHTML = "";

    menu.forEach((item, index) => {
        menuItems.innerHTML += `
            <div class="menu-item">
                <img src="${item.img}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
                <button onclick="addToCart(${index})">Add to Cart</button>
            </div>
        `;
    });
}

// Add item to cart
function addToCart(index) {
    let item = menu[index];
    let existing = cart.find(i => i.name === item.name);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ name: item.name, price: item.price, quantity: 1 });
    }
    saveCart();
    updateCart();
}

// Update cart display
function updateCart() {
    let cartDiv = document.getElementById("cartItems");
    let total = 0;

    cartDiv.innerHTML = "";
    cart.forEach((item, index) => {
        cartDiv.innerHTML += `
            <p>
                ${item.name} - ₹${item.price} x ${item.quantity} 
                <button onclick="increaseQuantity(${index})">+</button>
                <button onclick="decreaseQuantity(${index})">-</button>
                <button onclick="removeFromCart(${index})">Remove</button>
            </p>
        `;
        total += item.price * item.quantity;
    });

    document.getElementById("totalPrice").innerText = "Total: ₹" + total;
}

// Quantity & Remove functions
function increaseQuantity(index) {
    cart[index].quantity += 1;
    saveCart();
    updateCart();
}

function decreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    } else {
        removeFromCart(index);
    }
    saveCart();
    updateCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCart();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Search menu
function searchMenu() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let filteredMenu = menu.filter(item => item.name.toLowerCase().includes(input));
    displayMenu(filteredMenu);
}

// Category filter
function filterByCategory() {
    let category = document.getElementById("categoryFilter").value;
    let filteredMenu = category === "All" ? menu : menu.filter(item => item.category === category);
    displayMenu(filteredMenu);
}

// Helper to display menu
function displayMenu(filteredMenu) {
    let menuItems = document.getElementById("menuItems");
    menuItems.innerHTML = "";
    filteredMenu.forEach(item => {
        menuItems.innerHTML += `
            <div class="menu-item">
                <img src="${item.img}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
                <button onclick="addToCart(${menu.indexOf(item)})">Add to Cart</button>
            </div>
        `;
    });
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    loadMenu();
    updateCart();
});
