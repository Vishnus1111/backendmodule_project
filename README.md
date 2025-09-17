# MERN Backend Boilerplate

This is the backend for a MERN stack project using Node.js, Express, and MongoDB.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file (already provided) and set your MongoDB URI and PORT if needed.
3. Start the server:
   ```bash
   npm run dev
   ```
   or
   ```bash
   npm start
   ```

## Project Structure

- `server.js` - Main entry point
- `routes/` - Express route files
- `controllers/` - Route handler logic
- `models/` - Mongoose models

## Environment Variables
- `PORT` - Server port (default: 5000)
- `MONGO_URI` - MongoDB connection string
 - `JWT_SECRET` - Secret key for signing JWT tokens

## API Endpoints

User Routes (Public)
- POST `/api/users/register` -> 201 Created. Body: `{ name, email, password }` Response: user id, name, email, createdAt
- POST `/api/users/login` -> 200 OK. Body: `{ email, password }` Response: `{ token }`

Book Routes
- GET `/api/books` -> 200 OK. Public. Returns array of books
- GET `/api/books/:id` -> 200 OK or 404. Public
- NOTE: `:id` can be either the numeric `bookId` (1,2,3,...) or the Mongo ObjectId. Numeric lookups are recommended for simplicity.
- POST `/api/books` -> 201 Created. Protected (Bearer token). Body: `{ title, author, genre, price, instock }`
- PUT `/api/books/:id` -> 200 OK updated book or 404. Protected
- DELETE `/api/books/:id` -> 200 OK `{ message: 'Book deleted' }` or 404. Protected

Authorization: `Authorization: Bearer <token>` header required for protected routes.

## Sample .env
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/mernbackend
JWT_SECRET=replace_with_secure_random_string
```

## Running
Development: `npm run dev`
Production: `npm start`

## Standard Response Format
```
{
   success: true|false,
   message: string,
   data?: any,
   errors?: array
}
```

## Validation
- Implemented using `express-validator`.
- Failing validations return HTTP 422 with `errors` array.

## Security & Hardening
- Rate limiting: 100 requests / 15 min per IP (adjust in `server.js`).
- Password hashing: bcryptjs (salt rounds = 10).
- JWT expiry: 1 hour (configurable via utils/jwt.js usage).
- Central error handler avoids leaking internals.
- `.gitignore` protects `node_modules` and `.env`.

## Logging
- `morgan` in `dev` format for request logging.

## Services Layer
- `services/userService.js` and `services/bookService.js` abstract database operations.

## Utils
- `utils/response.js` for consistent HTTP responses.
- `utils/jwt.js` for signing and verifying tokens.

## Future Enhancements (Optional)
- Pagination & filtering for books
- Refresh token rotation
- Swagger / OpenAPI documentation
- Jest + supertest test suite

## Notes
- Tokens expire in 1h (config in `userController.js`).
- Adjust error/messages as needed for your client.

---
Ready for further development. Add your routes, controllers, and models as needed.
