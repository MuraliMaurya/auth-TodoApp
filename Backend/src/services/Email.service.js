import nodemailer from "nodemailer";
import { config } from "../config/config.js";

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: config.emailUser,
    pass: config.emailPass,
  },
});

export const sendOTPEmail = async (email, otp) => {
  try {
    const info = await transporter.sendMail({
      from: `Todo App <${config.emailUser}>`,
      to: email,
      subject: "Verify your Email !",
      html :`<h1> Otp is ${otp}`,
    });

    return info;
  } catch (error) {
    console.log(error);
  }
};
