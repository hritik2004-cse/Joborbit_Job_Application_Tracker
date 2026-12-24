import mongoose from "mongoose";
import env from "./env.config.js";

const connectDB = async () => {
  try {
    // connecting mongoDB URI
    const connectionInstance = await mongoose.connect(env.mongodbUri);
    console.log(
      `mongoDB connected successfully: ${connectionInstance.connection.host}`,
    );
  } catch (error) {
    console.error(`mongoDB connection error: ${error}`);
  }
};

export default connectDB;
