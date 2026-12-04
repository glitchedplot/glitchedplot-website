
async function loadEpisodes() {
  const gallery = document.getElementById("episode-gallery");
  const albums = document.getElementById("playlist-gallery");
  const status = document.getElementById("episode-status");

  if (!gallery || !albums || !status) return;

  try {
    const response = await fetch(
      "https://glitchedplot-website.glitchedplot.workers.dev/episodes"
    );

    if (!response.ok) throw new Error("Feed unavailable");

    const data = await response.json();

    function createCard(item, playlist = false) {
      const card = document.createElement("a");
      card.className = "tile episode-card";
      card.href = playlist
        ? "https://www.youtube.com/playlist?list=" +
          encodeURIComponent(item.id)
        : "https://www.youtube.com/shorts/" +
          encodeURIComponent(item.id);

      card.target = "_blank";
      card.rel = "noopener noreferrer";

      if (item.thumbnail) {
        const image = document.createElement("img");
        image.src = item.thumbnail;
        image.alt = item.title;
        image.loading = "lazy";
        image.referrerPolicy = "no-referrer";
        card.appendChild(image);
      }

      const title = document.createElement("h3");
      title.textContent = item.title
        .replace(/#\S+/g, "")
        .trim();

      card.appendChild(title);

      const watch = document.createElement("span");
      watch.className = "accent";
      watch.textContent = playlist
        ? "Explore playlist →"
        : "Watch episode →";

      card.appendChild(watch);

      return card;
    }

    gallery.replaceChildren(
      ...data.episodes.map(item => createCard(item))
    );

    albums.replaceChildren(
      ...data.playlists.map(item => createCard(item, true))
    );

    document.getElementById("playlist-section").hidden =
      data.playlists.length === 0;

    status.textContent =
      data.episodes.length + " episodes available";

  } catch {
    status.textContent =
      "Episodes temporarily unavailable. Watch on YouTube below.";
  }
}

document.addEventListener("DOMContentLoaded", loadEpisodes);
