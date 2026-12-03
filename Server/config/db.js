import mongoose from "mongoose";
 
const connectDB = async () => {
    try{ 
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDb Connected Successfully!");
    } catch (error) {
        console.log("MongoDb Connection error!",error.message);
    }
}

export default connectDB;