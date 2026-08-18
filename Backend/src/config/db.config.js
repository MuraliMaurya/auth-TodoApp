import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

import dns from "dns";

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connect DB successfully !");
  } catch (error) {
    console.log("DB error ", error);
  }
};

export default connectDB;
