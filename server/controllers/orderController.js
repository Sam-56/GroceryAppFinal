import Order from "../models/orderModel.js"
import Product from "../models/productModel.js"


export const placeOrderCOD=async(req,res)=>{
   try {
        const {userId,address,items}=req.body
        if(!address || items.length===0){
            return res.json({success:false,message:"Invalid Data"})
        }
        let amount=await items.reduce(async(acc,item)=>{
            let product=await Product.findById(item.product)
            return (await acc)+product.offerPrice*item.quantity
        },0)

        amount+=Math.floor(amount * 0.02)

        await Order.create({
            userId,
            items,
            amount,
            address,
            paymentType:"COD"
        })
        res.json({success:true,message:"Order Places Successfully"})
    } 
   catch (error) {
        console.log(error.message)
        res.json({success:true,message:error.message})
   }
}

export const getUserOrders=async(req,res)=>{
    try {
        const {userId}=req.body
        const orders=await Order.find({
            userId,
            $or:[{paymentType:"COD"},{isPaid:true}]
        }).populate("items.product address").sort({createdAt:-1})
    } catch (error) {
        console.log(error.message)
        res.json({success:true,message:error.message})
    }
}

export const getAllOrders=async(req,res)=>{
    try {
        const orders=await Order.find({
            $or:[{paymentType:"COD"},{isPaid:true}]
        }).populate("items.product address").sort({createdAt:-1})
    } catch (error) {
        console.log(error.message)
        res.json({success:true,message:error.message})
    }
}