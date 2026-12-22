
const productsContainer = document.getElementById("products");
const cartCount = document.getElementById("cart-count");

let cart = [];

function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
}

function updateCart() {
    if (cartCount) {
        cartCount.textContent = cart.length;
    }

    console.log("Корзина:", cart);
}

function showCart() {
    if (cart.length === 0) {
        alert("Корзина азырынча бош!");
        return;
    }

    let total = 0;
    let message = "Сиздин товарларыңыз:\n\n";

    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name} — ${item.price} сом\n`;
        total += item.price;
    });

    message += `\nЖалпы сумма: ${total} сом`;
    alert(message);
}
