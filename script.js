
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f5f5f0;
    color: #243b2d;
}

header {
    background: #183d2b;
    color: white;
    text-align: center;
    padding: 25px 10px;
}

header h1 {
    letter-spacing: 3px;
}

nav {
    background: white;
    padding: 15px;
    text-align: center;
}

nav a {
    color: #183d2b;
    text-decoration: none;
    margin: 10px;
    font-weight: bold;
}

.hero {
    text-align: center;
    padding: 45px 15px;
    background: #e5ecdf;
}

.hero h2 {
    font-size: 27px;
}

button {
    background: #24583d;
    color: white;
    border: none;
    padding: 12px 18px;
    border-radius: 7px;
    cursor: pointer;
}

.products {
    max-width: 1100px;
    margin: auto;
    padding: 25px 15px;
}

.grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 18px;
}

.card {
    background: white;
    padding: 15px;
    border-radius: 12px;
    text-align: center;
}

.card img {
    width: 100%;
    height: 190px;
    object-fit: contain;
}

.price {
    font-size: 20px;
    font-weight: bold;
    margin: 12px;
}

.cart {
    background: white;
    max-width: 700px;
    margin: 25px auto;
    padding: 20px;
    border-radius: 12px;
}

.cart-row {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    border-bottom: 1px solid #ddd;
    padding: 10px 0;
}

.remove {
    background: #a33b35;
    padding: 6px 10px;
}

footer {
    background: #183d2b;
    color: white;
    text-align: center;
    padding: 25px;
}

@media(max-width:500px) {
    nav a {
        margin: 5px;
    }
}
