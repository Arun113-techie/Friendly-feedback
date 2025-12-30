import { loginModel } from "../Models/LoginModel.js";
import { questionModel } from "../Models/QuestionModel.js";

const addQuestion = async(req,res) => {
   try {
    const {questions,facultyList} = req.body;
    const file = req.files;
    const parsed_Faculty = JSON.parse(facultyList);
    const parsed_question = JSON.parse(questions);
    const id = req.userId;

    const user = await loginModel.findById(id);
    const username = user.username;


    const Faculty_set = parsed_Faculty.map((item,index)=>(
        {...item,image:file[index]?.filename}
    )
        
    );

    const question = new questionModel({
        username : username,
        questions : parsed_question,
        facultyList : Faculty_set,

    })
    await question.save();
    res.json({success:true,message:"Question Uploaded"});
}
    catch(error){
        console.log(error);
        res.json({success:false,message:"Error"});
    }
}

const fetchQuestion = async(req,res) => {
    try{
        const userId = req.userId;
        const user = await loginModel.findById(userId);
        const username = user.username;
        const questions = await questionModel.find({username});
        if(!questions){
            return res.json({success:false,message:"You doesn't create any question still"});
        }
        res.json({success:true,questions});
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}
const deleteQuestion = async(req,res) => {
    try{
        const {id} = req.body;
        await questionModel.findByIdAndDelete(id);
        res.json({success:true,message:"Question Deleted"});
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:"Error"});
    }
}
const singleQuestion = async(req,res) => {
    try{
        const {id} = req.body;
        const singleQuestion = await questionModel.findById(id);
        res.json({success:true,singleQuestion});
    }
    catch(error){
        console.log(error)
        res.json({success:false,message:"Error"});
    }
}
export {addQuestion,fetchQuestion,deleteQuestion,singleQuestion}