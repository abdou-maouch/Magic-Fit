// Read ?id=1 from the URL
const id = Number(new URLSearchParams(location.search).get("id"));
const product = products.find(p => p.id === id);

if (!product) {
    document.getElementById("product-details").textContent = "Produit introuvable.";
    document.getElementById("order-form").style.display = "none";
} else {
    // Show product details
    document.getElementById("p-image").src = product.image;
    document.getElementById("p-name").textContent = product.name;
    document.getElementById("p-desc").textContent = product.desc;
    document.getElementById("p-price").textContent = product.price + " DA";

    const qty = document.getElementById("quantity");
    const total = document.getElementById("total");
    const updateTotal = () => total.textContent = product.price * qty.value;
    qty.addEventListener("input", updateTotal);
    updateTotal();

    // Handle form submit
    document.getElementById("order-form").addEventListener("submit", e => {
        e.preventDefault(); // stop page reload
        const order = {
            product: product.name,
            quantity: Number(qty.value),
            total: product.price * qty.value,
            name: document.getElementById("name").value,
            phone: document.getElementById("phone").value,
            address: document.getElementById("address").value
        };
        console.log(order); // for now: just log it
        alert("Commande enregistrée !");
    });
    
}