
// 1. Read the product ID from the URL
const params = new URLSearchParams(location.search);
const id = Number(params.get("id"));

// 2. Find the corresponding product
const product = products.find(p => p.id === id);

// 3. Short function to select HTML elements by ID
const $ = id => document.getElementById(id);

// 4. Check whether the product exists
if (!product) {

    document.querySelector("main").innerHTML =
        "<p>Produit introuvable. Retournez à la boutique.</p>";

} else {

    // 5. Initial quantity
    let quantity = 1;

    // 6. Display product information
    $("p-image").src = product.image;
    $("p-image").alt = product.name;

    $("p-name").textContent = product.name;
    $("p-price").textContent = product.price + " DA";

    // 7. Add wilayas to the select
    for (const wilayaName in delivery) {
        $("wilaya").add(
            new Option(wilayaName, wilayaName)
        );
    }

    // 8. Calculate and display prices
    function update() {

        const productsTotal = product.price * quantity;

       const place = document.querySelector('input[name="place"]:checked').value;
       const wilayaPrices = delivery[$("wilaya").value];
       const fee = wilayaPrices ? wilayaPrices[place] : 0;

        $("qty").textContent = quantity;

        $("d-name").textContent =
            `${product.name} x ${quantity}`;

        $("d-total").textContent =
            productsTotal + " DA";

        $("s-products").textContent =
            productsTotal + " DA";

        $("s-delivery").textContent =
            fee ? fee + " DA" : "—";

        $("s-total").textContent =
            (productsTotal + fee) + " DA";
    }

    // 9. Increase quantity
    $("plus").addEventListener("click", function () {

        quantity++;

        update();

    });

    // 10. Decrease quantity
    $("minus").addEventListener("click", function () {

        if (quantity > 1) {
            quantity--;
            update();
        }

    });

    // 11. Recalculate when wilaya changes
    $("wilaya").addEventListener("change", update);
    document.querySelectorAll('input[name="place"]').forEach(r =>
    r.addEventListener("change", update));

    // 12. Initial display
    update();

    // 13. Handle form submission
    $("order-form").addEventListener("submit", function(e) {

        e.preventDefault();

        const selectedPlace =
            document.querySelector('input[name="place"]:checked');

        const order = {

            product: product.name,

            quantity: quantity,

            unitPrice: product.price,

            name: $("name").value,

            phone: $("phone").value,

            phone2: $("phone2").value,

            wilaya: $("wilaya").value,

            commune: $("commune").value,

            address: $("address").value,

            place: selectedPlace.value,

            notes: $("notes").value,

            total: $("s-total").textContent

        };

       const placeText = order.place === "domicile" ? "À domicile" : "Au bureau de livraison";

const message =
`🛒 *Nouvelle commande*

Produit : ${order.product}
Quantité : ${order.quantity}
Prix unitaire : ${order.unitPrice} DA

👤 Nom : ${order.name}
📞 Téléphone : ${order.phone}
📞 Téléphone 2 : ${order.phone2 || "-"}
📍 Wilaya : ${order.wilaya}
Commune : ${order.commune}
Adresse : ${order.address}
Livraison : ${placeText}
Remarques : ${order.notes || "-"}

💰 *Total : ${order.total}*`;

const WHATSAPP_NUMBER = "213541970760"; // country code 213, no + and no leading 0
window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank");

    });

}
