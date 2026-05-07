const products = [
    { id: 1, name: "Bluey Fluff", price: 199, emoji: "💙🐳" },
    { id: 2, name: "Rosei Swizz", price: 180, emoji: "🌷🩷🐷" },
    { id: 3, name: "Coffee Cream", price: 199, emoji: "🥯🤎🐻" },
    { id: 4, name: "Bow Reddle", price: 250, emoji: "💋❤️🎀" },
    { id: 5, name: "Sunny Glow", price: 190, emoji: "🐤💛🌼" },
    { id: 6, name: "Rainbow Fluff Set", price: 599, emoji: "🌈💐🎨" }
];

let cart = [];

function displayProducts() {
    const productList = document.getElementById("product-list");

    productList.innerHTML = "";

    products.forEach(product => {
        const inCart = cart.find(item => item.id === product.id);

        productList.innerHTML += `
            <div class="card">
                <h2>${product.emoji}</h2>

                <h3>${product.name}</h3>

                <p style="color: black; font-weight: bold;">
                    ₱${product.price}
                </p>

                <button
                    onclick="addToCart(${product.id})"
                    ${inCart ? "disabled" : ""}
                >
                    ${inCart
                        ? "Added to Comfort Fluff"
                        : "Add to Comfort Fluff"}
                </button>
            </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);

    cart.push({
        ...product,
        qty: 1
    });

    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const totalDisplay = document.getElementById("total");
    const countDisplay = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            "<p style='color: #999;'>Your Basket of Fluffs is empty...</p>";
    }

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.qty;

        total += subtotal;
        count += item.qty;

        cartItems.innerHTML += `
            <div class="cart-item">

                <strong>${item.name}</strong><br>

                <small>₱${item.price} each</small><br>

                <strong>₱${subtotal}</strong><br>

                <button
                    class="small"
                    onclick="changeQty(${item.id}, -1)"
                >
                    -
                </button>

                <span>${item.qty}</span>

                <button
                    class="small"
                    onclick="changeQty(${item.id}, 1)"
                >
                    +
                </button>

                <button
                    class="small"
                    style="color:red; border-color:red;"
                    onclick="removeItem(${item.id})"
                >
                    ×
                </button>

            </div>
        `;
    });

    totalDisplay.textContent = total.toLocaleString();
    countDisplay.textContent = count;

    displayProducts();
}

function changeQty(id, change) {
    const item = cart.find(i => i.id === id);

    item.qty += change;

    if (item.qty <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);

    updateCart();
}

function clearCart() {
    if (confirm("Are you sure you want to clear your basket?")) {
        cart = [];
        updateCart();
    }
}

displayProducts();