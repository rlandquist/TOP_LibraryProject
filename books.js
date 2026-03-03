const myLibrary = [];

let bookId = 0;



function Book(title, author, pages, read) {
    // the constructor...
    this.id = bookId++;
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

Book.prototype.toggleRead = function () {
    this.read = !this.read;
}

function render() {
    let libraryDiv = document.querySelector("#library");
    libraryDiv.innerHTML = "";

    for (let i = 0; i < myLibrary.length; i++) {
        let book = myLibrary[i];

        let card = document.createElement("div");
        card.classList.add("book-card");
        card.dataset.id = book.id;

        card.innerHTML = `
            <h3>${book.title}</h3>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>Pages:</strong> ${book.pages}</p>
            <p><strong>Read:</strong> ${book.read ? "Yes" : "Not yet"}</p>
            <button class="toggle-btn" data-id="${book.id}">${book.read ? "Mark Unread" : "Mark Read"}</button>
            <button class="remove-btn" data-id="${book.id}">Remove</button>
        `;

        libraryDiv.appendChild(card);
    }

    document.querySelectorAll(".remove-btn").forEach(button => {
        button.addEventListener("click", function () {
            let id = parseInt(this.dataset.id);
            myLibrary.splice(myLibrary.findIndex(b => b.id === id), 1);
            render();
        });
    }); // <-- closes remove forEach

    document.querySelectorAll(".toggle-btn").forEach(button => {
        button.addEventListener("click", function () {
            let id = parseInt(this.dataset.id);
            let book = myLibrary.find(b => b.id === id);
            book.toggleRead();
            render();
        });
    }); // <-- closes toggle forEach

} // <-- closes render()

function addBookToLibrary() {
    // take params, create a book then store it in the array
    let title = document.querySelector("#title").value;
    let author = document.querySelector("#author").value;
    let pages = document.querySelector("#pages").value;
    let read = document.querySelector("#read").checked;

    let newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
    render();


}

let newBookbtn = document.querySelector("#new-book-btn");
newBookbtn.addEventListener("click", function () {
    let newBookForm = document.querySelector("#new-book-form");
    newBookForm.style.display = "block";
})

document.querySelector("#new-book-form").addEventListener("submit", function (event) {
    event.preventDefault();
    addBookToLibrary();

})

