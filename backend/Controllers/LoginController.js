import { loginModel } from "../Models/LoginModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const createToken = (id) => {
   return jwt.sign({id},process.env.JWT_SECRET_KEY);

}
const register = async(req,res) => {
    try{
        const {email,username,password} = req.body;
        const exists = await loginModel.findOne({username:username});
        if(exists){
           return res.json({success:false,message:"User already exists"});
        }
        if(password.length<8){
           return res.json({success:false,message:"Password should contain atleast 8 characters"})
        }
        const hashedPassword = await bcrypt.hash(password,10);
        const newUser = new loginModel({
            email : email,
            username : username,
            password : hashedPassword
        })
        const user = await newUser.save();
        const token = createToken(user._id);
        res.json({success:true,token})
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:"Error"})
    }
    
}

const Login = async(req,res) => {
    try {
        const {username,password} = req.body;
        const user = await loginModel.findOne({username:username});
        if(!user){
                return res.json({success:false,message:"User Not found"});
        }
        const match = await bcrypt.compare(password,user.password);
        if(!match){
            return res.json({success:false,message:"Invalid Credentials"});
        }
        const token = createToken(user._id);
        res.json({success:true,token});
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:"Error"});
    }

}


export {register,Login};