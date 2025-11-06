document.addEventListener('DOMContentLoaded', function() {
    // Arrays med produkter och deras detaljer, inklusive bilder, namn och priser,– lätt att lägga till fler produkter här
    const cupcakes = [
        { name: "Vanilla Cupcake", price: 4, img: "images/product1.jpg" },
        { name: "Strawberry Cupcake", price: 4, img: "images/product2.jpg" },
        { name: "Chocolate Cupcake", price: 4, img: "images/product3.jpg" },
        { name: "Caramel Cupcake", price: 4, img: "images/product4.jpg" },
        { name: "Red Velvet Cupcake", price: 4, img: "images/product5.jpg" },
        { name: "Lemon Cupcake", price: 4, img: "images/product6.jpg" },
        { name: "Carrot Cupcake", price: 4, img: "images/product7.jpg" },
        { name: "Raspberry Cupcake", price: 4, img: "images/product8.jpg" }
    ];

    const weddingCakes = [
        { name: "Classic White Cake", price: 150, img: "images/product9.jpg" },
        { name: "Naked Cake", price: 100, img: "images/product10.jpg" },
        { name: "Strawberry Dream", price: 200, img: "images/product11.jpg" },
        { name: "Lemon Sunshine", price: 135, img: "images/product12.jpg" },
        { name: "Blueberry Bliss", price: 120, img: "images/product13.jpg" },
        { name: "Caramel Elegance", price: 150, img: "images/product14.jpg" },
        { name: "Red Velvet Love", price: 200, img: "images/product15.jpg" },
        { name: "Chocolate", price: 110, img: "images/product16.jpg" }
    ];

    // Hämta referenser till element, knappar och sektioner
    const cupcakesBtn = document.getElementById('cupcakesBtn');
    const weddingBtn = document.getElementById('weddingBtn');
    const cupcakesSection = document.getElementById('cupcakes');
    const weddingSection = document.getElementById('wedding');

    // Funktion som skapar produktkort dynamiskt
    function renderProducts(products, container) {
        container.innerHTML = ""; // Rensa gamla kort
        products.forEach(product => {
            const card = document.createElement("div"); // skapa ett nytt div-element
            card.classList.add("product-card"); // lägg till klass för styling
            card.innerHTML = `
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>$${product.price}</p>
            `;
            container.appendChild(card); // lägg till kortet i sektionen
        });
    }

    // Klick-event: visa cupcakes
    cupcakesBtn.addEventListener('click', function() {
        renderProducts(cupcakes, cupcakesSection);
        cupcakesSection.style.display = 'grid';
        weddingSection.style.display = 'none';
    });
    // Klick-event: visa wedding cakes
    weddingBtn.addEventListener('click', function() {
        renderProducts(weddingCakes, weddingSection);
        cupcakesSection.style.display = 'none';
        weddingSection.style.display = 'grid';
    });

    // Standard: visa cupcakes när sidan laddas
    renderProducts(cupcakes, cupcakesSection);
    cupcakesSection.style.display = 'grid';
    weddingSection.style.display = 'none';
});
