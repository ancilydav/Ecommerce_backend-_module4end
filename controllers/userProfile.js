import User from "../models/user.js";

// Get profile
export const getProfile = async(req,res)=>{
    try{
        const id = req.user.id;
        const user = await User.findById(id);

        if(!user){
            return res.json({
                error:"User not found"
            });
        }
        user.password = undefined;
        res.json(user);
    }catch(error){
        res.json({
          error:error.message  
        });
    }
};

// Update Profile
export const updateProfile = async(req,res)=>{
    try{
        const id = req.user.id;
        const updatedUser=await User.findByIdAndUpdate(
            id,
            req.body,
            {new:true}
        );
        if(!updatedUser){
            return res.json({
                error:"User not found"
            });
        }
        updatedUser.password = undefined;
        res.json({
            message:"profile updated",
            updatedUser
        });
    }catch(error){
        res.json({
            error:error.message
        });
    }
};

// get all users

export const getAllUsers = async(req,res)=>{
    try{
        const users =await User.find();
        const allUsers =users.map((user)=>{
            user.password=undefined;
            return user;
        });
        res.json(allUsers);
    }catch(error){
        res.json({
            error:error.message
        });
    }
};

// delete user
export const deleteUser = async (req,res)=>{
    try{
        const id = req.params.id;
        const deleteUser = await User.findByIdAndDelete(id);
        if(!deleteUser){
            return res.json({
                error:"User not found"
            });
        }
        res.json({
            message:"User deleted sucessfully"
        });
    }catch(error){
        res.json({
            error:error.message
        });
    }

};