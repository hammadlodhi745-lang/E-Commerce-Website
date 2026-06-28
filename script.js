

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");

const addButtons = document.querySelectorAll(".add-cart");


addButtons.forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        cart.push({
            name,
            price
        });

        updateCart();

    });

});

function updateCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p class='text-muted'>No products added.</p>";

        cartTotal.innerHTML = "$0";
        cartCount.innerHTML = "0";

        return;

    }

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `

        <div class="cart-item">

            <div>

                <h6>${item.name}</h6>

                <small>$${item.price}</small>

            </div>

            <button
                class="btn btn-danger btn-sm"
                onclick="removeItem(${index})">

                Remove

            </button>

        </div>

        `;

    });

    cartTotal.innerHTML = "$" + total;
    cartCount.innerHTML = cart.length;

}


function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}

const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");

if (priceRange && priceValue) {

    priceValue.innerHTML = "$" + priceRange.value;

    priceRange.addEventListener("input", function () {

        priceValue.innerHTML = "$" + this.value;

    });

}

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


const subscribeBtn = document.querySelector(".input-group .btn");

if (subscribeBtn) {

    subscribeBtn.addEventListener("click", () => {

        alert("Thank you for subscribing!");

    });

}


const shopBtn = document.querySelector(".hero .btn");

if (shopBtn) {

    shopBtn.addEventListener("mouseenter", () => {

        shopBtn.classList.add("shadow-lg");

    });

    shopBtn.addEventListener("mouseleave", () => {

        shopBtn.classList.remove("shadow-lg");

    });

}


console.log("TechStore Loaded Successfully!");