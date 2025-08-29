const container = document.getElementById("pokemon-container");
const statusEl = document.getElementById("status");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const pageEl = document.getElementById("page");
const searchInput = document.getElementById("search");

let page = 1;
const limit = 10;
let currentPokemon = [];

async function fetchPokemon() {
  container.innerHTML = "";
  statusEl.textContent = "Loading...";
  try {
    const offset = (page - 1) * limit;
    const res = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
    );
    if (!res.ok) throw new Error("Failed to fetch data");
    const data = await res.json();

    const details = await Promise.all(
      data.results.map((p) => fetch(p.url).then((res) => res.json()))
    );

    currentPokemon = details;
    renderPokemon(details);

    pageEl.textContent = `Page ${page}`;
    prevBtn.disabled = page === 1;
  } catch (err) {
    statusEl.textContent = "Error: " + err.message;
  }
}

function renderPokemon(list) {
  container.innerHTML = "";
  if (list.length === 0) {
    statusEl.textContent = "No Pokémon found!";
    return;
  }
  statusEl.textContent = "";
  list.forEach((p, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.style.animationDelay = `${index * 0.1}s`;
    card.innerHTML = `
      <img src="${p.sprites.front_default}" alt="${p.name}">
      <h3>${p.name}</h3>
    `;
    container.appendChild(card);
  });
}

// Search filter
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const filtered = currentPokemon.filter((p) =>
    p.name.toLowerCase().includes(query)
  );
  renderPokemon(filtered);
});

// Pagination
prevBtn.addEventListener("click", () => {
  if (page > 1) {
    page--;
    fetchPokemon();
  }
});

nextBtn.addEventListener("click", () => {
  page++;
  fetchPokemon();
});

// Initial load
fetchPokemon();
