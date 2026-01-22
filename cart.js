// add to cart oparations
function getCart() {
    return JSON.parse(localStorage.getItem("cartItems")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cartItems", JSON.stringify(cart));
}

function addToCart(targetId) {
    let cart = getCart();

    if (!cart.includes(targetId)) {
        cart.push(targetId);
        saveCart(cart);
        showCartToast();
    }
    updateTotal();
}

function removeFromCart(targetId) {
    let cart = getCart();
    cart = cart.filter(id => id !== targetId);
    saveCart(cart);

    const banner = document.getElementById(targetId);
    if (banner) banner.style.display = "none";
    updateTotal();
}

function setupAddButtons() {
    document.querySelectorAll(".add-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            addToCart(btn.dataset.target);
        });
    });
}

function setupRemoveButtons() {
    document.querySelectorAll(".c-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const banner = btn.closest(".c-coffee-cart, .e-equipment-cart");
            if (!banner) return;
            removeFromCart(banner.id);
        });
    });
}

function loadCartPage() {
    const cart = getCart();
    cart.forEach(id => {
        const banner = document.getElementById(id);
        if (banner) banner.style.display = "block";
    });
    updateTotal();
}

document.addEventListener("DOMContentLoaded", () => {
    setupAddButtons();
    setupRemoveButtons();
    loadCartPage();
});

function updateTotal() {
    const cart = getCart();
    let total = 0;
    
    cart.forEach(id => {
        const banner = document.getElementById(id);
        if (!banner) return;

        const priceEl = banner.querySelector("span");
        if (!priceEl) return;

        const price = parseFloat(priceEl.innerText.replace("K", ""));
        if (!isNaN(price)) {total += price;}
    });

    const totalEl = document.getElementById("total-price");
    if (totalEl) {
        totalEl.innerText = total.toFixed(2);
    }
}

function showCartToast() {
  const toast = document.getElementById("cart-toast");

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}