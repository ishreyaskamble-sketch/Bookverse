document.addEventListener("DOMContentLoaded", () => {

  // ==================================
  // BOOKVERSE ELEMENTS
  // ==================================

  const searchInput = document.getElementById("searchInput");
  const emptyState = document.getElementById("emptyState");

  const categoryButtons = document.querySelectorAll(".category-button");
  const favoriteButtons = document.querySelectorAll(".favorite-button");
  const bookCards = document.querySelectorAll(".book-card");

  const bookCount = document.getElementById("bookCount");
  const favoriteCount = document.getElementById("favoriteCount");
  const favoriteView = document.getElementById("favoriteView");

  let selectedCategory = "All";
  let favoritesOnly = false;

  // ==================================
  // ECHOES OF EARTH PDF
  // ==================================

  const BOOK_PDF_URL =
    "https://ishreyaskamble-sketch.github.io/Bookverse/echose%20earth.pdf";

  // ==================================
  // UPDATE COUNTS
  // ==================================

  function updateCounts() {

    const favorites = document.querySelectorAll(
      ".favorite-button.active"
    ).length;

    bookCount.textContent = bookCards.length;
    favoriteCount.textContent = favorites;

  }

  // ==================================
  // FILTER BOOKS
  // ==================================

  function filterBooks() {

    const searchText =
      searchInput.value.toLowerCase().trim();

    let visibleBooks = 0;

    bookCards.forEach(card => {

      const title = card.querySelector(
        ".book-info h3"
      ).textContent.toLowerCase();

      const description = card.querySelector(
        ".book-info p"
      ).textContent.toLowerCase();

      const category = card.dataset.category;

      const favoriteButton =
        card.querySelector(".favorite-button");

      const matchesSearch =
        title.includes(searchText) ||
        description.includes(searchText);

      const matchesCategory =
        selectedCategory === "All" ||
        category === selectedCategory;

      const matchesFavorites =
        !favoritesOnly ||
        favoriteButton.classList.contains("active");

      const visible =
        matchesSearch &&
        matchesCategory &&
        matchesFavorites;

      card.style.display = visible ? "" : "none";

      if (visible) {
        visibleBooks++;
      }

    });

    emptyState.hidden = visibleBooks !== 0;

  }

  // ==================================
  // SEARCH
  // ==================================

  searchInput.addEventListener("input", filterBooks);

  // ==================================
  // CATEGORY FILTERS
  // ==================================

  categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

      categoryButtons.forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      selectedCategory = button.dataset.category;

      filterBooks();

    });

  });

  // ==================================
  // FAVORITES
  // ==================================

  favoriteButtons.forEach(button => {

    button.addEventListener("click", () => {

      button.classList.toggle("active");

      button.textContent =
        button.classList.contains("active") ? "♥" : "♡";

      updateCounts();
      filterBooks();

    });

  });

  // ==================================
  // FAVORITES VIEW
  // ==================================

  favoriteView.addEventListener("click", () => {

    favoritesOnly = !favoritesOnly;

    favoriteView.classList.toggle(
      "selected",
      favoritesOnly
    );

    favoriteView.textContent =
      favoritesOnly ? "♥" : "♡";

    filterBooks();

    document.getElementById("library").scrollIntoView({
      behavior: "smooth"
    });

  });

  // ==================================
  // OPEN BOOK PDF
  // ==================================

  document.querySelectorAll(".read-button").forEach(button => {

    button.addEventListener("click", () => {

      window.open(
        BOOK_PDF_URL,
        "_blank",
        "noopener"
      );

    });

  });

  // ==================================
  // SIDEBAR NAVIGATION
  // ==================================

  document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

      document.querySelectorAll(".nav-link").forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");

      const destination = link.getAttribute("href");

      if (destination === "#favorites") {

        favoritesOnly = true;

        favoriteView.classList.add("selected");
        favoriteView.textContent = "♥";

        filterBooks();

      } else if (
        ["#library", "#home", "#featured", "#about"].includes(destination)
      ) {

        favoritesOnly = false;

        favoriteView.classList.remove("selected");
        favoriteView.textContent = "♡";

        filterBooks();

      }

    });

  });

  // ==================================
  // INITIALIZE
  // ==================================

  updateCounts();
  filterBooks();

});
