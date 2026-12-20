
const grid = document.getElementById("grid");

grid.innerHTML = products.map(product => `
    <article class="product-card">

        <img src="${product.image}" alt="${product.name}">

        <div class="product-info">
            <h3>${product.name}</h3>

            <p>${product.desc}</p>

            <strong>${product.price} DA</strong>

            <a href="product.html?id=${product.id}" class="btn">
                Voir les détails
            </a>
        </div>

    </article>
`).join("");
