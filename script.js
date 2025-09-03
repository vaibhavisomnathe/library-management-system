const defaultBooks = [
  { title: "A Modern Approach to Logical Reasoning", author: "R.S. Aggarwal" },
  { title: "Introduction to Algorithms", author: "Thomas H. Cormen" },
  { title: "Clean Code", author: "Robert C. Martin" },
  { title: "Harry Potter and the Philosopher's Stone", author: "J.K. Rowling" },
  { title: "The Alchemist", author: "Paulo Coelho" }
];

// Load books from localStorage, or use default list
let books = JSON.parse(localStorage.getItem("books")) || defaultBooks;

// Display books in the list
function displayBooks() {
  let bookList = document.getElementById("bookList");
  bookList.innerHTML = "";

  books.forEach((book) => {
    let li = document.createElement("li");
    li.textContent = `${book.title} — ${book.author}`;
    bookList.appendChild(li);
  });
}

// Add new book
function addBook() {
  let title = document.getElementById("title").value.trim();
  let author = document.getElementById("author").value.trim();

  if (title && author) {
    books.push({ title, author });
    localStorage.setItem("books", JSON.stringify(books)); // save to localStorage
    displayBooks();

    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
  } else {
    alert("Please enter both title and author.");
  }
}

// Load initial books
window.onload = displayBooks;
