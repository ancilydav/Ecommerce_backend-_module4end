import productModel from "../models/product.js";

export const createProduct = async(req,res)=>{
    try{
        const{name,category,price,stock}=req.body;
        if(!name||!category||!price||!stock){
            return res.json({
                error:"some fields are empty"
            });
        }
        const product = await productModel.create({
            name,
            category,
            price,
            stock
        });
        res.json({
            message:"product created successfull",
            product
        });
    }catch(error){
        res.json({
            error:error.message
        });
    }
};

// get all products

export const getProducts = async(req,res)=>{
    try{
        const{category,search,sort}= req.query;
        const query = {};

        // filter 
        if(category){
            query.category = category;
        }
        //  search
       if(search){
        query.name={
            $regex:search,
            $options:"i"
        };
       }
       let products = productModel.find(query);
       if(sort){
        products= products.sort(sort);
       }
       const result = await products;
       res.json(result);
    }catch(error){
        res.json({
            error:error.message
        });
    }
};

// get single product

export const getSingleProduct =async(req,res)=>{
    try{
        const id = req.params.id;
        const product = await productModel.findById(id);

        if(!product){
            return res.json({
                error:"product not found"
            });
        }
        res.json(product);
    }catch(error){
        res.json({
            error:error.message
        });
    }
};

// update product
export const updateProduct = async (req,res)=>{
    try{
        const id = req.params.id;
        const updatedProduct = await productModel.findByIdAndUpdate(
            id,
            req.body,
            {new:true}
        );
        if(!updatedProduct){
            return res.json({
                error:"product not found"
            });
        }
        res.json({
            message:"product updated successfully",
            updatedProduct
        });
    }catch(error){
        res.json({
            error:error.message
        });
    }
};

// delete product

export const deleteProduct = async(req,res)=>{
    try{
        const id = req.params.id;
        const deleteProduct = await productModel.findByIdAndDelete(id);

        if(!deleteProduct){
            return res.json({
                error:"product not found"
            });
        }
        res.json({message:"product delete sucessfully"});
    }catch(error){
        res.json({
            error:error.message
        });
    }
};