const id = Number(new URLSearchParams(location.search).get("id"));
const p = products.find(x => x.id === id);

if (!p) {
    document.getElementById("product-page").innerHTML = "<p>Produit introuvable.</p>";
} else {
    const $ = i => document.getElementById(i);
    const imgs = p.images || [p.image];

    $("main-img").src = imgs[0];
    $("p-name").textContent = p.name;
    $("p-price").textContent = p.price + " DA";
    $("p-desc").textContent = p.desc;
    $("p-details").innerHTML = (p.details || []).map(d => `<li>${d}</li>`).join("");
    $("order-btn").href = "order.html?id=" + p.id;

    $("thumbs").innerHTML = imgs.map((src, i) =>
        `<img src="${src}" class="${i === 0 ? "active" : ""}">`).join("");
    document.querySelectorAll("#thumbs img").forEach(t =>
        t.addEventListener("click", () => {
            $("main-img").src = t.src;
            document.querySelectorAll("#thumbs img").forEach(x => x.classList.remove("active"));
            t.classList.add("active");
        }));
}