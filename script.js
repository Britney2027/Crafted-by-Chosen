
// =====================================
// PRODUCT DATABASE
// =====================================

const products = [

    {
        id: 1,
        name: "The Everyday Crochet Bag",
        category: "bags",
        price: 1800,
        image: "assets/images/bag.jpg",
        images: ["assets/images/bag.jpg"],
        description: "A beautifully handcrafted crochet bag designed to add a touch of effortless elegance to your everyday style.",
        sizes: [],
        colors: [
            { name: "Blush Pink", hex: "#EBCBD2" },
            { name: "Cream", hex: "#FAF7F2" },
            { name: "Lavender", hex: "#DCD5EA" }
        ]
    },

    {
        id: 2,
        name: "The Signature Crochet Top",
        category: "clothing",
        price: 1500,
        image: "assets/images/clothing.jpg",
        images: ["assets/images/clothing.jpg"],
        description: "A timeless handmade crochet top. Perfect for styling with your favourite everyday pieces.",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: [
            { name: "Blush Pink", hex: "#EBCBD2" },
            { name: "Cream", hex: "#FAF7F2" },
            { name: "Butter Yellow", hex: "#F5E8B9" }
        ]
    },

    {
        id: 3,
        name: "The Handmade Accessory",
        category: "accessories",
        price: 800,
        image: "assets/images/accessories.jpg",
        images: ["assets/images/accessories.jpg"],
        description: "A delicate handmade accessory that brings a little personality to your outfit.",
        sizes: [],
        colors: [
            { name: "Pink", hex: "#EBCBD2" },
            { name: "Lavender", hex: "#DCD5EA" }
        ]
    },

    {
        id: 4,
        name: "The Statement Collection",
        category: "bags",
        price: 2200,
        image: "assets/images/hero.jpg",
        images: ["assets/images/hero.jpg"],
        description: "A distinctive crochet creation for those who love expressing themselves through fashion.",
        sizes: [],
        colors: [
            { name: "Cream", hex: "#FAF7F2" },
            { name: "Chocolate", hex: "#40332F" }
        ]
    },

    {
        id: 5,
        name: "The Soft Crochet Cardigan",
        category: "clothing",
        price: 2800,
        image: "assets/images/clothing.jpg",
        images: ["assets/images/clothing.jpg"],
        description: "A cosy handmade cardigan with a timeless silhouette and beautiful crochet texture.",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: [
            { name: "Blush Pink", hex: "#EBCBD2" },
            { name: "Cream", hex: "#FAF7F2" },
            { name: "Lavender", hex: "#DCD5EA" }
        ]
    },

    {
        id: 6,
        name: "The Mini Crochet Purse",
        category: "bags",
        price: 1200,
        image: "assets/images/bag.jpg",
        images: ["assets/images/bag.jpg"],
        description: "A charming handmade purse for carrying your everyday essentials.",
        sizes: [],
        colors: [
            { name: "Pink", hex: "#EBCBD2" },
            { name: "Cream", hex: "#FAF7F2" }
        ]
    },

    {
        id: 7,
        name: "The Crochet Headband",
        category: "accessories",
        price: 500,
        image: "assets/images/accessories.jpg",
        images: ["assets/images/accessories.jpg"],
        description: "A simple yet beautiful crochet headband, made to complete your look.",
        sizes: [],
        colors: [
            { name: "Pink", hex: "#EBCBD2" },
            { name: "Lavender", hex: "#DCD5EA" }
        ]
    },

    {
        id: 8,
        name: "The Summer Crochet Top",
        category: "clothing",
        price: 1700,
        image: "assets/images/clothing.jpg",
        images: ["assets/images/clothing.jpg"],
        description: "A lightweight crochet piece designed for effortless styling.",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: [
            { name: "Butter Yellow", hex: "#F5E8B9" },
            { name: "Cream", hex: "#FAF7F2" }
        ]
    }

];


// =====================================
// HELPER: FORMAT PRICE
// =====================================

function formatPrice(price) {
    return "KSh " + price.toLocaleString("en-KE");
}


// =====================================
// HOMEPAGE FEATURED PRODUCTS
// =====================================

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

            <p>${formatPrice(product.price)}</p>

        </article>

    `).join("");

}


// =====================================
// SHOP PAGE
// =====================================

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
                    ${formatPrice(product.price)}
                </p>

            </article>

        `).join("");


        countDisplay.textContent =
            `${filteredProducts.length} products`;

        emptyMessage.hidden =
            filteredProducts.length !== 0;

    }


    categoryFilters.forEach(filter => {
        filter.addEventListener("change", displayProducts);
    });

    priceFilters.forEach(filter => {
        filter.addEventListener("change", displayProducts);
    });

    searchInput.addEventListener("input", displayProducts);

    sortSelect.addEventListener("change", displayProducts);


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


    const params =
        new URLSearchParams(window.location.search);

    const initialCategory = params.get("category");

    if (["bags", "clothing", "accessories"].includes(initialCategory)) {

        document.querySelector(
            `input[name="category"][value="${initialCategory}"]`
        ).checked = true;

    }

    displayProducts();

}


