
let cart = [];

function addToCart(product) {
    const existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}

function updateCart() {
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");
    const cartItems = document.getElementById("cart-items");

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    cartCount.textContent = totalItems;

    cartTotal.textContent = totalPrice.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <h3>Your Shopping Cart</h3>
            <p>Your cart is empty.</p>
        `;
        return;
    }

    cartItems.innerHTML = "<h3>Your Shopping Cart</h3>";

    cart.forEach(item => {
        const itemElement = document.createElement("p");

        itemElement.textContent =
            `${item.name} - Quantity: ${item.quantity} - ₹${item.price * item.quantity}`;

        cartItems.appendChild(itemElement);
    });
}
