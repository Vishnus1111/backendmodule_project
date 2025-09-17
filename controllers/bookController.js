const bookService = require('../services/bookService');
const { success, failure } = require('../utils/response');

const asyncHandler = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// POST /api/books (protected)
exports.createBook = asyncHandler(async (req, res) => {
  const required = ['title', 'author', 'genre', 'price'];
  for (const f of required) if (req.body[f] === undefined) return failure(res, 'Missing required fields', 400);
  const { book } = await bookService.create(req.body);
  return success(res, book, 'Book created', 201);
});

// GET /api/books (public)
exports.getBooks = asyncHandler(async (req, res) => {
  const { books } = await bookService.list();
  return success(res, books, 'Books list');
});

// GET /api/books/:id (public)
exports.getBookById = asyncHandler(async (req, res) => {
  const { book, error, status } = await bookService.get(req.params.id);
  if (error) return failure(res, error, status || 404);
  return success(res, book, 'Book retrieved');
});

// PUT /api/books/:id (protected)
exports.updateBook = asyncHandler(async (req, res) => {
  const { book, error, status } = await bookService.update(req.params.id, req.body);
  if (error) return failure(res, error, status || 404);
  return success(res, book, 'Book updated');
});

// DELETE /api/books/:id (protected)
exports.deleteBook = asyncHandler(async (req, res) => {
  const { success: ok, error, status } = await bookService.remove(req.params.id);
  if (error) return failure(res, error, status || 404);
  return success(res, { deleted: ok }, 'Book deleted');
});

