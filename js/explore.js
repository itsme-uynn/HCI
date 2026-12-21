
// Artworks shown on the page

// "Most Popular": famous works from the Art Institute of Chicago
const POPULAR = [
  { title: "A Sunday on La Grande Jatte — 1884", artist: "Georges Seurat", year: "1884–86" },
  { title: "The Bedroom", artist: "Vincent van Gogh", year: "1889" },
  { title: "Nighthawks", artist: "Edward Hopper", year: "1942" },
  { title: "American Gothic", artist: "Grant Wood", year: "1930" },
  { title: "Paris Street; Rainy Day", artist: "Gustave Caillebotte", year: "1877" },
  { title: "The Old Guitarist", artist: "Pablo Picasso", year: "1903–04" }
];

// Example boxes for "Suggested For You" and for search results
const EXAMPLES = [1, 2, 3, 4, 5, 6].map(() => (
  { title: "Artwork title", artist: "Artist", year: "Year" }
));


//  Find the elements on the page 
const resultsView = document.getElementById("results-view");
const exploreView = document.getElementById("explore-view");
const resultsTitle = document.getElementById("results-title");
const resultsCount = document.getElementById("results-count");
const resultsGrid = document.getElementById("results-grid");
const popularGrid = document.getElementById("popular-grid");
const suggestedGrid = document.getElementById("suggested-grid");
const searchInput = document.querySelector(".search input");

const dialog = document.getElementById("art-dialog");
const dialogTitle = document.getElementById("dialog-title");
const dialogArtist = document.getElementById("dialog-artist");
const dialogText = document.getElementById("dialog-text");
const dialogClose = document.getElementById("dialog-close");


// ----- Cards -----

// Creates one artwork card
function createCard(art) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "art-card";

  // grey box 
  const frame = document.createElement("span");
  frame.className = "art-frame";

  const info = document.createElement("span");
  info.className = "art-info";

  const title = document.createElement("span");
  title.className = "art-title";
  title.textContent = art.title;

  const artist = document.createElement("span");
  artist.className = "art-artist";
  artist.textContent = art.artist + ", " + art.year;

  info.append(title, artist);
  card.append(frame, info);

  card.addEventListener("click", () => openDetails(art));
  return card;
}

// Puts one card for each artwork into a grid
function showCards(grid, artworks) {
  grid.innerHTML = "";
  artworks.forEach((art) => grid.appendChild(createCard(art)));
}


// ----- Pop-up with details -----

function openDetails(art) {
  dialog.classList.add("no-image");   // no photo yet, only the text
  dialogTitle.textContent = art.title;
  dialogArtist.textContent = art.artist + ", " + art.year;
  dialogText.textContent = "A description of the artwork will appear here.";
  dialog.showModal();
}

dialogClose.addEventListener("click", () => dialog.close());

// Click on the dark area outside the pop-up closes it too
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});


// ----- Start: what should the page show? -----

const params = new URLSearchParams(window.location.search);
const query = (params.get("q") || "").trim();

if (query) {
  // Search mode: explore.html?q=cat
  exploreView.hidden = true;
  resultsView.hidden = false;
  searchInput.value = query;
  resultsTitle.textContent = 'Results for "' + query + '"';
  resultsCount.textContent = "Example results";
  document.title = "Search: " + query + " – Digital Museum";
  showCards(resultsGrid, EXAMPLES);
} else {
  // Normal Explore page
  showCards(popularGrid, POPULAR);
  showCards(suggestedGrid, EXAMPLES);
}
