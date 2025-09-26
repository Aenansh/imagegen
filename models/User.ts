import bcrypt from "bcryptjs";
import mongoose from "mongoose";

export interface UserI {
  username: string;
  email: string;
  password: string;
  _id?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const UserSchema = new mongoose.Schema<UserI>(
  {
    username: {
      type: String,
      required: true,
      set: (value: string) => value.toLowerCase(),
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      validate: (value: string) => value.length >= 8,
    },
  },
  { timestamps: true }
);

UserSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

export const User =
  mongoose.models?.User || mongoose.model<UserI>("User", UserSchema);
