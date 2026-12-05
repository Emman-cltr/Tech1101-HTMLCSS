const products = [];   // { name: "Apple", price: 1.5 or null }
let cart = [];         // { name, price, units, total }
let selectedUnits = 0;

const newProductName = document.getElementById("newProductName");
const addProductBtn = document.getElementById("addProductBtn");
const productSelect = document.getElementById("productSelect");
const productPrice = document.getElementById("productPrice");
const addPriceBtn = document.getElementById("addPriceBtn");

const newTransactionBtn = document.getElementById("newTransactionBtn");
const checkoutSelect = document.getElementById("checkoutSelect");
const numButtons = document.querySelectorAll(".num-btn");
const unitInput = document.getElementById("unitInput");
const addToCartBtn = document.getElementById("addToCartBtn");
const payBtn = document.getElementById("payBtn");
const receipt = document.getElementById("receipt");

// Dropdown Menu
function refreshDropdowns() {
    // remember what was selected so it doesn't jump back to the first item
    const adminIndex = productSelect.selectedIndex;
    const checkoutIndex = checkoutSelect.selectedIndex;

    productSelect.innerHTML = "";
    checkoutSelect.innerHTML = "";

    for (let i = 0; i < products.length; i++) {
        // Admin dropdown: name only
        const adminOption = document.createElement("option");
        adminOption.textContent = products[i].name;
        adminOption.value = i;
        productSelect.appendChild(adminOption);

        // Checkout dropdown: name and price
        const checkoutOption = document.createElement("option");
        if (products[i].price === null) {
            checkoutOption.textContent = products[i].name + " - no price set";
        } else {
            checkoutOption.textContent = products[i].name + " - $" + products[i].price.toFixed(2);
        }
        checkoutOption.value = i;
        checkoutSelect.appendChild(checkoutOption);
    }

    if (adminIndex >= 0) productSelect.selectedIndex = adminIndex;
    if (checkoutIndex >= 0) checkoutSelect.selectedIndex = checkoutIndex;
}

//  Making Admin Add products 
addProductBtn.addEventListener("click", function () {
    const name = newProductName.value.trim();

    if (name === "") {
        alert("Please enter a product name.");
        return;
    }

    products.push({ name: name, price: null });
    refreshDropdowns();
    newProductName.value = "";
});

// Setting Price
addPriceBtn.addEventListener("click", function () {
    if (products.length === 0) {
        alert("Add a product first.");
        return;
    }

    const price = parseFloat(productPrice.value);

    if (isNaN(price) || price <= 0) {
        alert("Please enter a valid price greater than 0.");
        return;
    }

    const index = parseInt(productSelect.value);
    products[index].price = price;

    productPrice.value = "";
    refreshDropdowns();
});

// Making the number Buttons 
numButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        selectedUnits = parseInt(btn.textContent);
        unitInput.value = selectedUnits;
    });
});

// Adding products to cart 
addToCartBtn.addEventListener("click", function () {
    if (products.length === 0) {
        alert("There are no products to sell.");
        return;
    }

    if (selectedUnits === 0) {
        alert("Please choose the number of units (1-9).");
        return;
    }

    const product = products[parseInt(checkoutSelect.value)];

    if (product.price === null) {
        alert(product.name + " has no price yet. Set it in the Admin section.");
        return;
    }

    cart.push({
        name: product.name,
        price: product.price,
        units: selectedUnits,
        total: product.price * selectedUnits
    });

    // reset the unit choice for the next item
    selectedUnits = 0;
    unitInput.value = "";

    console.log(cart);
});

// Payment And building of receipt
payBtn.addEventListener("click", function () {
    if (cart.length === 0) {
        alert("The cart is empty.");
        return;
    }

    let subtotal = 0;
    let rows = "";

    for (let i = 0; i < cart.length; i++) {
        subtotal += cart[i].total;
        rows += "<tr>" +
            "<td>" + cart[i].name + "</td>" +
            "<td>$" + cart[i].price.toFixed(2) + "</td>" +
            "<td>" + cart[i].units + "</td>" +
            "<td>$" + cart[i].total.toFixed(2) + "</td>" +
            "</tr>";
    }

    const tax = subtotal * 0.05;
    const grandTotal = subtotal + tax;

    receipt.innerHTML =
        "<p>" + new Date().toLocaleString() + "</p>" +
        "<table>" +
        "<tr><th>Product</th><th>Price/unit</th><th>Units</th><th>Total</th></tr>" +
        rows +
        "</table>" +
        "<p>Sub-total: $" + subtotal.toFixed(2) + "</p>" +
        "<p>Tax (5%): $" + tax.toFixed(2) + "</p>" +
        "<p><strong>Grand total: $" + grandTotal.toFixed(2) + "</strong></p>";

    // the sale is finished, so empty the cart (the receipt stays on screen)
    cart = [];
});

//  Resetting for a new transaction 
newTransactionBtn.addEventListener("click", function () {
    cart = [];
    selectedUnits = 0;
    unitInput.value = "";
    receipt.innerHTML = "";
});