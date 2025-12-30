import mongoose from "mongoose";

const connectDB = async() => {
    mongoose.connect("mongodb+srv://muthumaheswaranmm_db_user:WtB5Uc2xZSc5BADE@cluster0.lbg1cig.mongodb.net/feedback")
    console.log("Database Connected Successfully");
}

export default connectDB