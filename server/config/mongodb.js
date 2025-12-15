import mongoose from "mongoose";

const connectDB = async () => {
  mongoose.connection.on("connected", () => {
    console.log("Database connected");
  });
                                                    // tên database
  await mongoose.connect(`${process.env.MONGODB_URI}/mernauth`);
};

export default connectDB;
