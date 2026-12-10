
const products = [
    {
        id: 1,
        name: "The Everyday Crochet Bag",
        price: 1800,
        image: "assets/images/bag.jpg"
    },
    {
        id: 2,
        name: "The Signature Crochet Top",
        price: 1500,
        image: "assets/images/clothing.jpg"
    },
    {
        id: 3,
        name: "The Handmade Accessory",
        price: 800,
        image: "assets/images/accessories.jpg"
    },
    {
        id: 4,
        name: "The Statement Collection",
        price: 2200,
        image: "assets/images/hero.jpg"
    }
];

const featuredContainer =
    document.getElementById("featured-products");

if (featuredContainer) {

    featuredContainer.innerHTML = products.map(product => `
        <article class="product-card">

            <a href="product.html?id=${product.id}">
                <img src="${product.image}"
                     alt="${product.name}">

                <h3>${product.name}</h3>
            </a>

            <p>KSh ${product.price.toLocaleString("en-KE")}</p>

        </article>
    `).join("");

}

// Shopping bag count

const cart = JSON.parse(
    localStorage.getItem("cart")
) || [];

const cartCount = document.getElementById("cart-count");

if (cartCount) {
    cartCount.textContent = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );
}

