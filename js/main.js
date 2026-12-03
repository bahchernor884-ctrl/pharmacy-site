const reviewForm = document.getElementById("review-form");
const reviewsList = document.getElementById("reviews-list");
const averageRating = document.getElementById("average-rating");

function showReview(name, text, rating) {
  const review = document.createElement("div");
  review.classList.add("review");

  const nameTag = document.createElement("strong");
  nameTag.textContent = name;
  review.appendChild(nameTag);

  if (rating > 0) {
    const starsTag = document.createElement("div");
    starsTag.classList.add("review-stars");
    starsTag.textContent = "★".repeat(rating) + "☆".repeat(5 - rating);
    review.appendChild(starsTag);
  }

  const textTag = document.createElement("p");
  textTag.textContent = text;
  review.appendChild(textTag);

  reviewsList.prepend(review);
}

function updateAverage(reviews) {
  const rated = reviews.filter(function (item) {
    return item.rating > 0;
  });

  if (rated.length === 0) {
    averageRating.textContent = "";
    return;
  }

  const total = rated.reduce(function (sum, item) {
    return sum + item.rating;
  }, 0);

  averageRating.textContent =
    "Average rating: " + (total / rated.length).toFixed(1) + " / 5 (" + rated.length + " reviews)";
}

if (reviewForm) {
  let savedReviews = JSON.parse(localStorage.getItem("cityStarsReviews")) || [];

  savedReviews.forEach(function (item) {
    showReview(item.name, item.text, item.rating || 0);
  });
  updateAverage(savedReviews);

  let selectedRating = 0;
  const starRating = document.getElementById("star-input");
  const stars = starRating.querySelectorAll("span");

  starRating.addEventListener("click", function (event) {
    if (event.target.dataset.value) {
      selectedRating = Number(event.target.dataset.value);

      stars.forEach(function (star) {
        star.classList.toggle("active", Number(star.dataset.value) <= selectedRating);
      });
    }
  });

  reviewForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("reviewer-name").value.trim();
    const text = document.getElementById("review-text").value.trim();

    if (name === "" || text === "") {
      return;
    }

    if (selectedRating === 0) {
      alert("Please choose a star rating.");
      return;
    }

    showReview(name, text, selectedRating);

    savedReviews.push({ name: name, text: text, rating: selectedRating });
    localStorage.setItem("cityStarsReviews", JSON.stringify(savedReviews));
    updateAverage(savedReviews);

    selectedRating = 0;
    stars.forEach(function (star) {
      star.classList.remove("active");
    });
    reviewForm.reset();
  });
}

const clearButton = document.getElementById("clear-reviews");
if (clearButton) {
  clearButton.addEventListener("click", function () {
    if (confirm("Are you sure you want to clear all reviews?")) {
      localStorage.removeItem("cityStarsReviews");
      savedReviews = [];
      reviewsList.innerHTML = "";
      updateAverage(savedReviews);
    }
  });
}

const searchBox = document.getElementById("search");
const productCards = document.querySelectorAll("#product-list .product-card");
const cartItemsList = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const cartEmptyMessage = document.getElementById("cart-empty");
const whatsappOrderButton = document.getElementById("whatsapp-order");
function loadCart() {
    try {
        return JSON.parse(localStorage.getItem("cityStarsCart")) || [];
    } catch (error) {
        console.error("Error loading cart from localStorage:", error);
        return [];
    }
}
let cart = loadCart();

// Keep the product search working.
if (searchBox) {
    searchBox.addEventListener("input", function () {
        const searchText = searchBox.value.toLowerCase();

        productCards.forEach(function (card) {
            const productDetails = (card.dataset.name + " " +
                card.querySelector("p").textContent).toLowerCase();
            card.style.display = productDetails.includes(searchText) ? "" : "none";
        });
    });
}

// Add one product or increase its quantity in the cart.
productCards.forEach(function (card) {
    const addButton = card.querySelector(".add-btn");
    if (!addButton) return;

    addButton.addEventListener("click", function () {
        const productName = card.dataset.name;
        const productPrice = Number(card.dataset.price);
        const existingItem = cart.find(function (cartItem) {
            return cartItem.name === productName;
        });

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ name: productName, price: productPrice, quantity: 1 });
        }

       showCart();
    });
});



// Draw the current cart and update its total and item count.
function showCart() {
     localStorage.setItem("cityStarsCart", JSON.stringify(cart));
  cartItemsList.replaceChildren();
    cartItemsList.replaceChildren();

    const itemCount = cart.reduce(function (count, cartItem) {
        return count + cartItem.quantity;
    }, 0);
    const total = cart.reduce(function (sum, cartItem) {
        return sum + cartItem.price * cartItem.quantity;
    }, 0);

    cartCount.textContent = itemCount;
    cartTotal.textContent = "Le " + total;
    cartEmptyMessage.hidden = cart.length > 0;
    whatsappOrderButton.disabled = cart.length === 0;

    cart.forEach(function (cartItem) {
        const line = document.createElement("li");
        const description = document.createElement("span");
        const removeButton = document.createElement("button");

        line.className = "cart-line";
        description.textContent =
            cartItem.name + " × " + cartItem.quantity +
            " — Le " + cartItem.price + " each";
        removeButton.type = "button";
        removeButton.className = "cart-remove";
        removeButton.textContent = "Remove";
        removeButton.setAttribute("aria-label", "Remove one " + cartItem.name);
        removeButton.addEventListener("click", function () {
            cartItem.quantity -= 1;

            if (cartItem.quantity === 0) {
                const itemIndex = cart.indexOf(cartItem);
                cart.splice(itemIndex, 1);
            }

            showCart();
        });

        line.append(description, removeButton);
        cartItemsList.append(line);
    });
}

// Send an itemized order message to the pharmacy on WhatsApp.
if (whatsappOrderButton) {
whatsappOrderButton.addEventListener("click", function () {
    const orderLines = cart.map(function (cartItem) {
        const lineTotal = cartItem.price * cartItem.quantity;
        return cartItem.name + " x " + cartItem.quantity +
            " — Le " + cartItem.price + " each (Le " + lineTotal + ")";
    });
    const total = cart.reduce(function (sum, cartItem) {
        return sum + cartItem.price * cartItem.quantity;
    }, 0);
    const message = "Hello, I would like to order:\n" +
        orderLines.join("\n") +
        "\nTotal: Le " + total;
    const whatsappUrl = "https://wa.me/23274449532?text=" +
        encodeURIComponent(message);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

showCart();

}
