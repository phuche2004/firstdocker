import mongoose from "mongoose";

const OTPSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    otp: {
      type: String,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
      // OTP tự động xóa sau khi hết hạn
      index: { expires: 0 },
    },
    isUsed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Index để tìm kiếm nhanh
OTPSchema.index({ email: 1, otp: 1 });

const OTP = mongoose.model("OTP", OTPSchema);
export default OTP;