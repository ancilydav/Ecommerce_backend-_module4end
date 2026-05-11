import express from "express";

import { createOrder,getOrders,getSingleOrder,updateOrder,deleteOrder } from "../controllers/orderController.js";
import { protect,authorize } from "../middleware/authMiddleware.js";

const router = express.Router();
 router.post("/",protect,createOrder);
 router.get("/",protect,authorize("admin"),getOrders);
 router.get("/:id",protect,getSingleOrder);
 router.put("/:id",protect,authorize("admin"),updateOrder);
 router.delete("/:id",protect,authorize("admin"),deleteOrder);

 export default router;