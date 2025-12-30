import { responseModel } from "../Models/ResponseModel.js";
import { questionModel } from "../Models/QuestionModel.js";


const getResponse = async(req,res) => {
    try{
        const {name,email,added,id,container,facultySet} = req.body;
        const required_question = await questionModel.findById(id);
        const question = required_question.questions;
        if(required_question){
            const result = new responseModel({
                name:name,
                email:email,
                response:added,
                Id:id,
                steppoints:container,
                facultySet:facultySet,
                question:question
            })
            await result.save();
            res.json({success:true,message:"Response saved"});
        }
    
        else{
            res.json({success:false,message:"Question not found"});
        }
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:"Error"});
    }

}

const getResults = async(req,res) => {
    try{
        const Id = req.body.id ;
        const results = await responseModel.find({Id});
        res.json({success:true,results});
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:"Error"});
    }
}

export {getResponse,getResults}