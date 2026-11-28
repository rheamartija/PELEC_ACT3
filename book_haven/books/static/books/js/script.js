
// LOAD CART FROM LOCAL STORAGE
let cart = JSON.parse(localStorage.getItem("bookHavenCart")) || {};


// UPDATE CART COUNTER
function updateCartCount() {

    let totalItems = 0;

    Object.values(cart).forEach(function(item) {
        totalItems += item.quantity;
    });

    const cartCount = document.getElementById("cartCount");

    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}


// ADD BOOK TO CART
function addToCart(bookId, bookTitle, bookPrice) {

    if (cart[bookId]) {

        cart[bookId].quantity += 1;

    } else {

        cart[bookId] = {
            title: bookTitle,
            price: parseFloat(bookPrice),
            quantity: 1
        };

    }

    localStorage.setItem("bookHavenCart", JSON.stringify(cart));

    updateCartCount();

    showNotification(bookTitle + " added to cart!");
}


// SHOW NOTIFICATION
function showNotification(message) {

    const toast = document.getElementById("cartToast");
    const toastMessage = document.getElementById("toastMessage");

    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;

    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(function() {
        toast.classList.remove("show");
    }, 2500);
}


// DISPLAY CART
function showCart() {

    let total = 0;

    let cartContent = "YOUR BOOK HAVEN CART\n\n";

    const items = Object.values(cart);

    if (items.length === 0) {

        alert("Your cart is currently empty.");

        return;
    }

    items.forEach(function(item) {

        let subtotal = item.price * item.quantity;

        total += subtotal;

        cartContent +=
            item.title +
            "\nQuantity: " + item.quantity +
            "\nPrice: ₱" + item.price.toFixed(2) +
            "\nSubtotal: ₱" + subtotal.toFixed(2) +
            "\n\n";

    });

    cartContent +=
        "TOTAL: ₱" + total.toFixed(2);

    alert(cartContent);
}


// SEARCH BOOKS AND INITIALIZE CART
document.addEventListener("DOMContentLoaded", function() {

    // Update cart counter when page loads
    updateCartCount();


    // SEARCH FUNCTION
    const searchInput = document.getElementById("bookSearch");

    const bookCards = document.querySelectorAll(".book-card");

    const noResults = document.getElementById("noResults");


    function filterBooks() {

        const searchValue = searchInput.value.toLowerCase();

        let visibleBooks = 0;

        bookCards.forEach(function(card) {

            const title = card.dataset.title || "";

            const author = card.dataset.author || "";

            const matchesSearch =
                title.includes(searchValue) ||
                author.includes(searchValue);

            if (matchesSearch) {

                card.style.display = "block";

                visibleBooks++;

            } else {

                card.style.display = "none";

            }

        });


        // Show message when no books match
        if (noResults) {

            noResults.style.display =
                visibleBooks === 0 ? "block" : "none";

        }

    }


    if (searchInput) {

        searchInput.addEventListener("input", filterBooks);

    }


    // CART BUTTON
    const cartButton = document.getElementById("cartButton");

    if (cartButton) {

        cartButton.addEventListener("click", showCart);

    }

});
