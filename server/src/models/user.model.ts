import bcrypt from "bcrypt";
import mongoose from "mongoose";
import env from "../config/env.config.js";
import type { IUser } from "../types/user/user.types.js";

const userSchema = new mongoose.Schema<IUser>(
  {
    userName: {
      trim: true,
      type: String,
      unique: true,
      minlength: 1,
      maxlength: 40,
      required: true,
      lowercase: true,
    },
    email: {
      trim: true,
      unique: true,
      type: String,
      required: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    verificationOTP: {
      type: String,
      default: "",
    },
    verificationOTPExpiry: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

// hashing password before saving
userSchema.pre("save", async function () {
  if (!this.isModified("password") || !this.password) return;
  this.password = await bcrypt.hash(this.password, env.saltRounds);
});

const User: mongoose.Model<IUser> = mongoose.models.User || mongoose.model<IUser>("User", userSchema);

export default User;
