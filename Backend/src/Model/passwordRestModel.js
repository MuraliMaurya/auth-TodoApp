import mongoose from "mongoose";

const passwordRestSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    TokenHash: {
      type: String,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const PasswordRestModel = mongoose.model("passwordRest", passwordRestSchema);

export default PasswordRestModel;
