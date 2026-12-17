const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const Product = require("../models/Product");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, async (req, res) => {
  try {
    const { items, deliveryDetails } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    if (
      !deliveryDetails ||
      !deliveryDetails.name ||
      !deliveryDetails.email ||
      !deliveryDetails.phone ||
      !deliveryDetails.address
    ) {
      return res.status(400).json({
        message: "Complete delivery details are required",
      });
    }

    let total = 0;
    const validatedItems = [];

    for (const item of items) {
      const product = await Product.findOne({
        id: Number(item.productId),
      });

      const quantity = Number(item.quantity);

      if (!product || !Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          message: "Invalid product or quantity",
        });
      }

      total += product.price * quantity;

      validatedItems.push({
        productId: product.id,
        quantity,
      });
    }

    const order = await Order.create({
      user: req.userId,
      items: validatedItems,
      deliveryDetails,
      total,
    });

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    console.error("Order error:", error);
    res.status(500).json({
      message: "Could not place order",
    });
  }
});

module.exports = router;
