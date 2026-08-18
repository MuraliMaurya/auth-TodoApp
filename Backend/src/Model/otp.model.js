import mongoose from "mongoose";

const otpSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
    },
    expiresAt: {
      type: Date,
      default: null,
    },
    otpHash: {
      type: String,
      required: true,
    },
    purpose: {
      type: String,
      enum: ["email_verification", "forgot_password"],
      reuired: true,
    },
  },
  {
    timestamps: true,
  },
);

const otpModel = mongoose.model("OTP", otpSchema);
export default otpModel;
