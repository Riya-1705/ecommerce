// GET CART
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ADD TO CART
function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart");
    updateCartCount();
}

// UPDATE CART COUNT
function updateCartCount() {
    let count = document.getElementById("cartCount");
    if (count) {
        count.innerText = cart.length;
    }
}

// DISPLAY CART
function displayCart() {
    let list = document.getElementById("cartItems");
    let totalText = document.getElementById("total");

    if (!list) return;

    list.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        let li = document.createElement("li");
        li.innerHTML = `
            ${item.name} - ₹${item.price}
            <button onclick="removeItem(${index})">❌</button>
        `;
        list.appendChild(li);
        total += item.price;
    });

    totalText.innerText = "Total: ₹" + total;
}

// REMOVE ITEM
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
    updateCartCount();
}

// CLEAR CART
function clearCart() {
    cart = [];
    localStorage.removeItem("cart");
    displayCart();
    updateCartCount();
}

// AUTO LOAD
updateCartCount();
displayCart();

function goToPayment() {
    window.location.href = "payment.html";
}


// LOGIN FUNCTION
function login() {
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;

  if (email !== "" && pass !== "") {
    localStorage.setItem("user", email);
    alert("Login Successful");
    window.location.href = "index.html";
  } else {
    alert("Please enter email and password");
  }
}
