const form = document.getElementById("bookmark-form");
const titleInput = document.getElementById("title");
const urlInput = document.getElementById("url");
const message = document.getElementById("form-message");
const list = document.getElementById("bookmark-list");
const count = document.getElementById("bookmark-count");
const emptyMessage = document.getElementById("empty-message");

async function request(url, options = {}) {
  const response = await fetch(url, options);
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Something went wrong.");
  return result;
}

function renderBookmarks(bookmarks) {
  list.replaceChildren();
  count.textContent = `${bookmarks.length} link${bookmarks.length === 1 ? "" : "s"}`;
  emptyMessage.hidden = bookmarks.length > 0;

  bookmarks.forEach(bookmark => {
    const card = document.createElement("article");
    card.className = "bookmark-card";

    const info = document.createElement("div");
    info.className = "bookmark-info";

    const title = document.createElement("div");
    title.className = "bookmark-title";
    title.textContent = bookmark.title;

    const link = document.createElement("a");
    link.className = "bookmark-url";
    link.href = bookmark.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = bookmark.url;

    info.append(title, link);

    const actions = document.createElement("div");
    actions.className = "actions";

    const favoriteButton = document.createElement("button");
    favoriteButton.className = bookmark.favorite ? "favorite" : "favorite off";
    favoriteButton.type = "button";
    favoriteButton.textContent = bookmark.favorite ? "★ Favorite" : "☆ Favorite";
    favoriteButton.setAttribute("aria-label", `Toggle favorite for ${bookmark.title}`);
    favoriteButton.addEventListener("click", () => toggleFavorite(bookmark.id));

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteBookmark(bookmark.id));

    actions.append(favoriteButton, deleteButton);
    card.append(info, actions);
    list.append(card);
  });
}

async function loadBookmarks() {
  try {
    const bookmarks = await request("/api/bookmarks");
    renderBookmarks(bookmarks);
  } catch (error) {
    message.textContent = error.message;
    message.classList.add("error");
  }
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  message.classList.remove("error");
  message.textContent = "Saving bookmark...";

  try {
    const result = await request("/api/bookmarks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: titleInput.value, url: urlInput.value })
    });
    message.textContent = result.message;
    form.reset();
    await loadBookmarks();
    titleInput.focus();
  } catch (error) {
    message.textContent = error.message;
    message.classList.add("error");
  }
});

async function deleteBookmark(id) {
  try {
    const result = await request(`/api/bookmarks/${id}`, { method: "DELETE" });
    message.classList.remove("error");
    message.textContent = result.message;
    await loadBookmarks();
  } catch (error) {
    message.textContent = error.message;
    message.classList.add("error");
  }
}

async function toggleFavorite(id) {
  try {
    await request(`/api/bookmarks/${id}/favorite`, { method: "PATCH" });
    await loadBookmarks();
  } catch (error) {
    message.textContent = error.message;
    message.classList.add("error");
  }
}

loadBookmarks();
