const cartBtn = document.getElementById("cartBtn");
const closeCart = document.getElementById("closeCart");
const cart = document.getElementById("cart");

const cartItems = document.getElementById("cart-items");
const total = document.getElementById("total");
const count = document.getElementById("cart-count");

// Load cart from localStorage
let shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];

// Open cart
cartBtn.onclick = () => {
    cart.classList.add("active");
};

// Close cart
closeCart.onclick = () => {
    cart.classList.remove("active");
};

// Add products
document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);
        const image = button.dataset.image;

        const existing = shoppingCart.find(item => item.name === name);

        if(existing){
            existing.quantity++;
        }else{
            shoppingCart.push({
                name,
                price,
                image,
                quantity:1
            });
        }

        saveCart();

    });

});

// Save cart
function saveCart(){

    localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));

    updateCart();

}

// Update cart
function updateCart(){

    cartItems.innerHTML="";

    let totalPrice=0;
    let totalItems=0;

    shoppingCart.forEach((item,index)=>{

        totalPrice += item.price * item.quantity;
        totalItems += item.quantity;

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}">

            <div class="cart-info">

                <h4>${item.name}</h4>

                <p>R${item.price}</p>

                <p>Quantity: ${item.quantity}</p>

            </div>

            <button class="remove" onclick="removeItem(${index})">

                Delete

            </button>

        </div>

        `;

    });

    total.innerText = totalPrice;
    count.innerText = totalItems;

}

// Remove product
function removeItem(index){

    shoppingCart.splice(index,1);

    saveCart();

}

window.removeItem = removeItem;

// Checkout
document.querySelector(".checkout").addEventListener("click",()=>{

    if(shoppingCart.length===0){

        alert("Your cart is empty.");

        return;

    }

    alert("Thank you for your purchase!");

    shoppingCart=[];

    saveCart();

});

// Load cart when page opens
updateCart();