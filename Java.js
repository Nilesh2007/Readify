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

function displayBooks(booksArray) {
    booksContainer.innerHTML = '';

    if (booksArray.length === 0) {
        booksContainer.innerHTML = '<h2>No books found.</h2>';
        return;
    }

    for (let i = 0; i < booksArray.length; i++) {
        let book = booksArray[i];
        
        let title = book.title || "Unknown Title";
        let author = "Unknown Author";
        if (book.author_name && book.author_name.length > 0) {
            author = book.author_name[0];
        }
        let year = book.first_publish_year || "Unknown Year";
        
        let coverUrl = "https://via.placeholder.com/140x200?text=No+Cover";
        if (book.cover_i) {
            coverUrl = "https://covers.openlibrary.org/b/id/" + book.cover_i + "-M.jpg";
        }

        let card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <img src="${coverUrl}" class="book-img">
            <h3 class="book-title">${title}</h3>
            <p class="book-author">By: ${author}</p>
            <span class="book-year">${year}</span>
        `;
        
        booksContainer.appendChild(card);
    }
}

function applyFiltersAndSort() {
    let filteredBooks = [];

    for (let i = 0; i < allBooks.length; i++) {
        filteredBooks.push(allBooks[i]);
    }

    let yearRange = filterYear.value;
    if (yearRange !== "all") {
        let matchedBooks = [];
        for (let i = 0; i < filteredBooks.length; i++) {
            let book = filteredBooks[i];
            let year = book.first_publish_year;
            
            if (year) {
                if (yearRange === "2000-2026" && year >= 2000 && year <= 2026) {
                    matchedBooks.push(book);
                } else if (yearRange === "1950-1999" && year >= 1950 && year <= 1999) {
                    matchedBooks.push(book);
                } else if (yearRange === "older" && year < 1950) {
                    matchedBooks.push(book);
                }
            }
        }
        filteredBooks = matchedBooks;
    }

    let sortValue = sortSelect.value;
    
    if (sortValue === 'a-z') {
        filteredBooks.sort(function(a, b) {
            let titleA = a.title || "";
            let titleB = b.title || "";
            if (titleA < titleB) return -1;
            if (titleA > titleB) return 1;
            return 0;
        });
    } else if (sortValue === 'z-a') {
        filteredBooks.sort(function(a, b) {
            let titleA = a.title || "";
            let titleB = b.title || "";
            if (titleA > titleB) return -1;
            if (titleA < titleB) return 1;
            return 0;
        });
    } else if (sortValue === 'newest') {
        filteredBooks.sort(function(a, b) {
            let yearA = a.first_publish_year || 0;
            let yearB = b.first_publish_year || 0;
            return yearB - yearA;
        });
    } else if (sortValue === 'oldest') {
        filteredBooks.sort(function(a, b) {
            let yearA = a.first_publish_year || 0;
            let yearB = b.first_publish_year || 0;
            return yearA - yearB;
        });
    }

    displayBooks(filteredBooks);
}

searchBtn.addEventListener('click', fetchBooks);
categorySelect.addEventListener('change', fetchBooks);
filterYear.addEventListener('change', applyFiltersAndSort);
sortSelect.addEventListener('change', applyFiltersAndSort);

function applyTheme() {
    let savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
        themeToggleBtn.innerText = '☀️ Light Mode';
    }
}

themeToggleBtn.addEventListener('click', function() {
    if (document.body.classList.contains('dark-mode')) {
        document.body.classList.remove('dark-mode');
        document.body.classList.add('light-mode');
        themeToggleBtn.innerText = '🌙 Dark Mode';
        localStorage.setItem('theme', 'light');
    } else {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
        themeToggleBtn.innerText = '☀️ Light Mode';
        localStorage.setItem('theme', 'dark');
    }
});

applyTheme();
fetchBooks();