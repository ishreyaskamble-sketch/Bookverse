"use strict";

// BOOKVERSE — COMPLETE LIBRARY SYSTEM

const PDF_URL =
  "https://ishreyaskamble-sketch.github.io/Bookverse/echose%20earth.pdf";

const categoryBooks = {
  Fiction: [
    "The Secret Garden of Dreams",
    "The Paper Kingdom",
    "Letters from Tomorrow",
    "The Silent River",
    "A Thousand New Beginnings",
    "The Forgotten Promise",
    "The Last Summer",
    "The Hidden Garden",
    "A World of Memories",
    "The Empty House",
    "The Golden Window",
    "The Beautiful Journey",
    "The Little Dreamer",
    "The Other Side of Life",
    "Echoes in the Rain"
  ],

  Adventure: [
    "The Lost Kingdom",
    "The Secret Island",
    "Journey Beyond the Mountains",
    "The Last Explorer",
    "Escape from the Unknown",
    "The Golden Compass",
    "Across the Desert",
    "The Mountain Mission",
    "The Deep Sea Journey",
    "The Great Expedition",
    "The Arctic Adventure",
    "The Underground City",
    "The Island of Secrets",
    "The Road to Tomorrow",
    "The Lost Expedition"
  ],

  Mystery: [
    "Mystery of the Blue Moon",
    "The Midnight Letter",
    "The Hidden Door",
    "The Silent Forest",
    "The Vanishing Village",
    "The Empty Room",
    "The Disappearing Map",
    "The Mystery Train",
    "Footsteps in the Snow",
    "The Unopened Box",
    "The Missing Photograph",
    "The Lighthouse Code",
    "The Secret of the Old House",
    "The Final Clue",
    "The Secret at Number Seven"
  ],

  Fantasy: [
    "Beyond the Stars",
    "Kingdom of Shadows",
    "The Dragon's Crown",
    "The Crystal City",
    "The Silver Dragon",
    "The Enchanted Library",
    "The Phoenix Secret",
    "The Forgotten Spell",
    "The Clockwork Castle",
    "The Magic of Winter",
    "The Emerald Kingdom",
    "The Shadow Realm",
    "The Star Collector",
    "The World of Magic",
    "The Kingdom of Light"
  ],

  Science: [
    "The Forgotten Planet",
    "World of Tomorrow",
    "Journey to Mars",
    "Secrets of the Ocean",
    "Discovering Science",
    "The Universe Explained",
    "The Human Body",
    "Our Planet Earth",
    "The Science of Nature",
    "The Future of Robots",
    "Exploring the Solar System",
    "The Secrets of Physics",
    "A World of Chemistry",
    "The Power of Electricity",
    "The World of Dinosaurs"
  ],

  History: [
    "History of Ancient Worlds",
    "The Story of India",
    "Great Explorers",
    "Civilizations of the Past",
    "The Age of Discovery",
    "The Rise of Empires",
    "Ancient Egypt",
    "The Roman World",
    "Legends of India",
    "The Age of Kings",
    "Stories from the Past",
    "The First Civilizations",
    "Great Leaders of History",
    "A Journey Through Time",
    "The World Through History"
  ],

  Education: [
    "The Art of Learning",
    "Amazing Inventions",
    "The World of Mathematics",
    "The Power of Knowledge",
    "Learning Made Simple",
    "Understanding Technology",
    "A Guide to Geography",
    "The Great Inventors",
    "Discover Your Potential",
    "The Science of Learning",
    "Explore the World",
    "Knowledge for Everyone",
    "The Creative Mind",
    "The Beginner's Guide",
    "Learn Something New"
  ]
};

// Build the complete library
const books = [
  {
    title: "Echoes of Earth",
    author: "Your Book",
    category: "Fiction",
    description: "Discover the story of Echoes of Earth.",
    available: true
  }
];

Object.entries(categoryBooks).forEach(([category, titles]) => {
  titles.forEach(title => {
    books.push({
      title,
      author: "Bookverse Originals",
      category,
      description: `Explore ${title}, a Bookverse library title.`,
      available: false
    });
  });
});

// Elements
const booksGrid = document.getElementById("booksGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const bookCount = document.getElementById("bookCount");
const favoriteCount = document.getElementById("favoriteCount");

if (!booksGrid) {
  console.error("Bookverse: Could not find #booksGrid. Check index.html.");
}

// Favorites
let favorites = [];

try {
  favorites = JSON.parse(
    localStorage.getItem("bookverse_favorites") || "[]"
  );

  if (!Array.isArray(favorites)) favorites = [];
} catch {
  favorites = [];
}

let activeCategory = "all";
let favoritesOnly = false;

const gradients = [
  "linear-gradient(145deg,#273d82,#101329)",
  "linear-gradient(145deg,#673b91,#17102f)",
  "linear-gradient(145deg,#176b72,#091d30)",
  "linear-gradient(145deg,#994d35,#291522)",
  "linear-gradient(145deg,#354c9b,#10152e)",
  "linear-gradient(145deg,#87406b,#21152e)",
  "linear-gradient(145deg,#26765a,#0b2928)",
  "linear-gradient(145deg,#92702d,#211a17)",
  "linear-gradient(145deg,#285d94,#10182c)",
  "linear-gradient(145deg,#6940a7,#17132e)"
];

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z]/g, "");
}

