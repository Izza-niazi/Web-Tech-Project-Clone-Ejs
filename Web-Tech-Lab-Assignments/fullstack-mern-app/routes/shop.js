const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

const PAGE_LIMIT = 10;

router.get("/cart", async (req, res) => {
  const cart = req.cookies.cart || [];
  const products = await Product.find({ _id: { $in: cart } });
  const total = products.reduce((sum, p) => sum + Number(p.price), 0);
  res.render("site/cart", { products, total });
});

router.get("/add-cart/:id", (req, res) => {
  const cart = [...(req.cookies.cart || []), req.params.id];
  res.cookie("cart", cart);
  req.flash("success", "Product Added To Cart");
  res.redirect("/");
});

router.get("/remove-cart/:id", (req, res) => {
  const cart = (req.cookies.cart || []).filter(id => id !== req.params.id);
  res.cookie("cart", cart);
  req.flash("success", "Product removed from cart");
  res.redirect("/cart");
});

router.get("/", async (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const skip = (page - 1) * PAGE_LIMIT;
  const filter = req.query.category ? { department: req.query.category } : {};

  const [products, totalProducts] = await Promise.all([
    Product.find(filter).skip(skip).limit(PAGE_LIMIT),
    Product.countDocuments(filter)
  ]);

  res.render("site/homepage", {
    pagetitle: "Products",
    products,
    page,
    totalPages: Math.ceil(totalProducts / PAGE_LIMIT),
    totalProducts,
    category: req.query.category || "",
  });
});

module.exports = router;
