import mongoose, { Schema } from "mongoose";
import { UserRole } from "./enum/userRole.enum";

const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: Object.values(UserRole),
      required: true,
    },
    birthday: { type: Date, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    phone: { type: String, required: true },

    companyId: {
      type: Number,
      required: false,
    },

    // Thêm field cho Google OAuth
    googleId: {
      type: String,
      required: false,
      unique: true,
      sparse: true, // Cho phép null và vẫn unique
    },

    isActive: { type: Boolean, default: true },

    // Login attempt tracking
    loginAttempts: { type: Number, default: 0 },
    lockUntil: { type: Date, default: null },
  },
  {
    timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" },
    versionKey: false,
  }
);

const User = mongoose.model("User", UserSchema);
export default User;