function saveFavorites() {
  try {
    localStorage.setItem(
      "bookverse_favorites",
      JSON.stringify(favorites)
    );
  } catch (error) {
    console.error("Could not save favorites:", error);
  }
}

function renderBooks() {
  if (!booksGrid) return;

  const searchTerm = searchInput
    ? searchInput.value.trim().toLowerCase()
    : "";

  const filteredBooks = books.filter(book => {
    const searchableText = [
      book.title,
      book.author,
      book.category,
      book.description
    ].join(" ").toLowerCase();

    const matchesSearch = searchableText.includes(searchTerm);

    const matchesCategory =
      activeCategory === "all" ||
      normalize(book.category) === activeCategory;

    const matchesFavorites =
      !favoritesOnly || favorites.includes(book.title);

    return matchesSearch && matchesCategory && matchesFavorites;
  });

  booksGrid.innerHTML = "";

  filteredBooks.forEach((book, index) => {
    const isFavorite = favorites.includes(book.title);

    const card = document.createElement("article");
    card.className = "book-card";
    card.dataset.category = book.category;

    const cover = document.createElement("div");
    cover.className = "book-cover";
    cover.style.background =
      gradients[index % gradients.length];

    cover.innerHTML = `
      <span class="cover-label">BOOKVERSE</span>
      <div class="cover-art">✦</div>
      <h3></h3>
      <p class="cover-author"></p>
    `;

    cover.querySelector("h3").textContent = book.title;
    cover.querySelector(".cover-author").textContent = book.author;

    const info = document.createElement("div");
    info.className = "book-info";

    const details = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = book.title;

    const author = document.createElement("p");
    author.textContent = book.author;

    const category = document.createElement("span");
    category.className = "book-category";
    category.textContent = book.category;

    details.append(title, author, category);

    const actions = document.createElement("div");
    actions.className = "book-actions";

    const favoriteButton = document.createElement("button");
    favoriteButton.className =
      "favorite-button" + (isFavorite ? " active" : "");
    favoriteButton.type = "button";
    favoriteButton.textContent = isFavorite ? "♥" : "♡";
    favoriteButton.setAttribute("aria-label", "Toggle favorite");

    favoriteButton.addEventListener("click", () => {
      if (favorites.includes(book.title)) {
        favorites = favorites.filter(item => item !== book.title);
      } else {
        favorites.push(book.title);
      }

      saveFavorites();
      renderBooks();
    });

    const readButton = document.createElement("button");
    readButton.className = "read-button";
    readButton.type = "button";

    if (book.available) {
      readButton.textContent = "Read Book →";

      readButton.addEventListener("click", () => {
        window.open(PDF_URL, "_blank", "noopener");
      });
    } else {
      readButton.textContent = "Coming Soon";
      readButton.disabled = true;
    }

    actions.append(favoriteButton, readButton);
    info.append(details, actions);
    card.append(cover, info);

    booksGrid.appendChild(card);
  });

  if (bookCount) {
    bookCount.textContent = books.length;
  }

  if (favoriteCount) {
    favoriteCount.textContent = favorites.length;
  }

  if (emptyState) {
    emptyState.style.display =
      filteredBooks.length === 0 ? "block" : "none";
  }
}

// Search
if (searchInput) {
  searchInput.addEventListener("input", renderBooks);
}

// Category buttons
document.querySelectorAll(".category-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category-button").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const value =
      button.dataset.category || button.textContent;

    activeCategory =
      normalize(value).includes("all") ? "all" : normalize(value);

    favoritesOnly = false;
    renderBooks();
  });
});

// Sidebar navigation
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach(item => {
      item.classList.remove("active");
    });

    link.classList.add("active");

    const label = normalize(link.textContent);

    if (label.includes("favorite")) {
      favoritesOnly = true;
    } else {
      favoritesOnly = false;
    }

    if (label.includes("library")) {
      activeCategory = "all";
      document.querySelectorAll(".category-button").forEach(button => {
        button.classList.toggle(
          "active",
          normalize(button.dataset.category || button.textContent).includes("all")
        );
      });
    }

    renderBooks();
  });
});

// Start the library
renderBooks();

console.log("Bookverse loaded:", books.length, "books");
