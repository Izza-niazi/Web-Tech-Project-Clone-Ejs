const express = require("express");
const Product = require("../../models/Product");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadDir = path.join(__dirname, "../../public/images/uploaded");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const deleteImage = (imageName) => {
  if (!imageName) return;
  const imagePath = path.join(uploadDir, imageName);
  if (fs.existsSync(imagePath)) {
    fs.unlinkSync(imagePath);
  }
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const cleanName = file.originalname.replace(/[^a-zA-Z0-9.-]/g, "_");
    cb(null, Date.now() + "-" + cleanName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    file.mimetype.startsWith("image/")
      ? cb(null, true)
      : cb(new Error("Only image files are allowed"), false);
  }
});

const handleMulterError = (err, req, res, next) => {
  if (!err) return next();
  const message = err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE"
    ? "File too large. Maximum size is 5MB"
    : err.message || "Upload error";
  req.flash("danger", message);
  res.redirect(req.originalUrl.split("?")[0]);
};

router.get("/products/create", (req, res) => {
  res.render("super-admin/products/create");
});

router.post("/products/create", upload.single("image"), handleMulterError, async (req, res) => {
  try {
    const { name, price, color, department, description } = req.body;
    await new Product({
      name,
      price: Number(price),
      color,
      department,
      description,
      image: req.file?.filename || null,
    }).save();
    req.flash("success", "Product created successfully");
    res.redirect("/super-admin/products");
  } catch (err) {
    req.flash("danger", err.message || "Failed to create product");
    res.redirect("/super-admin/products/create");
  }
});

router.get("/products", async (req, res) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = 10;
    const skip = (page - 1) * limit;

    const [products, totalProducts] = await Promise.all([
      Product.find({}).skip(skip).limit(limit),
      Product.countDocuments({})
    ]);

    res.render("super-admin/products/list", {
      products,
      page,
      totalPages: Math.ceil(totalProducts / limit),
      totalProducts,
    });
  } catch (err) {
    res.status(500).send("Internal Server Error");
  }
});

router.get("/products/edit/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).send("Product not found");
    res.render("super-admin/products/edit", { product });
  } catch (err) {
    res.status(500).send("Internal Server Error");
  }
});

router.post("/products/edit/:id", upload.single("image"), handleMulterError, async (req, res) => {
  try {
    const { name, price, color, department, description } = req.body;
    const updateData = {
      name,
      price: Number(price),
      color,
      department,
      description
    };

    if (req.file) {
      const product = await Product.findById(req.params.id);
      deleteImage(product?.image);
      updateData.image = req.file.filename;
    }

    await Product.findByIdAndUpdate(req.params.id, updateData);
    req.flash("success", "Product updated successfully");
    res.redirect("/super-admin/products");
  } catch (err) {
    req.flash("danger", err.message || "Failed to update product");
    res.redirect(`/super-admin/products/edit/${req.params.id}`);
  }
});

router.get("/products/delete/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    deleteImage(product?.image);
    await Product.findByIdAndDelete(req.params.id);
    req.flash("success", "Product deleted successfully");
  } catch (err) {
    req.flash("danger", "Failed to delete product");
  }
  res.redirect("/super-admin/products");
});

module.exports = router;
