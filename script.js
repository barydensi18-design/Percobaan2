let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const totalElement = document.getElementById("total");

    cartItems.innerHTML = "";
    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - Rp${item.price.toLocaleString()}`;
        
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Hapus";
        removeBtn.style.marginLeft = "10px";
        removeBtn.onclick = () => removeItem(index);
        
        li.appendChild(removeBtn);
        cartItems.appendChild(li);
    });

    cartCount.textContent = cart.length;
    totalElement.textContent = `Total: Rp${total.toLocaleString()}`;
}

function removeItem(index) {
    total -= cart[index].price;
    cart.splice(index, 1);
    updateCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    alert(`Terima kasih! Total pembayaran: Rp${total.toLocaleString()}`);
    cart = [];
    total = 0;
    updateCart();
}
