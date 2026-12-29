# The Cool Store - Lab Final

- Name: Hassan Mustafa
- Roll number: FA24-BCS-043
- N = 43, P = 11, Q = 6, T = 4300

## How to run
1. Copy `.env.example` to `.env` and set:
   - `PORT` (optional, default 3000)
   - `MONGO_URI` (MongoDB connection string)
   - `SESSION_SECRET` (any long random string)
2. `npm install`
3. `npm run seed`
4. `npm start`

## Routes
- `GET /` - home page with all products
- `GET /products/:id` - one product
- `GET /cart` - cart with totals and shipping
- `POST /cart/add/:id` - add a product to the cart
- `POST /cart/update/:id` - change quantity (0 or less removes)
- `POST /cart/remove/:id` - remove one item
- `POST /cart/clear` - empty the cart

## Files changed from the Assignment 4 baseline
- Added: `app.js`, `config.js`, `seed.js`, `package.json`, `package-lock.json`, `.gitignore`, `.env.example`, `README.md`
- Added: `data/products.json`, `models/Product.js`, `routes/shop.js`, `routes/cart.js`
- Added: `middleware/locals.js`, `middleware/requestLogger.js`
- Added: `views/index.ejs`, `views/product.ejs`, `views/cart.ejs`, `views/error.ejs`, `views/partials/header.ejs`, `views/partials/footer.ejs`
- Moved: `frontend/style.css` to `public/style.css`
- Removed: the old `frontend/` and `server/` folders and `Completion PDF.pdf` (still in `assignment-4/`)
- Not carried over: login, register, checkout and orders (outside this exam's tasks)

## AI tools used
Claude, ChatGPT
