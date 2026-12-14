
let allProducts = [];
let selectedCategory = "All";
let searchText = "";

const productGrid = document.getElementById("product-grid");
const status = document.getElementById("status");
const resultCount = document.getElementById("result-count");
const searchInput = document.getElementById("search-input");
const filterButtons = document.getElementById("filter-buttons");

// Load products from JSON
async function loadProducts() {
    status.textContent = "Loading products...";

    try {
        const response = await fetch("data/products.json");

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        allProducts = await response.json();

        status.textContent = "";
        displayProducts();

    } catch (error) {
        console.error(error);
        status.textContent =
            "Sorry, products could not be loaded. Please refresh.";
    }
}

// Display products
function displayProducts() {
    const filteredProducts = allProducts.filter(product => {
        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchText.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    productGrid.innerHTML = "";

    resultCount.textContent =
        `Showing ${filteredProducts.length} of ${allProducts.length} products`;

    if (filteredProducts.length === 0) {
        productGrid.textContent = "No products match your search.";
        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = `https://placehold.co/300x200?text=${product.id}`;
        image.alt = product.name;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const category = document.createElement("p");
        category.textContent = product.category;

        const price = document.createElement("p");
        price.textContent = product.price.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR"
        });

        const button = document.createElement("button");
        button.textContent = product.inStock ? "Add to cart" : "Out of stock";
        button.disabled = !product.inStock;

        if (product.inStock) {
            button.addEventListener("click", () => {
                addToCart(product);
            });
        }

        card.append(image, name, category, price, button);
        productGrid.appendChild(card);
    });
}

// Search products
searchInput.addEventListener("input", event => {
    searchText = event.target.value;
    displayProducts();
});

// Category filter buttons
filterButtons.addEventListener("click", event => {
    if (event.target.tagName !== "BUTTON") return;

    selectedCategory = event.target.textContent.trim();

    document.querySelectorAll("#filter-buttons button").forEach(button => {
        button.setAttribute(
            "aria-pressed",
            button === event.target ? "true" : "false"
        );
    });

    displayProducts();
});

// Start loading
loadProducts();
