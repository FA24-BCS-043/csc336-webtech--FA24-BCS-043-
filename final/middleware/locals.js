// Makes the cart count and flash messages available to every view
module.exports = (req, res, next) => {
  res.locals.cartCount = (req.session.cart || []).reduce((sum, i) => sum + i.qty, 0);

  // A form submission redirects, so leave its messages for the next page
  res.locals.flash =
    req.method === "GET"
      ? { success: req.flash("success"), error: req.flash("error") }
      : { success: [], error: [] };
  next();
};
