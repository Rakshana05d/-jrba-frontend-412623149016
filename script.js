
/* AI-assisted (ChatGPT), reviewed and tested by me. */

// Product details
const products = [
    {
        id: 1,
        name: "Organic Foxtail Millet",
        category: "Millets",
        price: 120,
        image: "https://placehold.co/400x250/FFF8E1/2E7D32?text=Organic+Millets"
    },
    {
        id: 2,
        name: "Cold Pressed Groundnut Oil",
        category: "Oils",
        price: 250,
        image: "https://placehold.co/400x250/FFF8E1/2E7D32?text=Groundnut+Oil"
    },
    {
        id: 3,
        name: "Organic Turmeric Powder",
        category: "Spices",
        price: 90,
        image: "https://placehold.co/400x250/FFF8E1/2E7D32?text=Turmeric"
    },
    {
        id: 4,
        name: "Healthy Millet Snacks",
        category: "Snacks",
        price: 150,
        image: "https://placehold.co/400x250/FFF8E1/2E7D32?text=Millet+Snacks"
    }
];

// Shopping cart
let cart = [];
let selectedCategory = "All";

// Display products
function displayProducts() {
    const productGrid = document.getElementById("product-grid");
    const searchInput = document.getElementById("search-input");
    const resultCount = document.getElementById("result-count");
    const status = document.getElementById("status");

    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchText);
        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    productGrid.innerHTML = "";

    filteredProducts.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <p>Price: ₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productGrid.appendChild(card);
    });

    resultCount.textContent =
        `${filteredProducts.length} product(s) found`;

    status.textContent = filteredProducts.length === 0
        ? "No products found. Try another search."
        : "";
}

// Add products to cart
function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (product) {
        cart.push(product);
        updateCart();
    }
}

// Update cart details
function updateCart() {
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");
    const cartItems = document.getElementById("cart-items");

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    cartCount.textContent = cart.length;
    cartTotal.textContent = total.toFixed(2);

    cartItems.innerHTML = "<h3>Your Shopping Cart</h3>";

    if (cart.length === 0) {
        cartItems.innerHTML += "<p>Your cart is empty.</p>";
        return;
    }

    cart.forEach((item, index) => {
        cartItems.innerHTML += `
            <div class="cart-item">
                <p>${item.name} - ₹${item.price}</p>
                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    cartItems.innerHTML += `<h4>Total: ₹${total.toFixed(2)}</h4>`;
}

// Remove products from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Category filter buttons
document.querySelectorAll("#filter-buttons button").forEach(button => {
    button.addEventListener("click", () => {
        selectedCategory = button.textContent.trim();
        displayProducts();
    });
});

// Search products
document.getElementById("search-input")
    .addEventListener("input", displayProducts);

// Load products when page opens
displayProducts();
updateCart();
