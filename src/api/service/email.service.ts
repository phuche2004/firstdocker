import nodemailer from "nodemailer";

// Log để kiểm tra biến môi trường
console.log("Email Config:", {
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  user: process.env.EMAIL_USER,
  // Không log password đầy đủ vì bảo mật
  passwordLength: process.env.EMAIL_PASSWORD?.length,
  passwordHasSpaces: process.env.EMAIL_PASSWORD?.includes(' ')
});

// Tạo transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Verify kết nối khi khởi động
transporter.verify((error, success) => {
  if (error) {
    console.error("❌ Email configuration error:", error);
  } else {
    console.log("✅ Email server is ready to send messages");
  }
});

// Gửi OTP qua email
export const sendOTPEmail = async (
  email: string,
  otp: string
): Promise<boolean> => {
  try {
    const mailOptions = {
      from: `"Job Portal" <${process.env.EMAIL_FROM}>`,
      to: email,
      subject: "Mã OTP Đặt Lại Mật Khẩu",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Đặt Lại Mật Khẩu</h2>
          <p>Bạn đã yêu cầu đặt lại mật khẩu cho tài khoản Job Portal.</p>
          <div style="background-color: #f4f4f4; padding: 20px; border-radius: 5px; text-align: center; margin: 20px 0;">
            <h1 style="color: #4CAF50; font-size: 32px; margin: 0; letter-spacing: 5px;">${otp}</h1>
          </div>
          <p><strong>Mã OTP này có hiệu lực trong 5 phút.</strong></p>
          <p>Nếu bạn không yêu cầu đặt lại mật khẩu, vui lòng bỏ qua email này.</p>
          <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
          <p style="color: #999; font-size: 12px;">Email này được gửi tự động, vui lòng không trả lời.</p>
        </div>
      `,
    };

    console.log("Đang gửi email đến:", email);
    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent successfully:", info.messageId);
    return true;
  } catch (error: any) {
    console.error("❌ Email sending error:", {
      message: error.message,
      code: error.code,
      command: error.command,
    });
    throw new Error(`Không thể gửi email: ${error.message}`);
  }
};