async function fetchData() {
  try {
    const inputEl =
      document.getElementById("pokemonName") ||
      document.getElementById("pokemonInput");
    if (!inputEl) {
      alert("Input element not found (expected #pokemonName or #pokemonInput)");
      return;
    }
    const pokemonName = inputEl.value.trim().toLowerCase();
    // don't attempt fetch with empty input
    if (!pokemonName) {
      alert("Please enter a Pokémon name");
      return;
    }
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemonName}`
    );

    if (!response.ok) {
      throw new Error("could not fetch data");
    }

    const data = await response.json();
    // prefer front_default, fallback to official artwork or shiny sprite
    const pokemonSprite =
      data.sprites.front_default ||
      data.sprites.other?.["official-artwork"]?.front_default ||
      data.sprites.front_shiny ||
      null;

    const imgElement = document.getElementById("pokemonSprite");

    if (!pokemonSprite) {
      alert("No sprite available for that Pokémon");
      imgElement.style.display = "none";
      return;
    }

    imgElement.src = pokemonSprite;
    imgElement.style.display = "block";
    // trigger fade-in if CSS animation present
    imgElement.classList.remove("fade-in");
    // force reflow to restart animation
    void imgElement.offsetWidth;
    imgElement.classList.add("fade-in");
    // update description with a friendly label
    const desc = document.getElementById("description");
    if (desc) {
      desc.textContent = `Showing ${
        pokemonName.charAt(0).toUpperCase() + pokemonName.slice(1)
      }`;
    }
  } catch (error) {
    console.log("error:", error.message);
  }
}
