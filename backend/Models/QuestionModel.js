import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
    username : {type:String,required:true},
    facultyList : {type:[Object],required:true},
    questions : {type:Array,required:true}
})

const questionModel = mongoose.model("question",questionSchema) || mongoose.models.question;
export {questionModel}