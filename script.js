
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

let cart = [];

async function loadProducts() {
  try {
    const snapshot = await getDocs(collection(db, "products"));

    productList.innerHTML = "";

    snapshot.forEach((doc) => {
      const product = doc.data();

      const card = document.createElement("div");
      card.className = "product-card";

      const image = document.createElement("img");
      image.src = product.image || "";
      image.alt = product.name || "Товар";

      const name = document.createElement("h3");
      name.textContent = product.name || "Товар";

      const price = document.createElement("p");
      price.textContent = `${product.price || 0} сом`;

      const button = document.createElement("button");
      button.textContent = "Себетке кошуу";
      button.addEventListener("click", () => {
        cart.push(product);
        renderCart();
      });

      card.append(image, name, price, button);
      productList.appendChild(card);
    });

    if (snapshot.empty) {
      productList.textContent = "Азырынча товар жок.";
    }
  } catch (error) {
    console.error("Товарларды жүктөөдө ката:", error);
    productList.textContent = "Товарларды жүктөө мүмкүн болгон жок.";
  }
}

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((product, index) => {
    const price = Number(product.price) || 0;
    total += price;

    const row = document.createElement("div");
    row.className = "cart-row";

    const name = document.createElement("span");
    name.textContent = `${product.name} — ${price} сом`;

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

  totalElement.textContent = `${total} сом`;
}

orderButton.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Себетиңиз бош!");
    return;
  }

  let message = "Саламатсызбы! AL_HUDAKG дүкөнүнөн буйрутма бергим келет:\n\n";

  cart.forEach((product, index) => {
    message += `${index + 1}. ${product.name} — ${product.price} сом\n`;
  });

  const total = cart.reduce(
    (sum, product) => sum + (Number(product.price) || 0),
    0
  );

  message += `\nЖалпы: ${total} сом`;

  window.open(
    `https://wa.me/996503578718?text=${encodeURIComponent(message)}`,
    "_blank"
  );
});

loadProducts();
