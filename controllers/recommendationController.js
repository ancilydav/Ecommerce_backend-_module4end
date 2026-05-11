import product from "../models/product.js";

export const getRecommendations =
async(req,res)=>{
    try{
        const product = await product.findById(
            req.params.id
        );
        const recommendations = await product.find({
            category:product.category,
            _id:{$ne:product._id}
        }).limit(5);
        res.status(200).json(
            recommendations
        );
    }catch (error){
        res.status(500).json({
            message:error.message
        });
    }
};