
function renderCollection(index) {
    const collection = COLLECTIONS[index];
    document.getElementById("collection-" + (index + 1) + "-name").textContent = collection.name;
    const grid = document.getElementById("collection-" + (index + 1));
  
    collection.items.forEach(function (id) {
      const art = ARTWORKS[id];
  
      const card = document.createElement("a");
      card.className = "card";
      card.href = "popsup.html?id=" + encodeURIComponent(id);
      card.title = art.title + " – " + art.artist;
      card.setAttribute("aria-label", art.title + " by " + art.artist);
  
      const picture = document.createElement("div");
      picture.className = "picture";
      if (art.image) {
        picture.classList.add("has-image");
        picture.style.backgroundImage = "url('" + art.image + "')";
      }
  
      card.appendChild(picture);
      grid.appendChild(card);
    });
  }
  
  COLLECTIONS.forEach(function (_, i) {
    renderCollection(i);
  });