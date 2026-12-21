
const params = new URLSearchParams(window.location.search);
const id = params.get("id") || Object.keys(ARTWORKS)[0];
const art = ARTWORKS[id] || ARTWORKS[Object.keys(ARTWORKS)[0]];

document.title = art.title + " – My Exhibition";
document.getElementById("title").textContent = art.title;
document.getElementById("artist").textContent = art.artist;
document.getElementById("year").textContent = art.year;
document.getElementById("description").textContent = art.description;

const artBox = document.getElementById("art");
artBox.setAttribute("aria-label", art.title);
if (art.image) {
  artBox.classList.add("has-image");
  artBox.style.backgroundImage = "url('" + art.image + "')";
}

const status = document.getElementById("status");
function showStatus(message) {
  status.textContent = message;
  setTimeout(function () { status.textContent = ""; }, 2500);
}

// Like button (remembered in the browser)
const likeBtn = document.getElementById("like-btn");
const storageKey = "liked-" + id;

function setLiked(liked) {
  likeBtn.setAttribute("aria-pressed", liked);
  likeBtn.setAttribute("aria-label", liked ? "Unlike" : "Like");
}

let liked = false;
try { liked = localStorage.getItem(storageKey) === "1"; } catch (e) {}
setLiked(liked);

likeBtn.addEventListener("click", function () {
  liked = !liked;
  setLiked(liked);
  try { localStorage.setItem(storageKey, liked ? "1" : "0"); } catch (e) {}
  showStatus(liked ? "Added to your likes" : "Removed from your likes");
});

// Share button
document.getElementById("share-btn").addEventListener("click", function () {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(window.location.href).then(
      function () { showStatus("Link copied!"); },
      function () { showStatus("Could not copy the link"); }
    );
  } else {
    showStatus("Could not copy the link");
  }
});