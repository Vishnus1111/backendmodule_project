// Simple seed script to populate sample books
require('dotenv').config();
const connectDB = require('../config/db');
const Book = require('../models/Book');

async function seed() {
  await connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/mernbackend');
  const sample = [
    { title: 'Atomic Habits', author: 'James Clear', genre: 'Self-Help', price: 499, instock: true },
    { title: 'Deep Work', author: 'Cal Newport', genre: 'Productivity', price: 399, instock: true },
    { title: 'Clean Code', author: 'Robert C. Martin', genre: 'Programming', price: 699, instock: true },
    { title: 'The Pragmatic Programmer', author: 'Andrew Hunt', genre: 'Programming', price: 650, instock: true }
  ];
  await Book.deleteMany({});
  const inserted = [];
  for (const data of sample) {
    const b = await Book.create(data); // triggers pre-save for bookId
    inserted.push(b);
  }
  console.log(`Inserted ${inserted.length} books. Last bookId: ${inserted[inserted.length-1].bookId}`);
  process.exit(0);
}

seed().catch(e => { console.error(e); process.exit(1); });
