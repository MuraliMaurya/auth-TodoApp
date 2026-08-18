import UserModel from "../Model/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { sendOTPEmail } from "../services/Email.service.js";
import otpGenerate from "../utils/generateOtp.js";
import crypto from "crypto";
import otpModel from "../Model/otp.model.js";
import SessionModel from "../Model/session.model.js";
import PasswordRestModel from "../Model/passwordRestModel.js";

export const Register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(401).json({
        success: false,
        message: "All input Filled send !",
      });
    }

    const user = await UserModel.findOne({ email });
    if (user) {
      return res.status(403).json({
        success: false,
        message: `user ${email}  Already Exists`,
      });
    }

    const hash = await bcrypt.hash(password, 10);
    const Createuser = await UserModel.create({
      username,
      email,
      password: hash,
    });

    res.status(201).json({
      success: true,
      message: "Register successfully !",
      Createuser,
    });
  } catch (error) {
   return res.status(401).json({
    message:'Register error '
   })
  }
};

export const testEmail = async (req, res) => {
  try {
    const { email } = req.body;
    const otp = otpGenerate();

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required !",
      });
    }

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Email is not Found ",
      });
    }
    if (user.isVerified === true) {
      return res.status(200).json({
        success: false,
        message: "Email Already Verified !",
      });
    }

    const existingOtp = await otpModel.findOne({ email: user.email });

    if (existingOtp && existingOtp.expiresAt > new Date()) {
      return res.status(429).json({
        message: "OTP already sent . Please check Email",
      });
    }

    const otpHash = crypto.createHash("sha256").update(otp).digest("hex");

    await otpModel.create({
      email,
      otpHash,
      otp: otp,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
    });

    await sendOTPEmail(email, otp);
    return res.status(200).json({
      success: true,
      message: `OTP send your Email ${email}`,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to send OTP",
      error,
    });
  }
};

export const verifyEmail = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and Otp is required",
      });
    }

    const OtpUser = await otpModel.findOne({ email });

    if (!OtpUser) {
      return res.status(401).json({
        success: false,
        message: "user not Found Register First!",
      });
    }

    if (OtpUser.expiresAt < new Date()) {
      await otpModel.deleteOne({ _id: OtpUser._id });

      return res.status(400).json({
        message: "OTP has expired !",
      });
    }

    const otpHash = crypto.createHash("sha256").update(otp).digest("hex");
 
    if (otpHash !== OtpUser.otpHash) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP !",
      });
    }

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not Found",
      });
    }

    user.isVerified = true;
    await user.save();

    await otpModel.deleteOne({ _id: OtpUser._id });

    return res.status(200).json({
      message: "Email Verified successfull !",
    });
  } catch (error) {
   return res.status(401).json({
     message: "Email verified error",
   });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(401).json({
        message: "User not Found !",
      });
    }

    if (user.isVerified !== true) {
      return res.status(403).json({
        message: "Please verify your Email account ",
      });
    }

    const hash = await bcrypt.compare(password, user.password);
    if (!hash) {
      return res.status(401).json({
        message: "Password is Wrong !",
      });
    }

    const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    const refreshToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    const refreshTokenHash = crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    await SessionModel.create({
      userId: user._id,
      refreshTokenHash,
      revoked: false,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      message: "Login successful !",
      accessToken,
      refreshToken,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
   return res.status(401).json({
     message: "login error ",
   });
  }
};

export const ForgetPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(401).json({
        message: "Email is required ",
      });
    }

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(403).json({
        message: "User not Found !",
      });
    }

    const otp = otpGenerate();

    const otpHash = crypto.createHash("sha256").update(otp).digest("hex");

    await otpModel.deleteMany({
      email: user.email,
      purpose: "forgot_password",
    });

    await otpModel.create({
      email: user.email,
      otpHash,
      purpose: "forgot_password",
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
    });

    await sendOTPEmail(user.email, otp);

    res.status(200).json({
      message: "OTP sent to your email",
    });
  } catch (error) {
    return res.status(401).json({
      message: 'Forgot Password Error try agian',
    });
  }
};

export const verifyForgotOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return res.status(401).json({
        message: "All Filed required !",
      });
    }

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(401).json({
        message: "User not Found !",
      });
    }

    const otpHash = crypto.createHash("sha256").update(otp).digest("hex");

    const otpRecord = await otpModel.findOne({
      email,
      otpHash,
      purpose: "forgot_password",
    });

    if (!otpRecord) {
      return res.status(409).json({
        message: "Invalid OTP Option",
      });
    }

    if (otpRecord.expiresAt < new Date()) {
      await otpModel.deleteOne({ _id: otpRecord._id });

      return res.status(401).json({
        message: "Expire OTP ",
      });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    const TokenHash = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    // remov old rest token
    await PasswordRestModel.deleteMany({ userId: user._id });

    // save reset Token

    await PasswordRestModel.create({
      userId: user._id,
      TokenHash,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
    });

    await otpModel.deleteOne({ _id: otpRecord._id });
    return res.status(200).json({
      message: "OTP verify successful !",
      resetToken,
    });
  } catch (error) {
    return res.status(403).json({
      message: "verify Otp error forget",
    });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { resetToken, newPassword, confirmPassword } = req.body;

    if (!resetToken || !newPassword || !confirmPassword) {
      return res.status(401).json({
        message: "All filed required ",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(403).json({
        message: "password do not Match !",
      });
    }

    const TokenHash = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");


    const resetRecord = await PasswordRestModel.findOne({ TokenHash });
    if (!resetRecord) {
      return res.status(403).json({
        message: "Invalid or expired reset token hai",
      });
    }

    if (resetRecord.expiresAt < new Date()) {
      await PasswordRestModel.deleteOne({ _id: resetRecord._id });

      return res.status(400).json({
        message: "Reset token has expired ",
      });
    }

    const HashPassword = await bcrypt.hash(newPassword, 10);

    await UserModel.findByIdAndUpdate(resetRecord.userId, {
      password: HashPassword,
    });

    await PasswordRestModel.deleteOne({
      _id: resetRecord._id,
    });

    return res.status(200).json({
      success: true,
      message: "Password reset successfully ",
      resetToken,
    });
  } catch (error) {
   return res.status(401).json({
     message: "reset Password error",
   });
  }
};

export const logoutUser = async (req, res) => {
 
  const refreshToken = await req.cookies.refreshToken;


  if (!refreshToken) {
    return res.status(200).json({
      success: true,
      message: "Already logged out",
    });
  }

  const refreshTokenHash = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");

  await SessionModel.findOneAndUpdate(
    {
      refreshTokenHash,
      revoked: false,
    },
    {
      revoked: true,
    },
  );

  res.clearCookie("refreshtoken", {
    httpOnly: true,
    secure: false,
    sameSite: "strict",
  });

  return res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};
