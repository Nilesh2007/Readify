let allBooks = [];

let searchType = document.getElementById('search-type');
let searchInput = document.getElementById('search-input');
let searchBtn = document.getElementById('search-btn');
let categorySelect = document.getElementById('category-select');
let filterYear = document.getElementById('filter-year');
let sortSelect = document.getElementById('sort-select');
let booksContainer = document.getElementById('books-lib');
let loadingIndicator = document.getElementById('loading');
let themeToggleBtn = document.getElementById('toggle');

function fetchBooks() {
    let queryText = searchInput.value;
    let type = searchType.value;
    let category = categorySelect.value;
    
    let url = "";

    if (queryText !== "") {
        url = "https://openlibrary.org/search.json?" + type + "=" + queryText + "&limit=20";
    } else {
        url = "https://openlibrary.org/search.json?subject=" + category + "&limit=20";
    }

    loadingIndicator.classList.remove('hidden');
    booksContainer.innerHTML = '';

    fetch(url)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            allBooks = data.docs;
            applyFiltersAndSort();
            loadingIndicator.classList.add('hidden');
        })
        .catch(function(error) {
            booksContainer.innerHTML = '<h2>Failed to load books.</h2>';
            loadingIndicator.classList.add('hidden');
        });
}
