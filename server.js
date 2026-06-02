const express = require("express");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(express.static("public"));
app.use(express.json());

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const books = [
    {
        id: 0,
        title: "Harry Potter",
        author: "J.K. Rowling"
    },
    {
        id: 1,
        title: "The Hobbit",
        author: "J.R.R. Tolkien"
    },
    {
        id: 2,
        title: "1984",
        author: "George Orwell"
    }
];

app.get("/books", (req, res) => {
    res.render("books", {
        books: books
    });
});

app.get('/books/:id', (req, res)=> {
    const book_id = Number(req.params.id)
    const book = books[book_id]

    if(book) {
        // res.status(200).json(book)
        res.render('book', { book })
    }
    else {
        res.status(404).json({
            "err" : 'such book not found'
        })
    }
})

app.post('/books', (req, res) => {
    const newBook = {
        id: books.length,
        title: req.body.title,
        author: req.body.author
    };

    books.push(newBook);

    res.status(201).json({
        message: 'Book added',
        book: newBook
    });
});

app.listen(PORT, () => console.log("server start"));