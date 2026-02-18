function createMenuItem(name, price, imageUrl) {
    const card = document.createElement("div");
    card.classList.add("menu-card");

    const img = document.createElement("img");
    img.src = imageUrl;
    img.alt = name;

    const title = document.createElement("h3");
    title.textContent = name;

    const priceTag = document.createElement("p");
    priceTag.textContent = `$${price}`;

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(priceTag);

    return card;
}

function loadMenu() {
    const content = document.getElementById("content");

    const container = document.createElement("div");
    container.classList.add("menu-container");

    const title = document.createElement("h2");
    title.textContent = "Our Menu";

    container.appendChild(title);

    const grid = document.createElement("div");
    grid.classList.add("menu-grid");

    grid.appendChild(
        createMenuItem(
            "Pizza",
            10,
            "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=500&q=60"
        )
    );

    grid.appendChild(
        createMenuItem(
            "Pasta",
            12,
            "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=500&q=60"
        )
    );

    grid.appendChild(
        createMenuItem(
            "Salad",
            8,
            "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=500&q=60"
        )
    );

    grid.appendChild(
        createMenuItem(
            "Dessert",
            6,
            "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=500&q=60"
        )
    );

    container.appendChild(grid);
    content.appendChild(container);
}

export default loadMenu;
