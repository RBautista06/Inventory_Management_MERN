import mongoose from "mongoose";

export const dbConnection = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI);
    console.log(`Database Connection  ${connection.connection.host}`);
  } catch (error) {
    console.log("Error connecting to Database", error);
  }
};
