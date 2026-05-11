import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/dbConnection.js";
import authRoutes from "./routes/authenticationRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import userProfileRoutes from "./routes/userProfileRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import recommendationRoutes from "./routes/recommendationRoutes.js"

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth",authRoutes);
app.use("/api/products",productRoutes);
app.use("/api/orders",orderRoutes);
app.use("/api/user",userProfileRoutes);
app.use("/api/analytics",analyticsRoutes);
app.use("/api/recommendations",recommendationRoutes);

app.get("/",(req,res)=>{
    res.send("server running...");
});

const PORT = process.env.PORT||5001;

app.listen(PORT,()=>{
    console.log(`server running on ${PORT}`);
});

connectDB();