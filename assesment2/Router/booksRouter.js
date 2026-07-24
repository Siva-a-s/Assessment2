const express = require('express');
const router = express.Router();

let books=[];

router.post("/books", (req, res) => {

    const { id, title, author, category, price, available } = req.body;

    if (books.find(book => book.id === id)) {
        return res.status(400).json({
            message: "Book ID already exists"
        });
    }

    if (!title || title.trim() === "") {
        return res.status(400).json({
            message: "Title cannot be empty"
        });
    }

    if (!author || author.trim() === "") {
        return res.status(400).json({
            message: "Author cannot be empty"
        });
    }

    if (!category || category.trim() === "") {
        return res.status(400).json({
            message: "Category cannot be empty"
        });
    }

    if (price <= 0) {
        return res.status(400).json({
            message: "Invalid book price"
        });
    }

    if (typeof available !== "boolean") {
        return res.status(400).json({
            message: "Invalid availability status"
        });
    }

    books.push(req.body);

    res.status(201).json({
        message: "Book added successfully"
    });

});
// GET - All Books
router.get("/books", (req, res) => {
    res.json(books);
});

// GET - Book By ID
router.get("/:id", (req, res) => {

    const id = Number(req.params.id);

    const book = books.find(book => book.id === id);

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    res.json(book);

});

//PUT Update Books
router.put("/:id",(req,res)=>{
    const id = Number(req.params.id);
    const book= books.find(book=>book.id === id);
    if(!book){
        return res.status(404).json({
            message:"Book Not Found"
        });
    }
    const{title,author,category,price,available}= req.body;

    if(!title || title.trim()===""){
        return res.status(404).json({
            message:"Title cannot be empty."
        });
    }
    if (!author || author.trim() === "") {
        return res.status(400).json({
            message: "Author cannot be empty"
        });
    }

    if (!category || category.trim() === "") {
        return res.status(400).json({
            message: "Category cannot be empty"
        });
    }

    if (price <= 0) {
        return res.status(400).json({
            message: "Invalid book price"
        });
    }

    if (typeof available !== "boolean") {
        return res.status(400).json({
            message: "Invalid availability status"
        });
    }

    book.title = title;
    book.author = author;
    book.category = category;
    book.price = price;
    book.available = available;

    res.json({
        message: "Book updated successfully"
    });

});
// DELETE Book

router.delete("/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = books.findIndex(book => book.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Book not found"
        });
    }
    books.splice(index, 1);

    res.json({
        message: "Book deleted successfully"
    });

});



module.exports = router;