import nodemailer from "nodemailer";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { config } from "../config/config.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: config.emailUser,
    pass: config.emailPass,
  },
});

export const sendOTPEmail = async (email, otp) => {
  try {
    const templatePath = path.join(
      __dirname,
      "verifyEmail.hbs",
    );

    let html = await fs.readFile(templatePath, "utf-8");

    html = html.replace("{{otp}}", otp);

    const info = await transporter.sendMail({
      from: `TodoApp <${config.emailUser}>`,
      to: email,
      subject: "Verify Your Email - TodoApp",
      html,
    });

    console.log("OTP email sent:", info.messageId);

    return info;
  } catch (error) {
    console.error("OTP email failed:", error.response);
    throw error;
  }
};
