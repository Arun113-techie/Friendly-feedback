import mongoose from "mongoose"


const responseSchema = new mongoose.Schema({
    name : {type:String,required:true},
    email : {type : String,required:true},
    Id : {type : String,required:true},
    steppoints : {type:[Object],required:true},
    response : {type:[Number],required:true},
    facultySet : {type : [Object],required:true},
    question : {type:[String],required:true}
})

const responseModel = mongoose.model("response",responseSchema) || mongoose.models.response;

export {responseModel}