
const express = require("express");
const router = express.Router();

const {
    getProducts,
    getProductById,
    createProduct
} = require("../controllers/productController");

const protect = require("../middleware/authMiddleware");

// GET ALL PRODUCTS
router.get("/", getProducts);

// GET PRODUCT BY ID
router.get("/:id", getProductById);

// ADD NEW PRODUCT
router.post("/", protect, createProduct);

module.exports = router;