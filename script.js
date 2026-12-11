
// =================================
// PRODUCT DATABASE
// =================================

const products = [
    {
        id: 1,
        name: "The Everyday Crochet Bag",
        category: "bags",
        price: 1800,
        image: "assets/images/bag.jpg"
    },
    {
        id: 2,
        name: "The Signature Crochet Top",
        category: "clothing",
        price: 1500,
        image: "assets/images/clothing.jpg"
    },
    {
        id: 3,
        name: "The Handmade Accessory",
        category: "accessories",
        price: 800,
        image: "assets/images/accessories.jpg"
    },
    {
        id: 4,
        name: "The Statement Collection",
        category: "bags",
        price: 2200,
        image: "assets/images/hero.jpg"
    },
    {
        id: 5,
        name: "The Soft Crochet Cardigan",
        category: "clothing",
        price: 2800,
        image: "assets/images/clothing.jpg"
    },
    {
        id: 6,
        name: "The Mini Crochet Purse",
        category: "bags",
        price: 1200,
        image: "assets/images/bag.jpg"
    },
    {
        id: 7,
        name: "The Crochet Headband",
        category: "accessories",
        price: 500,
        image: "assets/images/accessories.jpg"
    },
    {
        id: 8,
        name: "The Summer Crochet Top",
        category: "clothing",
        price: 1700,
        image: "assets/images/clothing.jpg"
    }
];


// =================================
// SHOP PAGE
// =================================

const productGrid =
    document.getElementById("shop-product-grid");

if (productGrid) {

    const searchInput =
        document.getElementById("product-search");

    const sortSelect =
        document.getElementById("sort-products");

    const countDisplay =
        document.getElementById("product-count");

    const emptyMessage =
        document.getElementById("empty-message");

    const categoryFilters =
        document.querySelectorAll('input[name="category"]');

    const priceFilters =
        document.querySelectorAll('input[name="price"]');


    function displayProducts() {

        const category = document.querySelector(
            'input[name="category"]:checked'
        ).value;

        const price = document.querySelector(
            'input[name="price"]:checked'
        ).value;

        const search = searchInput.value.toLowerCase();

        const sort = sortSelect.value;

        let filteredProducts = products.filter(product => {

            const matchesCategory =
                category === "all" ||
                product.category === category;

            const matchesSearch =
                product.name.toLowerCase().includes(search);

            let matchesPrice = true;

            if (price === "under1000") {
                matchesPrice = product.price < 1000;
            }

            if (price === "1000to2000") {
                matchesPrice =
                    product.price >= 1000 &&
                    product.price <= 2000;
            }

            if (price === "above2000") {
                matchesPrice = product.price > 2000;
            }

            return matchesCategory &&
                   matchesSearch &&
                   matchesPrice;

        });


        // SORT PRODUCTS

        if (sort === "low") {
            filteredProducts.sort(
                (a, b) => a.price - b.price
            );
        }

        if (sort === "high") {
            filteredProducts.sort(
                (a, b) => b.price - a.price
            );
        }

        if (sort === "az") {
            filteredProducts.sort(
                (a, b) => a.name.localeCompare(b.name)
            );
        }


        // DISPLAY PRODUCTS

        productGrid.innerHTML = filteredProducts.map(product => `

            <article class="shop-product-card">

                <a href="product.html?id=${product.id}">

                    <img src="${product.image}"
                         alt="${product.name}">

                    <h3>${product.name}</h3>

                </a>

                <p class="product-category">
                    ${product.category}
                </p>

                <p class="product-price">
                    KSh ${product.price.toLocaleString("en-KE")}
                </p>

            </article>

        `).join("");


        countDisplay.textContent =
            `${filteredProducts.length} products`;

        emptyMessage.hidden =
            filteredProducts.length !== 0;

    }


    // FILTER EVENTS

    categoryFilters.forEach(filter => {
        filter.addEventListener("change", displayProducts);
    });

    priceFilters.forEach(filter => {
        filter.addEventListener("change", displayProducts);
    });

    searchInput.addEventListener("input", displayProducts);

    sortSelect.addEventListener("change", displayProducts);


    // CLEAR FILTERS

    document.getElementById("clear-filters")
        .addEventListener("click", () => {

            document.querySelector(
                'input[name="category"][value="all"]'
            ).checked = true;

            document.querySelector(
                'input[name="price"][value="all"]'
            ).checked = true;

            searchInput.value = "";

            sortSelect.value = "default";

            displayProducts();

        });


    // INITIAL CATEGORY FROM URL

    const params = new URLSearchParams(window.location.search);

    const initialCategory = params.get("category");

    if (["bags", "clothing", "accessories"].includes(initialCategory)) {

        const categoryInput = document.querySelector(
            `input[name="category"][value="${initialCategory}"]`
        );

        categoryInput.checked = true;

    }

    displayProducts();

}


// =================================
// HOMEPAGE FEATURED PRODUCTS
// =================================

const featuredContainer =
    document.getElementById("featured-products");

if (featuredContainer) {

    featuredContainer.innerHTML = products.slice(0, 4).map(product => `

        <article class="product-card">

            <a href="product.html?id=${product.id}">

                <img src="${product.image}"
                     alt="${product.name}">

                <h3>${product.name}</h3>

            </a>

            <p>
                KSh ${product.price.toLocaleString("en-KE")}
            </p>

        </article>

    `).join("");

}


// =================================
// SHOPPING BAG COUNT
// =================================

const cart = JSON.parse(
    localStorage.getItem("cart")
) || [];

const cartCount =
    document.getElementById("cart-count");

if (cartCount) {

    cartCount.textContent = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

}

