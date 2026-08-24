// Find the elements we need

const sidebar = document.querySelector("#sidebar");
const menuButton = document.querySelector("#menu-button");

const navLinks = document.querySelectorAll(".nav-link");

const searchInput = document.querySelector("#search-input");
const searchableItems = document.querySelectorAll("[data-search]");

const addQuoteButton = document.querySelector("#add-quote-button");
const toast = document.querySelector("#toast");


// Open and close the mobile sidebar

menuButton.addEventListener("click", function () {
  sidebar.classList.toggle("open");
});


// Highlight the selected navigation link

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.forEach(function (otherLink) {
      otherLink.classList.remove("active");
    });

    link.classList.add("active");

    // Close the sidebar on mobile
    sidebar.classList.remove("open");
  });
});


// Search projects and quotes

searchInput.addEventListener("input", function () {
  const searchTerm = searchInput.value
    .trim()
    .toLowerCase();

  searchableItems.forEach(function (item) {
    const itemText = item.dataset.search.toLowerCase();

    if (itemText.includes(searchTerm)) {
      item.classList.remove("hidden");
    } else {
      item.classList.add("hidden");
    }
  });
});


// Display a small message when Add Quote is clicked

addQuoteButton.addEventListener("click", function () {
  toast.textContent = "The Add Quote form would open here.";

  toast.classList.add("show");

  setTimeout(function () {
    toast.classList.remove("show");
  }, 2500);
});