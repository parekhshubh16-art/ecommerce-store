let cart = [];

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const searchInput = document.getElementById("searchInput");

function displayProducts(items){
productList.innerHTML="";

items.forEach(product=>{
productList.innerHTML += `
<div class="card">
<img src="${product.image}">
<h3>${product.name}</h3>
<p>${product.category}</p>
<h4>₹${product.price}</h4>
<button onclick="addToCart(${product.id})">
Add To Cart
</button>
</div>
`;
});
}

function addToCart(id){
const product = products.find(p=>p.id===id);
cart.push(product);
updateCart();
}

function updateCart(){
cartItems.innerHTML="";
let total=0;

cart.forEach((item,index)=>{
total += item.price;

cartItems.innerHTML += `
<p>
${item.name} - ₹${item.price}
<button onclick="removeItem(${index})">
Remove
</button>
</p>
`;
});

totalPrice.textContent=total;
}

function removeItem(index){
cart.splice(index,1);
updateCart();
}

function checkout(){
alert("Order Placed Successfully!");
cart=[];
updateCart();
}

searchInput.addEventListener("keyup",()=>{
const value = searchInput.value.toLowerCase();

const filtered = products.filter(product =>
product.name.toLowerCase().includes(value)
);

displayProducts(filtered);
});

displayProducts(products);