// =====================================
// PRODUCT DETAILS PAGE
// =====================================

const productDetails =
    document.getElementById("product-details");

if (productDetails) {

    const params =
        new URLSearchParams(window.location.search);

    const productId = Number(params.get("id"));

    const product = products.find(
        item => item.id === productId
    );


    if (!product) {

        productDetails.innerHTML = `
            <div class="empty-message">
                <h2>Product not found.</h2>
                <p>Let's find something else for you.</p>
                <a href="shop.html">Return to shop →</a>
            </div>
        `;

    } else {

        let selectedSize = "";
        let selectedColor = product.colors[0] || null;
        let quantity = 1;
        let activeImage = product.images[0];


        document.getElementById("breadcrumb-name").textContent =
            product.name;


        productDetails.innerHTML = `

            <div class="product-details-layout">

                <div class="product-gallery">

                    <div class="product-thumbnails">

                        ${product.images.map((image, index) => `
                            <img
                                src="${image}"
                                alt="${product.name}"
                                class="${index === 0 ? "active" : ""}"
                                data-image="${image}"
                            >
                        `).join("")}

                    </div>

                    <img
                        id="main-product-image"
                        class="main-product-image"
                        src="${product.image}"
                        alt="${product.name}"
                    >

                </div>


                <div class="product-information">

                    <p class="eyebrow">
                        ${product.category.toUpperCase()}
                    </p>

                    <h1>${product.name}</h1>

                    <p class="detail-price">
                        ${formatPrice(product.price)}
                    </p>

                    <p class="product-description">
                        ${product.description}
                    </p>


                    ${product.sizes.length ? `

                        <div class="product-option">

                            <h3>Select size</h3>

                            <div class="option-buttons" id="size-options">

                                ${product.sizes.map(size => `
                                    <button
                                        class="option-button"
                                        data-size="${size}"
                                    >
                                        ${size}
                                    </button>
                                `).join("")}

                            </div>

                        </div>

                    ` : ""}


                    <div class="product-option">

                        <h3>
                            Colour:
                            <span id="selected-color-name">
                                ${selectedColor ? selectedColor.name : "Standard"}
                            </span>
                        </h3>

                        <div class="option-buttons" id="color-options">

                            ${product.colors.map((color, index) => `
                                <button
                                    class="color-option ${index === 0 ? "selected" : ""}"
                                    style="background:${color.hex}"
                                    title="${color.name}"
                                    data-color="${color.name}"
                                    aria-label="${color.name}"
                                ></button>
                            `).join("")}

                        </div>

                    </div>


                    <div class="product-option">

                        <h3>Quantity</h3>

                        <div class="quantity-control">

                            <button id="decrease-quantity">−</button>

                            <span id="quantity-value">1</span>

                            <button id="increase-quantity">+</button>

                        </div>

                    </div>


                    <button id="add-to-cart" class="add-to-cart">
                        ADD TO SHOPPING BAG
                    </button>

                    <p class="product-note">
                        Thoughtfully handmade, just for you.
                    </p>

                </div>

            </div>

        `;


        // IMAGE GALLERY

        const thumbnails = document.querySelectorAll(
            ".product-thumbnails img"
        );

        const mainImage =
            document.getElementById("main-product-image");

        thumbnails.forEach(thumbnail => {

            thumbnail.addEventListener("click", () => {

                activeImage = thumbnail.dataset.image;

                mainImage.src = activeImage;

                thumbnails.forEach(item =>
                    item.classList.remove("active")
                );

                thumbnail.classList.add("active");

            });

        });


        // SIZE SELECTION

        document.querySelectorAll("[data-size]").forEach(button => {

            button.addEventListener("click", () => {

                selectedSize = button.dataset.size;

                document.querySelectorAll("[data-size]")
                    .forEach(item =>
                        item.classList.remove("selected")
                    );

                button.classList.add("selected");

            });

        });


        // COLOUR SELECTION

        document.querySelectorAll("[data-color]").forEach(button => {

            button.addEventListener("click", () => {

                selectedColor = product.colors.find(
                    color => color.name === button.dataset.color
                );

                document.getElementById("selected-color-name")
                    .textContent = selectedColor.name;

                document.querySelectorAll("[data-color]")
                    .forEach(item =>
                        item.classList.remove("selected")
                    );

                button.classList.add("selected");

            });

        });


        // QUANTITY SELECTION

        const quantityDisplay =
            document.getElementById("quantity-value");

        document.getElementById("decrease-quantity")
            .addEventListener("click", () => {

                if (quantity > 1) {
                    quantity--;
                    quantityDisplay.textContent = quantity;
                }

            });

        document.getElementById("increase-quantity")
            .addEventListener("click", () => {

                quantity++;
                quantityDisplay.textContent = quantity;

            });


        // ADD TO SHOPPING BAG

        document.getElementById("add-to-cart")
            .addEventListener("click", () => {

                if (product.sizes.length && !selectedSize) {

                    alert("Please select a size first.");

                    return;

                }


                const cart = JSON.parse(
                    localStorage.getItem("cart")
                ) || [];


                // Match the same product and chosen options

                const existingItem = cart.find(item =>
                    item.id === product.id &&
                    item.selectedSize === selectedSize &&
                    item.selectedColor ===
                        (selectedColor ? selectedColor.name : "")
                );


                if (existingItem) {

                    existingItem.quantity += quantity;

                } else {

                    cart.push({

                        id: product.id,

                        name: product.name,

                        price: product.price,

                        image: product.image,

                        selectedSize: selectedSize,

                        selectedColor:
                            selectedColor ? selectedColor.name : "",

                        quantity: quantity

                    });

                }


                localStorage.setItem(
                    "cart",
                    JSON.stringify(cart)
                );


                updateCartCount();

                alert("Your product has been added to your shopping bag!");

            });


        // RELATED PRODUCTS

        const relatedProducts =
            document.getElementById("related-products");

        const related = products
            .filter(item =>
                item.id !== product.id &&
                item.category === product.category
            )
            .slice(0, 4);


        relatedProducts.innerHTML = related.map(item => `

            <article class="product-card">

                <a href="product.html?id=${item.id}">

                    <img src="${item.image}" alt="${item.name}">

                    <h3>${item.name}</h3>

                </a>

                <p>${formatPrice(item.price)}</p>

            </article>

        `).join("");

    }

}


