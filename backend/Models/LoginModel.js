import mongoose from "mongoose";

const loginSchema = new mongoose.Schema({
    email:{type:String,required:true},
    username:{type:String,required:true},
    password:{type:String,required:true}
    
    
})

const loginModel = mongoose.model("login",loginSchema) || mongoose.models.login

export {loginModel}