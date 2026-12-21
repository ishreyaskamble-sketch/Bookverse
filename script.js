document.addEventListener("DOMContentLoaded", () => {

  const searchInput = document.getElementById("searchInput");
  const booksGrid = document.getElementById("booksGrid");
  const emptyState = document.getElementById("emptyState");
  const categoryButtons = document.querySelectorAll(".category-button");
  const favoriteButtons = document.querySelectorAll(".favorite-button");
  const bookCards = document.querySelectorAll(".book-card");

  const bookCount = document.getElementById("bookCount");
  const favoriteCount = document.getElementById("favoriteCount");

  const modal = document.getElementById("bookModal");
  const modalTitle = document.getElementById("modalTitle");
  const closeModal = document.getElementById("closeModal");
  const modalDone = document.getElementById("modalDone");

  const favoriteView = document.getElementById("favoriteView");

  let selectedCategory = "All";
  let favoritesOnly = false;

  // UPDATE BOOK COUNTS

  function updateCounts() {
    const favorites = document.querySelectorAll(
      ".favorite-button.active"
    ).length;

    bookCount.textContent = bookCards.length;
    favoriteCount.textContent = favorites;
  }

  // FILTER BOOKS

  function filterBooks() {
    const searchText = searchInput.value.toLowerCase().trim();

    let visibleBooks = 0;

    bookCards.forEach(card => {
      const title = card.querySelector(".book-info h3")
        .textContent.toLowerCase();

      const description = card.querySelector(".book-info p")
        .textContent.toLowerCase();

      const category = card.dataset.category;

      const matchesSearch =
        title.includes(searchText) ||
        description.includes(searchText);

      const matchesCategory =
        selectedCategory === "All" ||
        category === selectedCategory;

      const favoriteButton = card.querySelector(".favorite-button");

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

  // SEARCH

  searchInput.addEventListener("input", filterBooks);

  // CATEGORY FILTERS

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

  // FAVORITES

  favoriteButtons.forEach(button => {
    button.addEventListener("click", () => {

      button.classList.toggle("active");

      button.textContent =
        button.classList.contains("active") ? "♥" : "♡";

      updateCounts();
      filterBooks();
    });
  });

  // FAVORITES VIEW

  favoriteView.addEventListener("click", () => {

    favoritesOnly = !favoritesOnly;

    favoriteView.classList.toggle("selected", favoritesOnly);

    favoriteView.textContent = favoritesOnly ? "♥" : "♡";

    filterBooks();

    document.getElementById("library").scrollIntoView({
      behavior: "smooth"
    });
  });

  // OPEN BOOK DETAILS

  document.querySelectorAll(".read-button").forEach(button => {

    button.addEventListener("click", () => {

      modalTitle.textContent = button.dataset.book;

      modal.classList.add("active");

      document.body.style.overflow = "hidden";
    });

  });

  // CLOSE MODAL

  function hideModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  closeModal.addEventListener("click", hideModal);
  modalDone.addEventListener("click", hideModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) {
      hideModal();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      hideModal();
    }
  });

  // SIDEBAR NAVIGATION

  document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

      document.querySelectorAll(".nav-link").forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");

      if (link.getAttribute("href") === "#favorites") {
        favoritesOnly = true;
        favoriteView.classList.add("selected");
        favoriteView.textContent = "♥";
        filterBooks();
      } else if (link.getAttribute("href") === "#library" ||
                 link.getAttribute("href") === "#home" ||
                 link.getAttribute("href") === "#featured" ||
                 link.getAttribute("href") === "#about") {
        favoritesOnly = false;
        favoriteView.classList.remove("selected");
        favoriteView.textContent = "♡";
        filterBooks();
      }

    });

  });

  // INITIALIZE

  updateCounts();
  filterBooks();

});