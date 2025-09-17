import mongoose from "mongoose";

const dbConnect = async () => {
  try {
    if (mongoose.connection.readyState >= 1) return;

    if (!process.env.MONGO_URI) {
      console.error('Database URI is not defined');
      return;
    }

    await mongoose.connect("mongodb+srv://Akshay:3TCvoUkotwIfZMhA@cluster0.vojrv.mongodb.net/book-store?retryWrites=true&w=majority");
    console.log('Successfully connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error);
  }
};

export default dbConnect;