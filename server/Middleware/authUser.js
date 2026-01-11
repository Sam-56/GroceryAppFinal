import jwt from "jsonwebtoken"

const authUser=async(req,res,next)=>{
    try {
        const {token}=req.cookies;
        if(!token)
            return res.json({success:false,message:"Not Authorized"})
        const tokenDecode=jwt.verify(token,process.env.SECRET);
        if(tokenDecode.id)
            req.body.userid=tokenDecode.id;
        else res.json({success:false,message:"Not Authorized"})
    } catch (error) {
        res.json({success:false,message:error.message})
    }
}

export default authUser