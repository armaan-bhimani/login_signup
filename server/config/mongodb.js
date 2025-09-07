import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

let isConnected = false;

async function databaseConnect() {
    if (isConnected) {
        console.log("Already connected");
        return;
    }

    try {
        const db = await mongoose.connect(`${process.env.MONGODB_URI}/auth`);
        isConnected = db.connections[0].readyState;
        console.log("Database connected successfully");
    } catch (error) {
        console.log("Connection Failed", error);
        process.exit(1);
    }
}

export default databaseConnect;
