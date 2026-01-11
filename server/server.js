import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
import connectdb from "./configs/db.js"
import dotenv from "dotenv"
import userRouter from "./routes/userRouter.js"
import sellerRouter from "./routes/sellerRouter.js"
import connectCloudinary from "./configs/cloudinary.js"
import productRouter from "./routes/productRouter.js"
import cartRouter from "./routes/cartRouter.js"
import addressRouter from "./routes/addressRouter.js"
import orderRouter from "./routes/orderRouter.js"
dotenv.config()
const app=express()
const port =process.env.PORT || 4000

await connectdb()
await connectCloudinary()

const allowedUrl=['http://localhost:5173']

app.use(express.json())
app.use(cookieParser())
app.use(cors({origin:allowedUrl,credentials:true}))

app.get('/',(req,res)=>res.send("API is working"))
app.use('/api/user',userRouter)
app.use('/api/seller',sellerRouter)
app.use('/api/product',productRouter)
app.use('api/cart',cartRouter)
app.use('/api/address',addressRouter)
app.use('/api/order',orderRouter)

app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`)
})