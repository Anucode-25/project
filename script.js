
// Coffee Products
const products = [
    { id: 1, name: "Classic Espresso", price: 120 },
    { id: 2, name: "Cappuccino", price: 180 },
    { id: 3, name: "Cafe Latte", price: 170 },
    { id: 4, name: "Chocolate Mocha", price: 200 },
    { id: 5, name: "Cold Coffee", price: 190 },
    { id: 6, name: "Cold Brew", price: 180 },
    { id: 7, name: "Vanilla Latte", price: 210 },
    { id: 8, name: "Arabica Beans", price: 350 }
];

// Empty Cart Array
let cart = [];


// Add to Cart Function
function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

}


// Display Cart
function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const cartTotal = document.getElementById("cart-total");

    const cartCount = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;


    if (cart.length === 0) {

        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty!</p>';

    }


    cart.forEach(item => {

        total += item.price * item.quantity;

        count += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>Price: ₹${item.price}</p>

                <div class="quantity">

                    <button onclick="decreaseQuantity(${item.id})">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="increaseQuantity(${item.id})">+</button>

                </div>

                <p>Subtotal: ₹${item.price * item.quantity}</p>

                <button onclick="removeItem(${item.id})">
                    Remove
                </button>

            </div>

        `;

    });


    cartTotal.innerText = total;

    cartCount.innerText = count;

}


// Increase Quantity
function increaseQuantity(id) {

    const item = cart.find(product => product.id === id);

    item.quantity++;

    updateCart();

}


// Decrease Quantity
function decreaseQuantity(id) {

    const item = cart.find(product => product.id === id);

    item.quantity--;

    if (item.quantity === 0) {

        removeItem(id);

    } else {

        updateCart();

    }

}


// Remove Product
function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();

}
