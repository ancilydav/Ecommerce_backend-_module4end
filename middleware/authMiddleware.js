import jwt from "jsonwebtoken";

export const protect =(req,res,next)=>{
    try{

        let token;
        if (req.headers.authorization) {
            token = req.headers.authorization.split(" ")[1];            }
        if (!token) {
            return res.status(401).json({
                error: "you are not authenticated"
            });
        }
const decoded = jwt.verify(
    token,
    process.env.JWT_SECRET
);
req.user = decoded;
next();
    }catch(error){
       return res.status(401).json({
            error:"invalid token"
        });
    }
};

// Authorize

export const authorize =(...roles)=>{
    return(req,res,next)=>{
        if(!roles.includes(req.user.role)){
            return res.status(403).json({
                error:"access denied"
            });
        }
        next();
    };
};

