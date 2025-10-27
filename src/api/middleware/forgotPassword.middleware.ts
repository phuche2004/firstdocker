import { Request, Response, NextFunction } from "express";

// Validate yêu cầu gửi OTP
export const validateForgotPassword = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      success: false,
      message: "Email là bắt buộc",
    });
  }

  // Kiểm tra định dạng email
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Định dạng email không hợp lệ",
    });
  }

  next();
};

// Validate đặt lại mật khẩu
export const validateResetPassword = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { email, otp, newPassword, confirmPassword } = req.body;
  const missingFields = [];

  if (!email) missingFields.push("email");
  if (!otp) missingFields.push("otp");
  if (!newPassword) missingFields.push("newPassword");
  if (!confirmPassword) missingFields.push("confirmPassword");

  if (missingFields.length) {
    return res.status(400).json({
      success: false,
      message: "Thiếu thông tin bắt buộc",
      missing: missingFields,
    });
  }

  // Kiểm tra định dạng email
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Định dạng email không hợp lệ",
    });
  }

  // Kiểm tra OTP phải là 6 số
  if (!/^\d{6}$/.test(otp)) {
    return res.status(400).json({
      success: false,
      message: "Mã OTP phải là 6 chữ số",
    });
  }

  // Kiểm tra độ dài mật khẩu
  if (newPassword.length < 6) {
    return res.status(400).json({
      success: false,
      message: "Mật khẩu mới phải có ít nhất 6 ký tự",
    });
  }

  next();
};