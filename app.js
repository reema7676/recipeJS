recipeContainer.addEventListener("click", (e) => {

    // FAVORITE
    if (e.target.classList.contains("favorite-btn")) {
        const id = Number(e.target.dataset.id);

        favorites = favorites.includes(id)
            ? favorites.filter(f => f !== id)
            : [...favorites, id];

        localStorage.setItem("recipeFavorites", JSON.stringify(favorites));
        updateDisplay();
    }

    // TOGGLE STEPS / INGREDIENTS
    if (e.target.classList.contains("toggle-btn")) {
        const id = e.target.dataset.id;
        const type = e.target.dataset.type;

        const container = recipeContainer.querySelector(
            `.${type}-container[data-id="${id}"]`
        );

        container.classList.toggle("visible");

        e.target.textContent =
            container.classList.contains("visible")
                ? `Hide ${type.charAt(0).toUpperCase() + type.slice(1)}`
                : `Show ${type.charAt(0).toUpperCase() + type.slice(1)}`;
    }

});
