import jwt from "jsonwebtoken"

export const sellerLogin=async(req,res)=>{
    try {
        const {email,password}=req.body
        console.log("Email from body:", email);
        console.log("Password from body:", password);
        console.log("Env email:", process.env.SELLER_EMAIL);
        console.log("Env password:", process.env.SELLER_PASSWORD);

        if(email === process.env.SELLER_EMAIL
 && password===process.env.SELLER_PASSWORD){
            const token=jwt.sign({email},process.env.SECRET,{expiresIn:"7d"})
           res.cookie('sellerToken', token, {
                httpOnly: true,
                secure: process.env.NODE_URL === 'production',
                sameSite: process.env.NODE_URL === 'production' ? 'none' : 'strict',
                maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            });

            res.json({success:true,message:"Seller Logged in"})
        }
        else{
            res.json({success:false,message:"Incorrect credentials"})
        }
    } catch (error) {
        console.log(error.message);
        res.json({success:false,message:error.message})
    }
}

export const isAuth=async(req,res)=>{
    try {
        res.json({success:true})
    } catch (error) {
        console.log(error.message)
        res.json({success:false,message:error.message})
    }
}

export const sellerLogout=(req,res)=>{
    try {
        res.clearCookie('sellerToken',()=>{
            httpOnly:true;
            secure:process.env.NODE_URL==='production';
            sameSite:process.env.NODE_URL==='production'?'none':'strict'
        })
        res.json({success:true,message:"Logged out"})
    } catch (error) {
        console.log(error.message);
        res.json({success:false,message:error.message})
    }
}