const express = require("express");
const router = express.Router();
const {
  getProducts,
  getProduct,
  postProduct,
  putProduct,
  deletedProduct,
} = require("../controller/product.controller.js");

router.get("/", getProducts);
router.get("/:id", getProduct);
router.post("/", postProduct);
router.put("/:id", putProduct);
router.delete("/:id", deletedProduct);

module.exports = router;
