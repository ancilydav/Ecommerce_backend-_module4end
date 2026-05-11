import User from "../models/user.js";
import Product from "../models/product.js";
import Order from "../models/order.js";

export const getAnalytics = async (req,res)=>{
    try{
        const totalUsers = await User.countDocuments();
        const totalProducts = await Product.countDocuments();
        const totalOrders = await Order.countDocuments();
        const orders = await Order.find();

        const totalsales = orders.reduce(
            (sum,order)=>sum+order.totalAmount,0
        );
        res.status(200).json({
            totalUsers,
            totalProducts,
            totalOrders,
            totalsales
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};