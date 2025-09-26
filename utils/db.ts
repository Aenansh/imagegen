import mongoose from "mongoose";

let cached = global.mongoose;
const uri = process.env.MONGO_URI!;
const db_name = process.env.DB_NAME!;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export const dbConnect = async () => {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      maxPoolSize: 10,
    };
    cached.promise = mongoose
      .connect(`${uri}${db_name}`, opts)
      .then((mongoose) => {
        return mongoose.connection;
      });
  }
  try {
    cached.conn = await cached.promise;
  } catch (error: any) {
    cached.promise = null;
    throw new Error(error.message);
  }
  return cached.conn;
};
