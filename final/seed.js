require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");
const products = require("./data/products.json");

const ROLL_N = 43;
const P = (ROLL_N % 5) + 8; // 11 products

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");
    await Product.deleteMany({}); // makes it safe to run again
    await Product.syncIndexes(); // removes the old unique "id" index from Assignment 4
    await Product.insertMany(products.slice(0, P));
    console.log(`${P} products inserted`);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
