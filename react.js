// =========================
// NAVBAR
// =========================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}


// =========================
// MENU FILTER
// =========================

const filterButtons = document.querySelectorAll(".menu-filter button");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.getAttribute("data-filter");

        menuCards.forEach(card => {

            const cardCategory = card.getAttribute("data-category");

            if (category === "all" || cardCategory === category) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});


// =========================
// SHOPPING CART
// =========================

let cart = [];

const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".menu-card");

        const name = card.querySelector("h3").textContent;
        const price = card.querySelector(".menu-price").textContent;

        cart.push({
            name: name,
            price: price
        });

        updateCart();

        alert(name + " added to cart!");

    });

});


// =========================
// UPDATE CART
// =========================

function updateCart() {

    const cartCount = document.querySelector(".cart-count");

    if (cartCount) {
        cartCount.textContent = cart.length;
    }

}


// =========================
// BOOKING FORM
// =========================

const bookingForm = document.querySelector(".booking-form");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.querySelector("#name");
        const email = document.querySelector("#email");
        const phone = document.querySelector("#phone");
        const date = document.querySelector("#date");

        if (
            name &&
            email &&
            phone &&
            date &&
            name.value !== "" &&
            email.value !== "" &&
            phone.value !== "" &&
            date.value !== ""
        ) {

            alert("Your table has been booked successfully!");

            bookingForm.reset();

        } else {

            alert("Please fill in all required fields.");

        }

    });

}


// =========================
// NAVBAR SCROLL EFFECT
// =========================

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


// =========================
// CLOSE MOBILE MENU
// =========================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        if (navLinks) {
            navLinks.classList.remove("active");
        }

    });

});


// =========================
// CURRENT YEAR
// =========================

const year = document.querySelector("#year");

if (year) {
    year.textContent = new Date().getFullYear();
}