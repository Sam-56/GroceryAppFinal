import User from "../models/userModel.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
export const register=async (req,res)=>{
    try {
        const {name,email,password}=req.body;
        if(!name||!email||!password) return res.json({success:false, message:'Missing Details'})
        const existingUser=await User.findOne({email})
        if(existingUser) return res.json({success:false,message:'User already exists'})
        const hashedPassword=await bcrypt.hash(password,10);
        const user=User.create({name,email,password:hashedPassword})
        const token=jwt.sign({id:user._id},process.env.SECRET)
        res.cookie('token',token,{
            httpOnly:true, //prevects JS to access cookie
            secure:process.env.NODE_URL==='production',
            sameSite:process.env.NODE_URL===production?'none':'strict', //CSRF protection
        })

        return res.json({success:true,user:{email:user.email , name:user.name}})
    } catch (error) {
        return res.json({success:false, message:error.message})
    }
}

export const login=async(req,res)=>{
    try {
        const {email,password}=req.body;
        const user=User.findOne({email});
        if(!user)
            return res.json({success:false, message:"Invalid email or password"});
        const confPassword=await bcrypt.compare(password,user.password);
        if(!confPassword)
            return res.json({success:false,message:"Invalid email or password"});
        const token =jwt.sign({id:user._id},process.env.SECRET);
        res.cookie('token',token,()=>{
            httpOnly:true;
            secure:process.env.NODE_URL==='production';
            sameSite:process.env.NODE_UR==='production'?'none':'strict';
        })
        res.json({success:true, user:{email:user.email,name:user.name }})  
    } catch (error) {
        res.json({success:false,message:error.message})
    }

}

export const isAuth=async(req,res)=>{
    try {
        const {userid}=req.body;
        const user=User.findById({userid}).select("-password");
        res.json({success:true,user})
    } catch (error) {
        console.log(error.message);
        res.json({success:false,message:error.message})
    }
}

export const logout=async(req,res)=>{
    try {
        res.clearCookie('token',{
            httpOnly:true,
            secure:process.env.NODE_URL==='production',
            sameSite:process.env.NODE_URL==='production'?'none':'strict'
        })
        res.json({success:true,message:"Logged out successfully"})
    } catch (error) {
        console.log(error.message)
        res.json({success:false,message:error.message})
    }
}