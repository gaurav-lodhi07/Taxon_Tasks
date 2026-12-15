const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// In-memory array: bookmarks reset when the server restarts.
let bookmarks = [
  { id: 1, title: "MDN Web Docs", url: "https://developer.mozilla.org/", favorite: true },
  { id: 2, title: "GitHub", url: "https://github.com/", favorite: false },
  { id: 3, title: "W3Schools", url: "https://www.w3schools.com/", favorite: false }
];
let nextId = 4;

// Read all bookmarks
app.get("/api/bookmarks", (req, res) => {
  res.json(bookmarks);
});

// Add a bookmark
app.post("/api/bookmarks", (req, res) => {
  const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
  const url = typeof req.body.url === "string" ? req.body.url.trim() : "";

  if (!title || !url) {
    return res.status(400).json({ message: "Please enter both a title and URL." });
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(url);
    if (!["http:", "https:"].includes(parsedUrl.protocol)) throw new Error("Invalid protocol");
  } catch {
    return res.status(400).json({ message: "Enter a valid website URL beginning with http:// or https://." });
  }

  const bookmark = { id: nextId++, title, url: parsedUrl.href, favorite: false };
  bookmarks.push(bookmark);
  res.status(201).json({ message: "Bookmark saved successfully.", bookmark });
});

// Delete a bookmark
app.delete("/api/bookmarks/:id", (req, res) => {
  const id = Number(req.params.id);
  const initialLength = bookmarks.length;
  bookmarks = bookmarks.filter(bookmark => bookmark.id !== id);

  if (bookmarks.length === initialLength) {
    return res.status(404).json({ message: "Bookmark not found." });
  }
  res.json({ message: "Bookmark deleted successfully." });
});

// Toggle favorite status
app.patch("/api/bookmarks/:id/favorite", (req, res) => {
  const bookmark = bookmarks.find(item => item.id === Number(req.params.id));
  if (!bookmark) return res.status(404).json({ message: "Bookmark not found." });

  bookmark.favorite = !bookmark.favorite;
  res.json({ message: "Favorite status updated.", bookmark });
});

app.listen(PORT, () => {
  console.log(`Bookmark Saver is running at http://localhost:${PORT}`);
});
