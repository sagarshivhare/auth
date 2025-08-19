import mongoose from "mongoose";

export default async ()=>{
    try {
        const connect = await mongoose.connect(process.env.MONGO_URI);
        console.log(`connection estabilished ${connect.connection.host}`);
    } catch (error) {
        console.log("error in connecting in mongodb", error);
        process.exit(1);
    }
}