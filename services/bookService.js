const Book = require('../models/Book');
const mongoose = require('mongoose');

async function create(data) {
  const book = await Book.create(data);
  return { book };
}

async function list() {
  const books = await Book.find();
  return { books };
}

async function get(id) {
  let book;
  if (/^\d+$/.test(id)) {
    book = await Book.findOne({ bookId: Number(id) });
  } else if (mongoose.Types.ObjectId.isValid(id)) {
    book = await Book.findById(id);
  }
  if (!book) return { error: 'Book not found', status: 404 };
  return { book };
}

async function update(id, data) {
  let book;
  if (/^\d+$/.test(id)) {
    book = await Book.findOneAndUpdate({ bookId: Number(id) }, data, { new: true });
  } else if (mongoose.Types.ObjectId.isValid(id)) {
    book = await Book.findByIdAndUpdate(id, data, { new: true });
  }
  if (!book) return { error: 'Book not found', status: 404 };
  return { book };
}

async function remove(id) {
  let book;
  if (/^\d+$/.test(id)) {
    book = await Book.findOneAndDelete({ bookId: Number(id) });
  } else if (mongoose.Types.ObjectId.isValid(id)) {
    book = await Book.findByIdAndDelete(id);
  }
  if (!book) return { error: 'Book not found', status: 404 };
  return { success: true };
}

module.exports = { create, list, get, update, remove };
