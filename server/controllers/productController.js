import {v2 as cloudinary} from "cloudinary"
import Product from "../models/productModel.js";
export const addProduct=async(req,res)=>{
    try {
        let productData=JSON.parse(req.body.productData);
        let images=req.files;
        let imageURL=Promise.all(
            images.map(async (item)=>{
                let result=await cloudinary.uploader.upload(item.path,{resource_type:'image'})
                return result.secure_url
            })
        )
    
        await Product.create({...productData,image:imageURL})
        res.json({success:true,message:"Product Added"})
    } catch (error) {
        console.log(error.message)
        res.json({success:false,message:error.message})
    }

}
export const ProductList=async(req,res)=>{
    try {
        let products=Product.find({})
        res.json({success:true,products})
    } catch (error) {
        console.log(error.message)
        res.json({success:false,message:error.message})
    }

}
export const ProductById=async(req,res)=>{
    try {
        const {id}=req.body
        const product=Product.findById({id})
        res.json({success:true,product})
    } catch (error) {
        console.log(error.message)
        res.json({success:false,message:error.message})
    }
}
export const ChangeStock=async(req,res)=>{
    try {
        const {id,inStock}=req.body
        const product=Product.findByIdAndUpdate(id,{inStock})
        res.json({success:true,message:"Stock Updated"})
    } catch (error) {
        console.log(error.message)
        res.json({success:false,message:error.message})
    }
}