// =====================================
// SHOPPING CART COUNT
// =====================================

function updateCartCount() {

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

}


// =====================================
// SHOPPING CART DISPLAY AND MANAGEMENT
// =====================================

function renderCart() {
    const cartItemsContainer = document.getElementById("cart-items");
    const emptyCart = document.getElementById("empty-cart");
    const cartSummary = document.getElementById("cart-summary");

    // Only run this function on the cart page
    if (!cartItemsContainer) return;

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Show empty cart message when there are no products
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = "";
        emptyCart.hidden = false;
        cartSummary.hidden = true;
        updateCartCount();
        return;
    }

    emptyCart.hidden = true;
    cartSummary.hidden = false;

    let subtotal = 0;

    cartItemsContainer.innerHTML = cart.map((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-info">
                    <h3>${item.name}</h3>

                    <p>Size: ${item.selectedSize || "One Size"}</p>
                    <p>Colour: ${item.selectedColor || "Default"}</p>

                    <p class="cart-item-price">
                        ${formatPrice(item.price)}
                    </p>

                    <div class="cart-item-actions">

                        <div class="quantity-control">
                            <button type="button"
                                data-action="decrease"
                                data-index="${index}">−</button>

                            <span>${item.quantity}</span>

                            <button type="button"
                                data-action="increase"
                                data-index="${index}">+</button>
                        </div>

                        <button type="button"
                            class="remove-item"
                            data-action="remove"
                            data-index="${index}">
                            Remove
                        </button>

                    </div>
                </div>
            </div>
        `;
    }).join("");

    // Update order totals
    document.getElementById("cart-subtotal").textContent =
        formatPrice(subtotal);

    document.getElementById("cart-total").textContent =
        formatPrice(subtotal);

    updateCartCount();
}


// Handle quantity changes and product removal
const cartItemsElement = document.getElementById("cart-items");

if (cartItemsElement) {
    cartItemsElement.addEventListener("click", function(event) {

        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const index = Number(button.dataset.index);
        const action = button.dataset.action;

        const cart = JSON.parse(localStorage.getItem("cart")) || [];

        if (!cart[index]) return;

        if (action === "increase") {
            cart[index].quantity++;
        }

        if (action === "decrease") {
            cart[index].quantity--;

            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }
        }

        if (action === "remove") {
            cart.splice(index, 1);
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        renderCart();
    });
}


// Display saved cart products
renderCart();


updateCartCount();



// =================================
// GO TO CHECKOUT
// =================================

const checkoutButton = document.getElementById("checkout-button");

if (checkoutButton) {
    checkoutButton.addEventListener("click", function () {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];

        if (cart.length === 0) {
            alert("Your shopping bag is empty!");
            return;
        }

        window.location.href = "checkout.html";
    });
}


// =================================
// CHECKOUT ORDER SUMMARY
// =================================

function renderCheckoutSummary() {
    const checkoutItems = document.getElementById("checkout-items");

    if (!checkoutItems) return;

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const subtotalElement = document.getElementById("checkout-subtotal");
    const totalElement = document.getElementById("checkout-total");

    if (cart.length === 0) {
        checkoutItems.innerHTML = `
            <p class="empty-checkout">
                Your shopping bag is empty.
                <a href="shop.html">Explore our collection</a>
            </p>
        `;

        subtotalElement.textContent = "KSh 0";
        totalElement.textContent = "KSh 0";

        const orderButton = document.querySelector(".place-order-button");

        if (orderButton) orderButton.disabled = true;

        return;
    }

    let subtotal = 0;

    checkoutItems.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        return `
            <div class="checkout-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>Quantity: ${item.quantity}</p>
                    ${item.selectedSize ? `<p>Size: ${item.selectedSize}</p>` : ""}
                    ${item.selectedColor ? `<p>Colour: ${item.selectedColor}</p>` : ""}
                </div>

                <strong>${formatPrice(itemTotal)}</strong>
            </div>
        `;
    }).join("");

    subtotalElement.textContent = formatPrice(subtotal);
    totalElement.textContent = formatPrice(subtotal);
}

renderCheckoutSummary();


const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const cart = JSON.parse(localStorage.getItem("cart")) || [];

        if (cart.length === 0) {
            alert("Your shopping bag is empty!");
            window.location.href = "shop.html";
            return;
        }

        if (!checkoutForm.reportValidity()) {
            return;
        }

        const orderNumber =
            "LBC-" + Date.now().toString().slice(-8);

        const subtotal = cart.reduce((total, item) => {
            return total + item.price * item.quantity;
        }, 0);

        const order = {
            orderNumber: orderNumber,
            date: new Date().toISOString(),

            customer: {
                name: document.getElementById("customer-name").value.trim(),
                email: document.getElementById("customer-email").value.trim(),
                phone: document.getElementById("customer-phone").value.trim()
            },

            delivery: {
                county: document.getElementById("delivery-county").value.trim(),
                town: document.getElementById("delivery-town").value.trim(),
                estate: document.getElementById("delivery-estate").value.trim(),
                instructions: document.getElementById("delivery-instructions").value.trim()
            },

            paymentMethod: document.querySelector(
                'input[name="paymentMethod"]:checked'
            )?.value || "Not selected",

            items: cart,
            subtotal: subtotal,
            total: subtotal,
            status: "Pending"
        };

        const orders = JSON.parse(localStorage.getItem("orders")) || [];

        orders.push(order);

        localStorage.setItem("orders", JSON.stringify(orders));
        localStorage.setItem("latestOrder", JSON.stringify(order));

        localStorage.removeItem("cart");

        window.location.href = "order-success.html";
    });
}


const successOrderNumber = document.getElementById(
    "success-order-number"
);

if (successOrderNumber) {
    const order = JSON.parse(
        localStorage.getItem("latestOrder")
    );

    if (!order) {
        window.location.href = "shop.html";
    } else {
        successOrderNumber.textContent = order.orderNumber;

        document.getElementById(
            "success-customer-details"
        ).innerHTML = `
            <strong>Customer:</strong> ${order.customer.name}<br>
            <strong>Phone:</strong> ${order.customer.phone}<br>
            <strong>Delivery:</strong> ${order.delivery.estate},
            ${order.delivery.town}, ${order.delivery.county}
        `;

        document.getElementById(
            "success-order-items"
        ).innerHTML = order.items.map(item => `
            <div class="success-item">
                <span>
                    ${item.name} × ${item.quantity}
                </span>
                <strong>${formatPrice(item.price * item.quantity)}</strong>
            </div>
        `).join("");

        document.getElementById(
            "success-order-total"
        ).textContent = formatPrice(order.total);
    }
}


const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("contact-name").value.trim();
        const email = document.getElementById("contact-email").value.trim();
        const subject = document.getElementById("contact-subject").value.trim();
        const message = document.getElementById("contact-message").value.trim();

        const whatsappMessage =
            `Hello Looped by Chosen!\n\n` +
            `Name: ${name}\n` +
            `Email: ${email}\n` +
            `Subject: ${subject}\n\n` +
            `Message: ${message}`;

        const whatsappURL =
            "https://wa.me/254113019076?text=" +
            encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank");

        contactForm.reset();
    });
}
