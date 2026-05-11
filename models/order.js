import mongoose from "mongoose";
const orderSchema = new mongoose.Schema(
    {
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        },
        products:[
            {
            product:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"product"
            },
            quantity:{
                type:Number,
                required:true
            }
            }],
            totalAmount:{
                type:Number,
                required:true
            },
            status:{
                type:String,
                enum:[
                    "pending","shipped","delivered"
                ],
                default:"pending"
            }
        });

        export default mongoose.model("order",orderSchema);