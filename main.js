import { movies } from "./movies.js";

let movieContainer = document.getElementById("kino-list");
let searchInput = document.getElementById("search");
let searchBtn = document.getElementById("searchBtn");
let sortOptions = document.getElementById("sortOptions");

function renderMovies(list) {
    movieContainer.innerHTML = "";

    list.forEach(kino => {
        let card = document.createElement("div");
        card.className = "w-60 bg-white rounded-lg shadow-md overflow-hidden p-3";

        card.innerHTML = `
      <img src="${"./ded.png"}" alt="${kino.fulltitle}"
           class="w-full h-36 object-cover rounded-md">
      <div class="mt-2">  
        <h2 class="text-md font-bold">${kino.fulltitle}</h2>
        <p class="text-sm"><strong> Ball:</strong> ${kino.imdb_rating}</p>
        <p class="text-sm"><strong> Tili:</strong> ${kino.language}</p>
        <p class="text-sm"><strong> Yili:</strong> ${kino.movie_year}</p>
        <p class="text-sm"><strong> Tur:</strong> ${kino.Categories}</p>
        <button class="mt-3 w-full bg-green-500 hover:bg-green-600 text-white py-1 px-3 rounded-md">
          More Info
        </button>
      </div>
    `;
        movieContainer.append(card);
    });
}

renderMovies(movies);

searchBtn.addEventListener("click", function () {
    let qidiruv = searchInput.value.toLowerCase();
    let filtr = movies.filter(kino =>
        kino.fulltitle.toLowerCase().includes(qidiruv)
    );
    renderMovies(filtr);
});



