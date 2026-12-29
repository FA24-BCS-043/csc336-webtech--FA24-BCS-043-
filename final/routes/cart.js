const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { Q, T, SHIPPING } = require("../config");

const router = express.Router();

const goBack = (req, res) => res.redirect(req.get("Referrer") || "/");
const notFound = (res) =>
  res.status(404).render("error", { title: "Not found", message: "Product not found" });

router.get("/", async (req, res) => {
  const cart = req.session.cart || [];
  const products = await Product.find({ _id: { $in: cart.map((i) => i.productId) } });

  // Drop items whose product was deleted from the database
  const existing = cart.filter((i) => products.some((p) => p.id === i.productId));
  if (existing.length < cart.length) {
    req.session.cart = existing;
    req.flash("error", "A product in your cart is no longer available and was removed");
    return res.redirect("/cart");
  }

  const items = cart
    .map((i) => ({ product: products.find((p) => p.id === i.productId), qty: i.qty }))
    .map((i) => ({ ...i, lineTotal: i.product.price * i.qty }));

  const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
  const shipping = subtotal >= T ? 0 : SHIPPING;

  res.render("cart", {
    title: "Shopping Cart",
    items,
    subtotal,
    shipping,
    total: subtotal + shipping,
    remaining: T - subtotal,
  });
});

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

router.post("/update/:id", async (req, res) => {
  const { id } = req.params;
  const cart = req.session.cart || [];
  const item = cart.find((i) => i.productId === id);
  if (!item) return res.redirect("/cart");

  const product = await Product.findById(id);
  const qty = Number(req.body?.qty);

  if (!product) {
    req.session.cart = cart.filter((i) => i.productId !== id);
    req.flash("error", "That product is no longer available and was removed");
  } else if (!Number.isInteger(qty)) {
    req.flash("error", "Quantity must be a whole number");
  } else if (qty <= 0) {
    req.session.cart = cart.filter((i) => i.productId !== id);
    req.flash("success", `${product.name} removed from cart`);
  } else if (qty > Math.min(Q, product.stock)) {
    req.flash("error", `You can have at most ${Math.min(Q, product.stock)} of ${product.name} in your cart`);
  } else {
    item.qty = qty;
    req.flash("success", `${product.name} quantity updated`);
  }
  res.redirect("/cart");
});

router.post("/remove/:id", (req, res) => {
  req.session.cart = (req.session.cart || []).filter((i) => i.productId !== req.params.id);
  req.flash("success", "Item removed from cart");
  res.redirect("/cart");
});

router.post("/clear", (req, res) => {
  req.session.cart = [];
  req.flash("success", "Cart cleared");
  res.redirect("/cart");
});

module.exports = router;
