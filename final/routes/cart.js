const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { Q } = require("../config");

const router = express.Router();

const goBack = (req, res) => res.redirect(req.get("Referrer") || "/");
const notFound = (res) =>
  res.status(404).render("error", { title: "Not found", message: "Product not found" });

router.post("/add/:id", async (req, res) => {
  const { id } = req.params;
  const product = mongoose.isValidObjectId(id) ? await Product.findById(id) : null;
  if (!product) return notFound(res);

  const qty = Number(req.body?.qty ?? 1);
  const cart = req.session.cart || [];
  const item = cart.find((i) => i.productId === product.id);
  const newQty = (item ? item.qty : 0) + qty;
  const limit = Math.min(Q, product.stock);

  if (product.stock < 1) {
    req.flash("error", `${product.name} is out of stock`);
  } else if (!Number.isInteger(qty) || qty < 1) {
    req.flash("error", "Quantity must be a whole number of at least 1");
  } else if (newQty > limit) {
    req.flash("error", `You can have at most ${limit} of ${product.name} in your cart`);
  } else {
    if (item) item.qty = newQty;
    else cart.push({ productId: product.id, qty });
    req.session.cart = cart;
    req.flash("success", `${product.name} added to cart`);
  }
  goBack(req, res);
});

module.exports = router;
