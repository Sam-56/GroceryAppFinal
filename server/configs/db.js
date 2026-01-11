import mongoose from "mongoose";

const connectdb=async()=>{
    try {
        mongoose.connection.on('connected',()=>console.log("DB connected"))
        await mongoose.connect(`${process.env.MONGODB_URI}/groccery`)
    } catch (error) {
        console.error(error.message);
    }
}

export default connectdb