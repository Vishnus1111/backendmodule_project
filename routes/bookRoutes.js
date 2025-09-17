const express = require('express');
const { createBook, getBooks, getBookById, updateBook, deleteBook } = require('../controllers/bookController');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

// Public
router.get('/', getBooks);
router.get('/:id', getBookById);

// Protected
router.post('/', auth, createBook);
router.put('/:id', auth, updateBook);
router.delete('/:id', auth, deleteBook);

module.exports = router;
