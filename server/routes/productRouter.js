import express from "express"
import {upload} from "../configs/multer.js"
import authSeller from "../Middleware/authSeller.js"
import { addProduct, ChangeStock, ProductById, ProductList } from "../controllers/productController.js"
const productRouter=express.Router()

productRouter.post('/add',upload.array(["images"]),authSeller,addProduct)
productRouter.get('/list',ProductList)
productRouter.get('/id',ProductById)
productRouter.post('change',ChangeStock)

export default productRouter