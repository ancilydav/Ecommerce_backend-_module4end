import Order from "../models/order.js";

export const createOrder = async(req,res)=>{
    try{
        const {totalAmount, products} = req.body;
        if (!totalAmount || !products) {
            return res.status(400).json({
                message: "totalAmount and products are required"
            });
        }
        const order = await Order.create({
            ...req.body,
            user:req.user.id
        });
        res.status(201).json(order);
     }catch(error){
        res.status(500).json({
            message:error.message
        });
     }
};

// Get order

export const getOrders = async(req,res)=>{
    try{
        const orders = await Order.find()
        .populate("user","name email")
        .populate("products.product");
        res.status(200).json(orders);
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};
 
// get Single order

    export const getSingleOrder = async (req,res)=>{
        try{
            const order = await Order.findById(
                req.params.id
            ).populate("Products.product");
            res.status(200).json(order);
        }catch(error){
            res.status(500).json({
                message:error.mesage
            });
        }
    };

    // update Order
    export const updateOrder = async (req,res)=>{
        try{
            const order = await Order.findByIdAndUpdate(
                req.params.id,
                req.body,
                {new:true}
            );
            res.status(200).json(order);
        }catch(error){
            res.status(500).json({
                messsage:error.messsage
            });
        }
    };
    // delete Order

    export const deleteOrder = async (req,res)=>{
        try{
            await Order.findByIdAndDelete(
                req.params.id
            );
            res.status(200).json({
                message:"order deleted"
            });
        }catch(error){
            res.status(500).json({
                message:error.message
            });
        }
    };