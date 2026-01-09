import express from "express"
import mongoose from "mongoose"
import userRouter from "./Routes/userRouter.js";
import jwt from "jsonwebtoken"
import productRouter from "./Routes/productRouter.js";

const  mongoURI = "mongodb+srv://admin:1234@cluster0.b5xyryv.mongodb.net/?appName=Cluster0"

mongoose.connect(mongoURI).then(
    ()=>{
        console.log("connected to the mongoDB cluster");
        
    }
)



let app =  express()

app.use(express.json())

app.use(
    (req,res,next)=>{        
        
        const authorizationHeader = req.header("Authorization")

        if(authorizationHeader != null){
            const token = authorizationHeader.replace("Bearer ", "")
        
            jwt.verify(token, "emosh69@69",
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


app.use("/users", userRouter)
app.use("/product", productRouter)



app.listen(3000,()=>{
    console.log("server running on  port 3000");
    
})