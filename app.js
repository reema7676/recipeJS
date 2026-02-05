// ---------------- DATA ----------------

const recipes = [
  { id: 1, title: "Classic Spaghetti Carbonara", time: 25, difficulty: "easy", description: "A creamy Italian pasta dish." },
  { id: 2, title: "Chicken Tikka Masala", time: 45, difficulty: "medium", description: "Tender chicken in spiced sauce." },
  { id: 3, title: "Homemade Croissants", time: 180, difficulty: "hard", description: "Buttery French pastries." },
  { id: 4, title: "Greek Salad", time: 15, difficulty: "easy", description: "Fresh vegetables and feta." },
  { id: 5, title: "Beef Wellington", time: 120, difficulty: "hard", description: "Beef wrapped in pastry." },
  { id: 6, title: "Vegetable Stir Fry", time: 20, difficulty: "easy", description: "Quick mixed vegetables." },
  { id: 7, title: "Pad Thai", time: 30, difficulty: "medium", description: "Thai noodles with sauce." },
  { id: 8, title: "Margherita Pizza", time: 60, difficulty: "medium", description: "Classic pizza." }
];

// ---------------- DOM ----------------

// ✅ FIXED SELECTORS
const recipeContainer = document.querySelector("#recipe-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortButtons = document.querySelectorAll(".sort-btn");

// ---------------- STATE ----------------

let currentFilter = "all";
let currentSort = "none";

// ---------------- PURE FUNCTIONS ----------------

const createRecipeCard = (recipe) => `
<div class="recipe-card">
  <h3>${recipe.title}</h3>

  <div class="recipe-meta">
    <span>${recipe.time} min</span>
    <span class="difficulty ${recipe.difficulty}">
      ${recipe.difficulty}
    </span>
  </div>

  <p>${recipe.description}</p>
</div>
`;

// Filter recipes
const filterRecipes = (recipesArray, filterType) => {

  if (filterType === "all") return [...recipesArray];

  if (filterType === "quick") {
    return recipesArray.filter(recipe => recipe.time <= 30);
  }

  return recipesArray.filter(recipe => recipe.difficulty === filterType);
};

// Sort recipes
const sortRecipes = (recipesArray, sortType) => {

  if (sortType === "name") {
    return [...recipesArray].sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  }

  if (sortType === "time") {
    return [...recipesArray].sort((a, b) =>
      a.time - b.time
    );
  }

  return [...recipesArray];
};

// ---------------- RENDER ----------------

const renderRecipes = (recipesToRender) => {
  recipeContainer.innerHTML =
    recipesToRender.map(createRecipeCard).join("");
};

// ---------------- UPDATE DISPLAY ----------------

const updateDisplay = () => {

  let result = filterRecipes(recipes, currentFilter);
  result = sortRecipes(result, currentSort);

  renderRecipes(result);
};

// ---------------- BUTTON UI ----------------

const updateActiveButtons = () => {

  filterButtons.forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.dataset.filter === currentFilter
    );
  });

  sortButtons.forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.dataset.sort === currentSort
    );
  });
};

// ---------------- EVENT LISTENERS ----------------

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    currentFilter = button.dataset.filter;

    updateActiveButtons();
    updateDisplay();
  });

});

sortButtons.forEach(button => {

  button.addEventListener("click", () => {

    currentSort = button.dataset.sort;

    updateActiveButtons();
    updateDisplay();
  });

});

// ---------------- INITIAL LOAD ----------------

updateDisplay();
updateActiveButtons();
