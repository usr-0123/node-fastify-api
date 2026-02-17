import mongoose from "mongoose";

const connectDb = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/fastify_db");
        console.log("MongoDb Connected");
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

export default connectDb;