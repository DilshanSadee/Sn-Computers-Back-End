import User from "../Models/user.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";

export async function getUsers(req,res){

    

    if(req.user == null){
        res.json({
            message : "cannot find user.try again"
            
        })
        return;
    }
        
    User.find().then(
        (users)=>{
            res.json(users)
        }
    )
    
    
}
//Add Feedback COmment
export async function createUser (req,res){

    try {
         const data = req.body

        const hashedPassword = bcrypt.hashSync(data.password, 10)

 const user = new User(
       { email : data.email,
        firstName : data.firstName,
        lastName : data.lastName,
        password : hashedPassword,
        role : data.role

    }
    )
user.save()
        
            res.status(201).json({
                massage : "user saved completed"
            })
        
    
        
    } catch (error) {
          res.status(500).json({
            message : " user created failed"
        })
    }
   

} 

export function loginUser(req,res){
    const email = req.body.email
    const password = req.body.password

    User.find({email : email}).then(
        (users)=>{
            if(users[0] == null){
                res.status(404).json({
                    message : "user not found"
                })
            }else {

                const user = users[0]

                const isPasswordCorrect = bcrypt.compareSync(password, user.password)

                if(isPasswordCorrect){
                    const payload = {
                       email : user.email,
                       firstName : user.firstName,
                       lastName : user.lastName,
                       role : user.role,
                       isEmailVerified : user.isEmailVerified,
                       image : user.image
                    }
                    const token = jwt.sign(payload, process.env.JWT_SECRET,{
                        expiresIn: "300h"
                    })
                    res.json({
                        message : "login succesfull",
                        token : token,
                        role : user.role
                    })
                }else if( !isPasswordCorrect){
                    res.status(401).json({
                        message : "invalid email or password "
                    })
                }
                
               else(
                   res.status(401).json({
                    message : "invalid login"
                   })
                    
                )

            }
        }
        
    )

}
export function isAdmin(req){
    if (req.user == null){
        return false
    }if(req.user.role != "admin"){
        
        return false
    }

    return true
}