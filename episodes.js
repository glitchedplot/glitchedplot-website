
async function loadEpisodes() {
  const gallery = document.getElementById("episode-gallery");
  const albums = document.getElementById("playlist-gallery");
  const status = document.getElementById("episode-status");

  if (!gallery || !albums || !status) return;

  const episodesPerPage = 12;
  let currentPage = 1;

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

    const pagination = document.createElement("nav");

    pagination.id = "episode-pagination";
    pagination.className = "pagination";
    pagination.setAttribute("aria-label", "Episode pages");

    gallery.after(pagination);

    const totalPages = Math.max(
      1,
      Math.ceil(data.episodes.length / episodesPerPage)
    );

    function renderPage(scroll = false) {
      const start = (currentPage - 1) * episodesPerPage;
      const end = Math.min(
        start + episodesPerPage,
        data.episodes.length
      );

      gallery.replaceChildren(
        ...data.episodes
          .slice(start, end)
          .map(item => createCard(item))
      );

      status.textContent = data.episodes.length
        ? `Showing ${start + 1}–${end} of ${data.episodes.length} episodes`
        : "No episodes available yet";

      pagination.replaceChildren();
      pagination.hidden = totalPages <= 1;

      if (totalPages > 1) {
        function addButton(label, page, disabled = false) {
          const button = document.createElement("button");

          button.type = "button";
          button.className = "button";
          button.textContent = label;
          button.disabled = disabled;

          if (page === currentPage && !disabled) {
            button.classList.add("primary");
            button.setAttribute("aria-current", "page");
          }

          button.addEventListener("click", () => {
            currentPage = page;
            renderPage(true);
          });

          pagination.appendChild(button);
        }

        addButton(
          "← Previous",
          currentPage - 1,
          currentPage === 1
        );

        const firstPage = Math.max(1, currentPage - 2);
        const lastPage = Math.min(
          totalPages,
          currentPage + 2
        );

        for (let page = firstPage; page <= lastPage; page++) {
          addButton(String(page), page);
        }

        addButton(
          "Next →",
          currentPage + 1,
          currentPage === totalPages
        );
      }

      if (scroll) {
        document.getElementById("episodes").scrollIntoView({
          block: "start"
        });
      }
    }

    renderPage();

    albums.replaceChildren(
      ...data.playlists.map(item => createCard(item, true))
    );

    document.getElementById("playlist-section").hidden =
      data.playlists.length === 0;

  } catch {
    status.textContent =
      "Episodes temporarily unavailable. Watch on YouTube below.";
  }
}

document.addEventListener("DOMContentLoaded", loadEpisodes);
