import express from "express"
import mongoose from "mongoose"
import userRouter from "./Routes/userRouter.js";
import jwt from "jsonwebtoken"
import productRouter from "./Routes/productRouter.js";
import cors from "cors"
import dotenv from "dotenv";

dotenv.config()

const  mongoURI = process.env.MONGO_URL

mongoose.connect(mongoURI).then(
    ()=>{
        console.log("connected to the mongoDB cluster");
        
    }
)



let app =  express()
app.use(cors())

app.use(express.json())

app.use(
    (req,res,next)=>{        
        
        const authorizationHeader = req.header("Authorization")

        if(authorizationHeader != null){
            const token = authorizationHeader.replace("Bearer ", "")
        
            jwt.verify(token, process.env.JWT_SECRET,
                (error,content)=>{
                    if(content == null){
                        console.log("invalid token");
                        res.status(401).json({
                            message : "invalid token"
                        })
                        
                    }else{
                        
                        req.user = content
                        next()

                    }
                }
            )
            
        }else{
            next()
        }
      
        
        
        
    }
)


app.use("/api/users", userRouter)
app.use("/api/product", productRouter)



app.listen(3000,()=>{
    console.log("server running on  port 3000");
    
})