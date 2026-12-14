
const API_URL = "http://127.0.0.1:5000/api/auth";
const PRODUCT_API_URL = "http://127.0.0.1:5000/api/products";

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

// Register
if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("regName").value;
        const email = document.getElementById("regEmail").value;
        const password = document.getElementById("regPassword").value;

        try {
            const response = await fetch(`${API_URL}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, password })
            });

            const data = await response.json();
            message.textContent = data.message || "Registration completed";

            if (response.ok) {
                registerForm.reset();
            }

        } catch (error) {
            console.error("API Error:", error);
            message.textContent = "Backend connection failed";
        }
    });
}

// Login
if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        try {
            const response = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();
            message.textContent = data.message || "Login completed";

            if (response.ok) {
                localStorage.setItem("token", data.token);
                loginForm.reset();
                window.location.href = "index.html";
            }

        } catch (error) {
            console.error("API Error:", error);
            message.textContent = "Backend connection failed";
        }
    });
}
let cart = [];

function addToCart(product) {
    const existingProduct = cart.find(
        item => item._id === product._id
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    displayCart();

    alert(product.name + " added to cart!");
}


function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach((product, index) => {
        const itemTotal = product.price * product.quantity;
        total += itemTotal;

        const item = document.createElement("div");
        item.className = "card";

        item.innerHTML = `
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
            <p>Quantity: ${product.quantity}</p>
            <p>Subtotal: ₹${itemTotal}</p>
            <button onclick="removeFromCart(${index})">
                Remove
            </button>
        `;

        cartItems.appendChild(item);
    });

    cartTotal.textContent = "Total: ₹" + total;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    displayCart();
}


// Load Products
async function loadProducts() {
    const productList = document.getElementById("product-list");

    if (!productList) return;

    try {
        const response = await fetch(PRODUCT_API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const products = await response.json();

        productList.innerHTML = "";

        if (products.length === 0) {
            productList.innerHTML = "<p>No products available.</p>";
            return;
        }

        products.forEach(product => {
            const card = document.createElement("div");
            card.className = "card";

            const name = document.createElement("h3");
            name.textContent = product.name;

            const description = document.createElement("p");
            description.textContent = product.description;

            const category = document.createElement("p");
            category.textContent = "Category: " + product.category;

            const price = document.createElement("p");
            price.textContent = "Price: ₹" + product.price;

            const stock = document.createElement("p");
            stock.textContent = "Available Stock: " + product.stock;

            const addButton = document.createElement("button");
addButton.textContent = "Add to Cart";

addButton.addEventListener("click", () => {
    addToCart(product);
});

card.append(name, description, category, price, stock, addButton);
            productList.appendChild(card);
        });

    } catch (error) {
        productList.innerHTML = "<p>Unable to load products.</p>";
        console.error("Product loading error:", error);
    }
}

loadProducts();
