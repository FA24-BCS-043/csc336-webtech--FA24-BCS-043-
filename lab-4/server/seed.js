const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 3499,
    image: "headphones.jpg",
    category: "Electronics",
    description: "Wireless Bluetooth headphones",
  },
  {
    id: 2,
    name: "Gaming Mouse",
    price: 1599,
    image: "mouse.jpg",
    category: "Electronics",
    description: "High precision gaming mouse",
  },
  {
    id: 3,
    name: "Mechanical Keyboard",
    price: 4500,
    image: "keyboard.jpg",
    category: "Electronics",
    description: "Mechanical RGB keyboard",
  },
  {
    id: 4,
    name: "Smart Watch",
    price: 5999,
    image: "watch.jpg",
    category: "Wearables",
    description: "Smart watch with fitness features",
  },
  {
    id: 5,
    name: "USB Speaker",
    price: 2200,
    image: "speaker.jpg",
    category: "Audio",
    description: "Portable USB speaker",
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    await Product.insertMany(products);

    console.log("5 products inserted successfully");
  } catch (error) {
    console.log(error);
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
