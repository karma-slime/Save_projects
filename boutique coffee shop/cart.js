// === STORAGE HELPERS ===
function getCart() {
    return JSON.parse(localStorage.getItem("cartItems")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cartItems", JSON.stringify(cart));
}

// === ADD TO CART (SHOP PAGE) ===
function addToCart(targetId) {
    let cart = getCart();

    if (!cart.includes(targetId)) {
        cart.push(targetId);
        saveCart(cart);
    }
}

// === REMOVE FROM CART (CART PAGE) ===
function removeFromCart(targetId) {
    let cart = getCart();
    cart = cart.filter(id => id !== targetId);
    saveCart(cart);

    const banner = document.getElementById(targetId);
    if (banner) banner.style.display = "none";
}

// === SHOP PAGE BUTTONS ===
function setupAddButtons() {
    document.querySelectorAll(".add-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            addToCart(btn.dataset.target);
        });
    });
}

// === CART PAGE BUTTONS ===
function setupRemoveButtons() {
    document.querySelectorAll(".c-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const banner = btn.closest(".c-coffee, .e-equipment");
            if (!banner) return;
            removeFromCart(banner.id);
        });
    });
}

// === CART PAGE LOAD ===
function loadCartPage() {
    const cart = getCart();
    cart.forEach(id => {
        const banner = document.getElementById(id);
        if (banner) banner.style.display = "block";
    });
}

// === INIT ===
document.addEventListener("DOMContentLoaded", () => {
    setupAddButtons();
    setupRemoveButtons();
    loadCartPage();
});
