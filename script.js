const API_KEY = "c7f738b8d9c810ffc7b457fff7d3c104";

const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

async function getMovies(url) {
  try {
    const res = await fetch(url);
    const data = await res.json();
    showMovies(data.results);
  } catch (error) {
    document.getElementById("movies").innerHTML =
      "<h2>Failed to load movies</h2>";
  }
}

function showMovies(movies) {
  const movieBox = document.getElementById("movies");
  movieBox.innerHTML = "";

  if (!movies || movies.length === 0) {
    movieBox.innerHTML = "<h2>No Results Found</h2>";
    return;
  }

  movies.forEach((movie) => {
    const { title, poster_path, vote_average, overview } = movie;

    const div = document.createElement("div");
    div.classList.add("bg-gray-800", "p-2", "rounded");

    div.innerHTML = `
      <img 
        loading="lazy"
       src="${poster_path ? IMG_URL + poster_path : "https://via.placeholder.com/500x750?text=No+Image"}"
        class="w-full h-72 object-cover rounded"
      >
      <h2 class="mt-2 text-lg font-semibold">${title}</h2>
      <span>⭐ ${vote_average}</span>
      <p class="text-sm">${overview ? overview.slice(0, 100) : "No description"}...</p>
    `;

    movieBox.appendChild(div);
  });
}

document.getElementById("search").addEventListener("keyup", (e) => {
  const value = e.target.value;

  if (value) {
    getMovies(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${value}`);
  } else {
    getMovies(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  }
});

async function getGenres() {
  const res = await fetch(`${BASE_URL}/genre/movie/list?api_key=${API_KEY}`);
  const data = await res.json();

  const genre = document.getElementById("genreFilter");

  data.genres.forEach((g) => {
    genre.innerHTML += `<option value="${g.id}">${g.name}</option>`;
  });
}

document.getElementById("genreFilter").addEventListener("change", (e) => {
  const genreId = e.target.value;

  if (genreId) {
    getMovies(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`,
    );
  } else {
    getMovies(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  }
});

// Load popular movies initially
getMovies(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
getGenres();
