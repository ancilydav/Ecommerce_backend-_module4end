import express from "express";

import { createProduct,getProducts,getSingleProduct,updateProduct,deleteProduct } from "../controllers/productController.js";
import {protect,authorize} from "../middleware/authMiddleware.js";

const router = express.Router();
router.post("/",protect,authorize("admin"),createProduct);
router.get("/",getProducts);
router.get("/:id",getSingleProduct);
router.put("/:id",protect,authorize("admin"),updateProduct);
router.delete("/:id",protect,authorize("admin"),deleteProduct);

export default router;