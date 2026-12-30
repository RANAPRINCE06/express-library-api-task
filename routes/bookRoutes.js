const express=require('express');
const books=require('../data/books');

const router=express.Router();

router.get('/', (req, res) => {
  const author=req.query.author;
  if(author){
    const searchText=String(author).toLowerCase();
    const matchingBooks=books.filter((book) =>
      book.author.toLowerCase().includes(searchText)
    );
    return res.json(matchingBooks);
  }
  res.json(books);
});

router.get('/:id', (req, res) => {
  const id=Number(req.params.id);
  const book=books.find((item) => item.id === id);
  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }
  res.json(book);
});

module.exports = router;
