let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartCount = document.getElementById("cart-count");

function updateCartCount() {
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

updateCartCount();

function addToCart(id, name, price, image) {

    const product = {
        id,
        name,
        price,
        image
    };

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(name + " added to cart successfully!");

}

function removeFromCart(index){

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    updateCartCount();

    location.reload();

}

function loadCart(){

    const cartItems=document.getElementById("cart-items");

    const total=document.getElementById("total");

    if(!cartItems) return;

    cartItems.innerHTML="";

    let grandTotal=0;

    if(cart.length===0){

        cartItems.innerHTML="<h2>Your Cart is Empty 🛒</h2>";

        total.innerHTML="";

        return;

    }

    cart.forEach((item,index)=>{

        grandTotal+=item.price;

        cartItems.innerHTML+=`

        <div class="cart-card">

            <img src="${item.image}" width="120">

            <div>

            <h3>${item.name}</h3>

            <p>₹${item.price}</p>

            <button onclick="removeFromCart(${index})">

            Remove

            </button>

            </div>

        </div>

        `;

    });

    total.innerHTML=`<h2>Total : ₹${grandTotal}</h2>`;

}

loadCart();