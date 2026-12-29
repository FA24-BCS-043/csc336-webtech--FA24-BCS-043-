require("dotenv").config();
const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const session = require("express-session");
const flash = require("connect-flash");
const shopRoutes = require("./routes/shop");
const cartRoutes = require("./routes/cart");
const setLocals = require("./middleware/locals");
const requestLogger = require("./middleware/requestLogger");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(requestLogger);
app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: false }));
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax", maxAge: 60 * 60 * 1000 },
  })
);
app.use(flash());

// Defaults so the header can always render
app.locals.flash = { success: [], error: [] };
app.locals.cartCount = 0;
app.use(setLocals);

app.use("/", shopRoutes);
app.use("/cart", cartRoutes);

// Unknown URLs
app.use((req, res) => {
  res.status(404).render("error", { title: "Not found", message: "Page not found" });
});

// Error handler: four parameters, registered last
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render("error", { title: "Error", message: "Something went wrong" });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((error) => {
    console.error("Could not connect to MongoDB. Check MONGO_URI in .env:", error.message);
    process.exit(1);
  });
