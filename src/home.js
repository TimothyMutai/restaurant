function loadHome() {
    const content = document.getElementById("content");

    content.innerHTML = ""; // clear old content

    const container = document.createElement("div");
    container.classList.add("card-container");

    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src =
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=60";
    img.alt = "Special Dish";

    const title = document.createElement("h2");
    title.textContent = "Our Special Dish";

    const text = document.createElement("p");
    text.textContent = "Try our delicious Chef's special today!";

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(text);

    container.appendChild(card);
    content.appendChild(container);
}

export default loadHome;
