const express = require("express");
const data = require("../data/products.json");

const router = express.Router();
// Temporary data source until Task 3 reads from MongoDB
const products = data.map((product, i) => ({ ...product, _id: i + 1 }));

router.get("/", (req, res) => {
  res.render("index", { title: "Home", products });
});

router.get("/products/:id", (req, res) => {
  const product = products.find((p) => String(p._id) === req.params.id);
  if (!product) return res.status(404).send("Product not found");
  res.render("product", { title: product.name, product });
});

module.exports = router;
