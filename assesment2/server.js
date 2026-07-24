const express = require('express');
const app= express();
const port= 3000;
app.use(express.json());
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

const booksRouter= require('./Router/booksRouter');
app.use('/books',booksRouter);