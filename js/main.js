import { getPopularMovies } from "./api.js";
import { IMG_URL } from "./config.js";

const moviesContainer = document.getElementById("movies");

async function displayMovies() {
  const data = await getPopularMovies();
  moviesContainer.innerHTML = "";

  data.results.forEach(movie => {
    const movieCard = document.createElement("div");
    movieCard.innerHTML = `
      <img src="${IMG_URL + movie.poster_path}" class="rounded-lg">
      <h3 class="mt-2 font-semibold">${movie.title}</h3>
      <p class="text-sm text-gray-400">⭐ ${movie.vote_average}</p>
    `;
    moviesContainer.appendChild(movieCard);
  });
}

displayMovies();