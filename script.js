
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
    getFirestore,
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBYs-GG4z5auNzm0_zumGaekrVUcP-oOxU",
    authDomain: "al-hudakg.firebaseapp.com",
    projectId: "al-hudakg",
    storageBucket: "al-hudakg.firebasestorage.app",
    messagingSenderId: "1031495796918",
    appId: "1:1031495796918:web:6faafa053962a108df3e17"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let products = [];
let cart = [];

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const totalElement = document.getElementById("total");

async function loadProducts() {
    productList.textContent = "Загрузка товаров...";

    try {
        const snapshot = await getDocs(collection(db, "products"));

        products = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        showProducts();

    } catch (error) {
        console.error(error);
        productList.textContent = "Ошибка загрузки товаров.";
    }
}

function showProducts() {
    productList.innerHTML = "";

    products.forEach((product, index) => {
        const card = document.createElement("div");
        card.className = "card";

        const img = document.createElement("img");
        img.src = product.image || "";
        img.alt = product.name || "Товар";

        const name = document.createElement("h3");
        name.textContent = product.name || "Без названия";

        const price = document.createElement("div");
        price.className = "price";
        price.textContent = `${product.price || 0} сом`;

        const button = document.createElement("button");
        button.textContent = "В корзину";
        button.addEventListener("click", () => addToCart(index));

        card.append(img, name, price, button);
        productList.appendChild(card);
    });

    if (products.length === 0) {
        productList.textContent = "Товаров пока нет.";
    }
}

function addToCart(index) {
    cart.push(products[index]);
    showCart();
}

function showCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.textContent = "Корзина пуста";
    }

    cart.forEach((product, index) => {
        const row = document.createElement("div");
        row.className = "cart-row";

        const text = document.createElement("span");
        text.textContent =
            `${product.name} — ${product.price} сом`;

        const button = document.createElement("button");
        button.className = "remove";
        button.textContent = "Удалить";

        button.addEventListener("click", () => {
            cart.splice(index, 1);
            showCart();
        });

        row.append(text, button);
        cartItems.appendChild(row);
    });

    const sum = cart.reduce(
        (total, product) => total + Number(product.price || 0),
        0
    );

    totalElement.textContent = `Итого: ${sum} сом`;
}

function order() {
    if (cart.length === 0) {
        alert("Сначала добавьте товар в корзину");
        return;
    }

    const sum = cart.reduce(
        (total, product) => total + Number(product.price || 0),
        0
    );

    const message =
        "Здравствуйте! Хочу оформить заказ:\n" +
        cart.map(product =>
            `${product.name} — ${product.price} сом`
        ).join("\n") +
        `\nИтого: ${sum} сом`;

    window.open(
        "https://wa.me/996503578718?text=" +
        encodeURIComponent(message),
        "_blank"
    );
}

document.getElementById("orderButton")
    .addEventListener("click", order);

showCart();
loadProducts();
