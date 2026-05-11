import express from "express";
import { getProfile,updateProfile,getAllUsers,deleteUser } from "../controllers/userProfile.js";
import { protect,authorize } from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/profile",protect,getProfile);
router.put("/profile",protect,updateProfile);
router.get("/users",protect,authorize("admin"),getAllUsers);
router.delete("/users/:id",protect,authorize("admin"),deleteUser);

export default router;

