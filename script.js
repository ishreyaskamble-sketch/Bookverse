const PDF_URL =
  "https://ishreyaskamble-sketch.github.io/Bookverse/echose%20earth.pdf";

const books = [
  { title: "Echoes of Earth", author: "Your Book", category: "Fiction", description: "A journey through a world filled with secrets.", available: true },

  { title: "The Lost Kingdom", author: "Bookverse Originals", category: "Adventure" },
  { title: "Mystery of the Blue Moon", author: "Bookverse Originals", category: "Mystery" },
  { title: "The Forgotten Planet", author: "Bookverse Originals", category: "Science" },
  { title: "Beyond the Stars", author: "Bookverse Originals", category: "Fantasy" },
  { title: "The Secret Island", author: "Bookverse Originals", category: "Adventure" },
  { title: "The Midnight Letter", author: "Bookverse Originals", category: "Mystery" },
  { title: "World of Tomorrow", author: "Bookverse Originals", category: "Science" },
  { title: "The Last Explorer", author: "Bookverse Originals", category: "Adventure" },
  { title: "Kingdom of Shadows", author: "Bookverse Originals", category: "Fantasy" },
  { title: "The Hidden Door", author: "Bookverse Originals", category: "Mystery" },
  { title: "Journey to Mars", author: "Bookverse Originals", category: "Science" },
  { title: "The Golden Compass", author: "Bookverse Originals", category: "Adventure" },
  { title: "The Crystal City", author: "Bookverse Originals", category: "Fantasy" },
  { title: "Secrets of the Ocean", author: "Bookverse Originals", category: "Science" },
  { title: "The Silent Forest", author: "Bookverse Originals", category: "Mystery" },
  { title: "The Time Traveller", author: "Bookverse Originals", category: "Science" },
  { title: "The Dragon's Crown", author: "Bookverse Originals", category: "Fantasy" },
  { title: "Escape from Earth", author: "Bookverse Originals", category: "Adventure" },
  { title: "The Vanishing Village", author: "Bookverse Originals", category: "Mystery" },

  { title: "Alice's Adventures in Wonderland", author: "Lewis Carroll", category: "Fantasy" },
  { title: "The Wonderful Wizard of Oz", author: "L. Frank Baum", category: "Fantasy" },
  { title: "Treasure Island", author: "Robert Louis Stevenson", category: "Adventure" },
  { title: "The Jungle Book", author: "Rudyard Kipling", category: "Adventure" },
  { title: "The Secret Garden", author: "Frances Hodgson Burnett", category: "Fiction" },
  { title: "Around the World in Eighty Days", author: "Jules Verne", category: "Adventure" },
  { title: "Twenty Thousand Leagues Under the Seas", author: "Jules Verne", category: "Science" },
  { title: "Journey to the Center of the Earth", author: "Jules Verne", category: "Adventure" },
  { title: "The Time Machine", author: "H. G. Wells", category: "Science" },
  { title: "The Invisible Man", author: "H. G. Wells", category: "Science" },
  { title: "The War of the Worlds", author: "H. G. Wells", category: "Science" },
  { title: "The Adventures of Tom Sawyer", author: "Mark Twain", category: "Adventure" },
  { title: "Adventures of Huckleberry Finn", author: "Mark Twain", category: "Adventure" },
  { title: "Little Women", author: "Louisa May Alcott", category: "Fiction" },
  { title: "Black Beauty", author: "Anna Sewell", category: "Fiction" },
  { title: "Heidi", author: "Johanna Spyri", category: "Fiction" },
  { title: "Robinson Crusoe", author: "Daniel Defoe", category: "Adventure" },
  { title: "Gulliver's Travels", author: "Jonathan Swift", category: "Adventure" },
  { title: "The Call of the Wild", author: "Jack London", category: "Adventure" },
  { title: "White Fang", author: "Jack London", category: "Adventure" },

  { title: "The Art of Learning", author: "Bookverse Originals", category: "Education" },
  { title: "Discovering Science", author: "Bookverse Originals", category: "Science" },
  { title: "The Universe Explained", author: "Bookverse Originals", category: "Science" },
  { title: "A Beginner's Guide to Space", author: "Bookverse Originals", category: "Science" },
  { title: "Amazing Inventions", author: "Bookverse Originals", category: "Education" },
  { title: "The Human Body", author: "Bookverse Originals", category: "Science" },
  { title: "Our Planet Earth", author: "Bookverse Originals", category: "Science" },
  { title: "The World of Mathematics", author: "Bookverse Originals", category: "Education" },
  { title: "The Power of Knowledge", author: "Bookverse Originals", category: "Education" },
  { title: "History of Ancient Worlds", author: "Bookverse Originals", category: "History" },
  { title: "The Story of India", author: "Bookverse Originals", category: "History" },
  { title: "Great Explorers", author: "Bookverse Originals", category: "History" },
  { title: "Civilizations of the Past", author: "Bookverse Originals", category: "History" },
  { title: "The Age of Discovery", author: "Bookverse Originals", category: "History" },
  { title: "Understanding Technology", author: "Bookverse Originals", category: "Education" },
  { title: "The Science of Nature", author: "Bookverse Originals", category: "Science" },
  { title: "Planet Earth: A Guide", author: "Bookverse Originals", category: "Science" },
  { title: "Learning Made Simple", author: "Bookverse Originals", category: "Education" },
  { title: "The Great Inventors", author: "Bookverse Originals", category: "History" },
  { title: "A Guide to Geography", author: "Bookverse Originals", category: "Education" },

  { title: "The Paper Kingdom", author: "Bookverse Originals", category: "Fantasy" },
  { title: "The Silver Dragon", author: "Bookverse Originals", category: "Fantasy" },
  { title: "The Enchanted Library", author: "Bookverse Originals", category: "Fantasy" },
  { title: "The Phoenix Secret", author: "Bookverse Originals", category: "Fantasy" },
  { title: "The Forgotten Spell", author: "Bookverse Originals", category: "Fantasy" },
  { title: "The Clockwork Castle", author: "Bookverse Originals", category: "Fantasy" },
  { title: "The Magic of Winter", author: "Bookverse Originals", category: "Fantasy" },
  { title: "The Emerald Kingdom", author: "Bookverse Originals", category: "Fantasy" },
  { title: "The Shadow Realm", author: "Bookverse Originals", category: "Fantasy" },
  { title: "The Star Collector", author: "Bookverse Originals", category: "Fantasy" },

  { title: "The Empty Room", author: "Bookverse Originals", category: "Mystery" },
  { title: "The Disappearing Map", author: "Bookverse Originals", category: "Mystery" },
  { title: "The Secret at Number Seven", author: "Bookverse Originals", category: "Mystery" },
  { title: "The Mystery Train", author: "Bookverse Originals", category: "Mystery" },
  { title: "Footsteps in the Snow", author: "Bookverse Originals", category: "Mystery" },
  { title: "The Unopened Box", author: "Bookverse Originals", category: "Mystery" },
  { title: "The Missing Photograph", author: "Bookverse Originals", category: "Mystery" },
  { title: "The Lighthouse Code", author: "Bookverse Originals", category: "Mystery" },
  { title: "The Secret of the Old House", author: "Bookverse Originals", category: "Mystery" },
  { title: "The Final Clue", author: "Bookverse Originals", category: "Mystery" },

  { title: "Across the Desert", author: "Bookverse Originals", category: "Adventure" },
  { title: "The Mountain Mission", author: "Bookverse Originals", category: "Adventure" },
  { title: "The Deep Sea Journey", author: "Bookverse Originals", category: "Adventure" },
  { title: "The Island of Secrets", author: "Bookverse Originals", category: "Adventure" },
  { title: "The Great Expedition", author: "Bookverse Originals", category: "Adventure" },
  { title: "The Lost Expedition", author: "Bookverse Originals", category: "Adventure" },
  { title: "Into the Wild", author: "Bookverse Originals", category: "Adventure" },
  { title: "The Arctic Adventure", author: "Bookverse Originals", category: "Adventure" },
  { title: "The Underground City", author: "Bookverse Originals", category: "Adventure" },
  { title: "The Road to Tomorrow", author: "Bookverse Originals", category: "Adventure" },

  { title: "The Rise of Empires", author: "Bookverse Originals", category: "History" },
  { title: "Ancient Egypt", author: "Bookverse Originals", category: "History" },
  { title: "The Roman World", author: "Bookverse Originals", category: "History" },
  { title: "Legends of India", author: "Bookverse Originals", category: "History" },
  { title: "The Age of Kings", author: "Bookverse Originals", category: "History" },
  { title: "Stories from the Past", author: "Bookverse Originals", category: "History" },
  { title: "The First Civilizations", author: "Bookverse Originals", category: "History" },
  { title: "Great Leaders of History", author: "Bookverse Originals", category: "History" },
  { title: "The World Wars: An Introduction", author: "Bookverse Originals", category: "History" },
  { title: "A Journey Through Time", author: "Bookverse Originals", category: "History" },

  { title: "The Future of Robots", author: "Bookverse Originals", category: "Science" },
  { title: "Exploring the Solar System", author: "Bookverse Originals", category: "Science" },
  { title: "The Secrets of Physics", author: "Bookverse Originals", category: "Science" },
  { title: "A World of Chemistry", author: "Bookverse Originals", category: "Science" },
  { title: "The Amazing Atom", author: "Bookverse Originals", category: "Science" },
  { title: "Life in the Ocean", author: "Bookverse Originals", category: "Science" },
  { title: "The Power of Electricity", author: "Bookverse Originals", category: "Science" },
  { title: "The Climate Challenge", author: "Bookverse Originals", category: "Science" },
  { title: "The World of Dinosaurs", author: "Bookverse Originals", category: "Science" },
  { title: "Exploring the Microscope", author: "Bookverse Originals", category: "Science" }
];

