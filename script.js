// Book data array
const books = [
    {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        price: "$12.99",
        available: true,
        image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=500&fit=crop"
    },
    {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        price: "$14.99",
        available: true,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=500&fit=crop"
    },
    {
        title: "1984",
        author: "George Orwell",
        price: "$13.99",
        available: false,
        image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=500&fit=crop"
    },
    {
        title: "Pride and Prejudice",
        author: "Jane Austen",
        price: "$11.99",
        available: true,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=500&fit=crop"
    },
    {
        title: "The Catcher in the Rye",
        author: "J.D. Salinger",
        price: "$12.49",
        available: true,
        image: "https://images.unsplash.com/photo-1491841651911-c44c30c34548?w=400&h=500&fit=crop"
    },
    {
        title: "Animal Farm",
        author: "George Orwell",
        price: "$10.99",
        available: false,
        image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=500&fit=crop"
    }
];

// Function to create a book card
function createBookCard(book) {
    return `
        <div class="col-12 col-md-6 col-lg-4">
            <div class="card h-100 shadow-sm">
                <img src="${book.image}" class="card-img-top" alt="${book.title}">
                <div class="card-body">
                    <h5 class="card-title">${book.title}</h5>
                    <p class="card-text text-muted mb-2">by ${book.author}</p>
                    <h6 class="text-primary mt-3">${book.price}</h6>
                </div>
            </div>
        </div>
    `;
}

// Function to display all books
function displayBooks() {
    const bookListContainer = document.getElementById('bookList');
    let bookHTML = '';
    
    // Loop through books array and create cards
    for (let i = 0; i < books.length; i++) {
        bookHTML += createBookCard(books[i]);
    }
    
    // Insert all book cards into the DOM
    bookListContainer.innerHTML = bookHTML;
}

// Call the function when page loads
displayBooks();
