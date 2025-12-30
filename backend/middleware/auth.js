import jwt from "jsonwebtoken";

const auth = async(req,res,next) => {
    try{
        const {token} = req.headers;
        if(!token){
            return res.json({success:false,message:"Token not found"});
        }
        const token_decode = jwt.verify(token,process.env.JWT_SECRET_KEY);
        req.userId = token_decode.id;
        next();
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:"Error"});
    }

}

export {auth};