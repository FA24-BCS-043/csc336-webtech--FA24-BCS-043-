const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const Product = require("./models/Product");

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const filePath = path.join(__dirname, "../frontend/products.json");

    const products = JSON.parse(fs.readFileSync(filePath, "utf8"));

    await Product.deleteMany({});
    await Product.insertMany(products);

    console.log(`${products.length} products inserted successfully!`);
  } catch (error) {
    console.error("Seeding error:", error);
  } finally {
    await mongoose.disconnect();
  }
}

seedProducts();