const booksGrid = document.getElementById("booksGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const bookCount = document.getElementById("bookCount");
const favoriteCount = document.getElementById("favoriteCount");

let activeCategory = "All";
let favoritesOnly = false;
let favorites = [];

try {
  favorites = JSON.parse(localStorage.getItem("bookverse_favorites")) || [];
} catch {
  favorites = [];
}

const coverGradients = [
  "linear-gradient(145deg,#163c65,#071426)",
  "linear-gradient(145deg,#572a77,#15102e)",
  "linear-gradient(145deg,#155b62,#09242e)",
  "linear-gradient(145deg,#80402c,#27151d)",
  "linear-gradient(145deg,#344b87,#10152e)",
  "linear-gradient(145deg,#6a3152,#21152e)",
  "linear-gradient(145deg,#23614b,#0b2928)",
  "linear-gradient(145deg,#66512a,#211a17)"
];

function saveFavorites() {
  localStorage.setItem("bookverse_favorites", JSON.stringify(favorites));
}

function renderBooks() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      `${book.title} ${book.author} ${book.category} ${book.description || ""}`
        .toLowerCase()
        .includes(searchTerm);

    const matchesCategory =
      activeCategory === "All" || book.category === activeCategory;

    const matchesFavorites =
      !favoritesOnly || favorites.includes(book.title);

    return matchesSearch && matchesCategory && matchesFavorites;
  });

  booksGrid.innerHTML = "";

  filteredBooks.forEach((book, index) => {
    const isFavorite = favorites.includes(book.title);
    const cover = document.createElement("article");

    cover.className = "book-card";
    cover.dataset.category = book.category;

    const coverColor = coverGradients[index % coverGradients.length];

    cover.innerHTML = `
      <div class="book-cover" style="background:${coverColor}">
        <span class="cover-label">BOOKVERSE</span>
        <div class="cover-art">✦</div>
        <h3>${book.title}</h3>
        <p class="cover-author">${book.author}</p>
      </div>

      <div class="book-info">
        <div>
          <h3>${book.title}</h3>
          <p>${book.author}</p>
          <span class="book-category">${book.category}</span>
        </div>

        <div class="book-actions">
          <button class="favorite-button ${isFavorite ? "active" : ""}"
            type="button" aria-label="Toggle favorite">
            ${isFavorite ? "♥" : "♡"}
          </button>

          <button class="read-button" type="button"
            ${book.available ? "" : "disabled"}>
            ${book.available ? "Read Book →" : "Coming Soon"}
          </button>
        </div>
      </div>
    `;

    const favoriteButton = cover.querySelector(".favorite-button");
    const readButton = cover.querySelector(".read-button");

    favoriteButton.addEventListener("click", () => {
      if (favorites.includes(book.title)) {
        favorites = favorites.filter((title) => title !== book.title);
      } else {
        favorites.push(book.title);
      }

      saveFavorites();
      renderBooks();
    });

    readButton.addEventListener("click", () => {
      if (book.available) {
        window.open(PDF_URL, "_blank", "noopener");
      }
    });

    booksGrid.appendChild(cover);
  });

  bookCount.textContent = books.length;
  favoriteCount.textContent = favorites.length;

  if (emptyState) {
    emptyState.style.display = filteredBooks.length ? "none" : "block";
  }
}

// Search
if (searchInput) {
  searchInput.addEventListener("input", renderBooks);
}

// Category filters
document.querySelectorAll(".category-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category-button").forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    activeCategory = button.dataset.category || "All";
    renderBooks();
  });
});

// Navigation
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach((item) => {
      item.classList.remove("active");
    });

    link.classList.add("active");

    const label = link.textContent.trim().toLowerCase();

    if (label.includes("favorite")) {
      favoritesOnly = true;
    } else {
      favoritesOnly = false;
    }

    renderBooks();
  });
});

renderBooks();
