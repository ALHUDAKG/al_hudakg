
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
    getFirestore,
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBYs-GG4z5auNzm0_zumGaekcVruP-oOxU",
    authDomain: "al-hudakg.firebaseapp.com",
    projectId: "al-hudakg",
    storageBucket: "al-hudakg.firebasestorage.app",
    messagingSenderId: "1031495796918",
    appId: "1:1031495796918:web:6faafa053962a108df3e17"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const totalElement = document.getElementById("total");
const orderButton = document.getElementById("orderButton");

const searchInput = document.getElementById("searchInput");
const showAllButton = document.getElementById("showAllButton");
const productsTitle = document.getElementById("productsTitle");
const productsDescription = document.getElementById("productsDescription");

let products = [];
let cart = [];
let selectedCategory = "all";

const categories = {
    namaz: {
        name: "Намаз килемчелери",
        description: "Намаз килемчелеринин түрлөрү"
    },
    tasbih: {
        name: "Тасбихтер жана атрибутика",
        description: "Тасбихтер жана исламдык буюмдар"
    },
    books: {
        name: "Куран жана китептер",
        description: "Куран жана пайдалуу китептер"
    },
    hygiene: {
    name: "Гигиена жана кам көрүү",
    description: "Самын, шампунь, зайтун майы жана башка кам көрүү каражаттары"
},
    gifts: {
        name: "Белектер жана сувенирлер",
        description: "Өзгөчө белектер жана сувенирлер"
    }
};

async function loadProducts() {
    try {
        productList.textContent = "Товарлар жүктөлүүдө...";

        const snapshot = await getDocs(collection(db, "products"));

        products = [];

        snapshot.forEach((doc) => {
            products.push({
                id: doc.id,
                ...doc.data()
            });
        });

        renderProducts();
    } catch (error) {
        console.error("Firebase катасы:", error);
        productList.textContent =
            "Товарларды жүктөө мүмкүн болгон жок.";
    }
}

function renderProducts() {
    productList.innerHTML = "";

    const searchText = searchInput.value
        .trim()
        .toLowerCase();

    const filteredProducts = products.filter((product) => {
        const categoryMatch =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        const nameMatch =
            (product.name || "")
                .toLowerCase()
                .includes(searchText);

        return categoryMatch && nameMatch;
    });

    if (filteredProducts.length === 0) {
        productList.textContent =
            "Бул бөлүмдө азырынча товар жок.";
        return;
    }

    filteredProducts.forEach((product) => {
        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image || "";
        image.alt = product.name || "Товар";
        image.loading = "lazy";

        const name = document.createElement("h3");
        name.textContent = product.name || "Товар";

        const price = document.createElement("p");
        price.textContent = `${Number(product.price) || 0} сом`;
        const description = document.createElement("p");
description.className = "product-description";
description.textContent = product.description || "";

        const button = document.createElement("button");
        button.textContent = "Себетке кошуу";

        button.addEventListener("click", () => {
            cart.push(product);
            renderCart();
            alert("Товар себетке кошулду!");
        });

        card.append(image, name, price, description, button);
        productList.appendChild(card);
    });
}

function renderCart() {
    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.textContent = "Себет бош";
    }

    cart.forEach((product, index) => {
        const price = Number(product.price) || 0;
        total += price;

        const row = document.createElement("div");
        row.className = "cart-row";

        const name = document.createElement("span");
        name.textContent =
            `${product.name} — ${price} сом`;

        const remove = document.createElement("button");
        remove.className = "remove";
        remove.textContent = "Өчүрүү";

        remove.addEventListener("click", () => {
            cart.splice(index, 1);
            renderCart();
        });

        row.append(name, remove);
        cartItems.appendChild(row);
    });

    totalElement.textContent = `Жалпы: ${total} сом`;
}

function selectCategory(category) {
    selectedCategory = category;

    if (category === "all") {
        productsTitle.innerHTML = "Биздин <em>товарлар</em>";
        productsDescription.textContent =
            "Жаккан товарларыңызды тандаңыз.";
    } else {
        productsTitle.textContent = categories[category].name;
        productsDescription.textContent =
            categories[category].description;
    }

    renderProducts();

    document.getElementById("products").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
    if (category === "all") {
        productsTitle.innerHTML = "Биздин <em>товарлар</em>";
        productsDescription.textContent =
            "Жаккан товарларыңызды тандаңыз.";
    } else {
        productsTitle.textContent = categories[category].name;
        productsDescription.textContent =
            categories[category].description;
    }

    renderProducts();

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

document.querySelectorAll(".category-card").forEach((button) => {
    button.addEventListener("click", () => {
        selectCategory(button.dataset.category);
    });
});

showAllButton.addEventListener("click", () => {
    selectCategory("all");
});

searchInput.addEventListener("input", () => {
    renderProducts();
});

orderButton.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Себетиңиз бош!");
        return;
    }

    let message =
        "Саламатсызбы! AL_HUDA дүкөнүнөн буйрутма бергим келет:\n\n";

    cart.forEach((product, index) => {
        message +=
            `${index + 1}. ${product.name} — ${product.price} сом\n`;
    });

    const total = cart.reduce(
        (sum, product) =>
            sum + (Number(product.price) || 0),
        0
    );

    message += `\nЖалпы: ${total} сом`;

    window.open(
        `https://wa.me/996503578718?text=${encodeURIComponent(message)}`,
        "_blank"
    );
});

renderCart();
loadProducts();
