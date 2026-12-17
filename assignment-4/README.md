# The Cool Store – Assignment 4

## Project Description

The Cool Store is an e-commerce website inspired by Daraz. It allows users to browse products, add items to their cart, register and log in, and place orders.

This project uses Node.js, Express.js, and MongoDB to provide backend functionality and store application data.

## Technologies Used

- HTML
- CSS
- JavaScript
- Bootstrap 5
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

- `frontend/` – Website frontend files.
- `server/` – Backend API and database files.

## Main Features

- Display products retrieved from MongoDB.
- View individual product details.
- Add, update, and remove cart items.
- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected order placement.
- Store orders associated with authenticated users.
- Logout functionality.

## API Endpoints

| Method | Endpoint             | Description                              |
| ------ | -------------------- | ---------------------------------------- |
| GET    | `/api/products`      | Retrieve all products                    |
| GET    | `/api/products/:id`  | Retrieve a product by ID                 |
| POST   | `/api/auth/register` | Register a new user                      |
| POST   | `/api/auth/login`    | Log in a user                            |
| POST   | `/api/orders`        | Place an order (authentication required) |

## How to Run the Project

### 1. Start MongoDB

Make sure MongoDB is running locally.

### 2. Start the Backend

Open a terminal in the `server` folder and run:

```bash
npm install
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Open the Frontend

Open the `frontend/index.html` file using VS Code Live Server.

### 4. Use the Website

Register an account, log in, browse products, add items to the cart, and place an order.

## Database

The project uses a MongoDB database named `coolstore`.

The database contains the following collections:

- Products
- Users
- Orders

## Reference Website

Daraz – https://www.daraz.pk/
