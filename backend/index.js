import express from "express"
import cors from "cors"
import connectDB from "./db.js";
import { loginRouter} from "./Routers/LoginRouter.js";
import dotenv from "dotenv";
import { questionRouter } from "./Routers/QuestionRouter.js";
import { responseRouter } from "./Routers/ResponseRouter.js";

dotenv.config();
 
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json())
app.use(cors());

app.use("/images",express.static("uploads"))

app.get("/",(req,res)=>{
    res.send("Server working");
})

app.use("/api",loginRouter);
app.use("/api",questionRouter);
app.use("/api",responseRouter);

connectDB();

app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
})

