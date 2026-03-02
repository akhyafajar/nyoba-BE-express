import mongoose from "mongoose";
import { setServers } from "node:dns/promises";

setServers(["1.1.1.1", "1.0.0.1"]);

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://akhyafajar871_db_user:1234@kada-coba-expressjs.aaqajid.mongodb.net/kadaDB"
    );

    console.log("MongoDB connected 🔥");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1); // stop app kalau gagal connect
  }
};

export default connectDB;