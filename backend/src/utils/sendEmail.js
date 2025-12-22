const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_APP_PASSWORD,
  },
});

exports.sendOTPEmail = async (email,name, otp) => {
  await transporter.sendMail({
    to: email,
    subject: "VTU Calculator Email Verification",
    html: `
      <h2>Email Verification</h2>
      <p>Dear <strong>${name}</strong>,</p>
      <p>Your OTP is:</p>
      <h1>${otp}</h1>
      <p>Valid for 10 minutes</p>
    `,
  });
};
