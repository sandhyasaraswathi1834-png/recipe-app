const recipes = [
  {
    title: "Paneer Butter Masala",
    category: "Veg",
    image: "https://source.unsplash.com/400x300/?paneer",
    ingredients: "Paneer, Tomato, Butter, Cream, Spices",
    steps: "Cook tomato gravy → Add spices → Add paneer → Add cream"
  },
  {
    title: "Chicken Biryani",
    category: "Non-Veg",
    image: "https://source.unsplash.com/400x300/?biryani",
    ingredients: "Chicken, Rice, Spices",
    steps: "Cook chicken → Layer with rice → Dum cook"
  }
];

const container = document.getElementById("recipeContainer");
const searchInput = document.getElementById("searchInput");

window.onload = () => {
  const loader = document.getElementById("loader");
  loader.style.display = "block";
  setTimeout(() => loader.style.display = "none", 800);
  displayRecipes(recipes);
};

function displayRecipes(list) {
  container.innerHTML = "";
  list.forEach(recipe => {
    const card = document.createElement("div");
    card.classList.add("recipe-card");
    card.innerHTML = `
      <img src="${recipe.image}">
      <h3>${recipe.title}</h3>
      <button onclick="openModal('${recipe.title}')">View Recipe</button>
    `;
    container.appendChild(card);
  });
}

function filterRecipes(cat) {
  displayRecipes(cat === "All" ? recipes : recipes.filter(r => r.category === cat));
}

searchInput.addEventListener("keyup", () => {
  const value = searchInput.value.toLowerCase();
  displayRecipes(recipes.filter(r => r.title.toLowerCase().includes(value)));
});

function openModal(title) {
  const r = recipes.find(r => r.title === title);
  modalTitle.innerText = r.title;
  modalCategory.innerText = r.category;
  modalIngredients.innerText = r.ingredients;
  modalSteps.innerText = r.steps;
  recipeModal.style.display = "block";
}

function closeModal() { recipeModal.style.display = "none"; }

window.onclick = e => { if (e.target == recipeModal) closeModal(); };

function addRecipe() {
  const title = document.getElementById("title").value;
  const category = document.getElementById("category").value;
  const ingredients = document.getElementById("ingredients").value;
  const steps = document.getElementById("steps").value;
  const imageFile = document.getElementById("imageUpload").files[0];

  if (!title || !category || !ingredients || !steps) {
    alert("Please fill all fields");
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    recipes.push({ title, category, image: e.target.result, ingredients, steps });
    displayRecipes(recipes);
  };

  if (imageFile) reader.readAsDataURL(imageFile);
}
