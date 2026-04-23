
const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(item => {
  item.addEventListener("click", () => {
    if (window.innerWidth <= 600) {
      item.classList.toggle("active");
    }
  });
});

let bagCount = 0;
const bagText = document.getElementById("bag");

// select all Add to Bag buttons
const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    bagCount++;
    bagText.textContent = `BAG (${bagCount})`;
  });
});

const toggle = document.getElementById("themeToggle");

toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
});

let cart = [];

// ADD TO CART
document.querySelectorAll(".btn").forEach((btn, index) => {
  btn.addEventListener("click", () => {
    let card = btn.closest(".card-product");
    
    let name = card.querySelector(".name").innerText;
    let price = parseFloat(card.querySelector(".price").innerText.replace("$",""));
    let img = card.querySelector("img").src;

    let existing = cart.find(item => item.name === name);

    if(existing){
      existing.qty += 1;
    } else {
      cart.push({name, price, img, qty:1});
    }

    openCart();
    renderCart();
  });
});

// OPEN CART
function openCart(){
  document.getElementById("cartPage").classList.add("active");
}

// CLOSE CART
function closeCart(){
  document.getElementById("cartPage").classList.remove("active");
}

// RENDER CART
function renderCart(){
  let container = document.getElementById("cartItems");
  container.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    container.innerHTML += `
      <div class="cart-item">
        <img src="${item.img}">
        
        <div class="cart-info">
          <h5>${item.name}</h5>
          <p>$${item.price}</p>

          <div class="qty">
            <button onclick="changeQty(${index}, -1)">-</button>
            <span>${item.qty}</span>
            <button onclick="changeQty(${index}, 1)">+</button>
          </div>
        </div>

        <button class="remove" onclick="removeItem(${index})">X</button>
      </div>
    `;
  });

  document.getElementById("cartTotal").innerText = total.toFixed(2);
}

// CHANGE QUANTITY
function changeQty(index, change){
  cart[index].qty += change;

  if(cart[index].qty <= 0){
    cart.splice(index,1);
  }

  renderCart();
}

// REMOVE ITEM
function removeItem(index){
  cart.splice(index,1);
  renderCart();
}
// ===== ADMIN LOGIN =====
function loginAdmin(){
  let user = document.getElementById("adminUser").value;
  let pass = document.getElementById("adminPass").value;

  if(user === "admin" && pass === "1234"){
    sessionStorage.setItem("admin","true");

    document.getElementById("adminLogin").style.display = "none";
    document.getElementById("adminPanel").classList.add("active");

    loadAdminProducts();
  } else {
    document.getElementById("loginError").innerText = "Invalid login!";
  }
}

// CHECK SESSION
if(sessionStorage.getItem("admin") === "true"){
  document.getElementById("adminLogin").style.display = "none";
  document.getElementById("adminPanel").classList.add("active");
  loadAdminProducts();
}

// LOGOUT
function logoutAdmin(){
  sessionStorage.removeItem("admin");
  location.reload();
}

// ===== PRODUCT STORAGE =====
let products = JSON.parse(localStorage.getItem("products")) || [];

// ADD PRODUCT
function addProduct(){
  let name = document.getElementById("pName").value;
  let price = document.getElementById("pPrice").value;
  let img = document.getElementById("pImg").value;

  products.push({name, price, img});
  localStorage.setItem("products", JSON.stringify(products));

  loadAdminProducts();
}

// LOAD ADMIN PRODUCTS
function loadAdminProducts(){
  let box = document.getElementById("adminProducts");
  box.innerHTML = "";

  products.forEach((p, i) => {
    box.innerHTML += `
      <div style="display:flex;gap:10px;align-items:center;margin:10px 0;">
        <img src="${p.img}" width="50">
        <span>${p.name} - $${p.price}</span>
        <button onclick="deleteProduct(${i})">Delete</button>
      </div>
    `;
  });
}

// DELETE PRODUCT
function deleteProduct(i){
  products.splice(i,1);
  localStorage.setItem("products", JSON.stringify(products));
  loadAdminProducts();
}