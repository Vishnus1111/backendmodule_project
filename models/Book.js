const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  bookId: { type: Number, unique: true, index: true }, // internal sequential counter
  title: { type: String, required: true },
  author: { type: String, required: true },
  genre: { type: String, required: true },
  price: { type: Number, required: true },
  instock: { type: Boolean, default: true }
}, { timestamps: true });

// Present clean JSON: expose sequential id, hide Mongo internal fields
function transformOutput(doc, ret) {
  const id = ret.bookId;
  // Remove internal fields first
  delete ret._id;
  delete ret.bookId;
  delete ret.__v;
  // Build a new object with id first
  const ordered = { id };
  // Append remaining keys in a stable order
  const keys = Object.keys(ret).sort(); // optional: alphabetical after id
  for (const k of keys) {
    ordered[k] = ret[k];
  }
  return ordered;
}

bookSchema.set('toJSON', { virtuals: false, versionKey: false, transform: transformOutput });
bookSchema.set('toObject', { virtuals: false, versionKey: false, transform: transformOutput });

// Allow incoming JSON using "inStock" to map to instock
bookSchema.pre('validate', function(next) {
  if (this.inStock !== undefined && this.instock === undefined) {
    this.instock = this.inStock; // map alias if provided
  }
  next();
});

// Auto-increment bookId using a counters collection
bookSchema.pre('save', async function(next) {
  if (this.bookId != null) return next();
  try {
    const Counter = mongoose.connection.collection('counters');
    const result = await Counter.findOneAndUpdate(
      { _id: 'bookId' },
      { $inc: { seq: 1 } },
      { upsert: true, returnDocument: 'after' }
    );
    this.bookId = result.value.seq;
    next();
  } catch (err) {
    next(err);
  }
});

module.exports = mongoose.model('Book', bookSchema);
