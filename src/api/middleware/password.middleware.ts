import { Request, Response, NextFunction } from "express";

export const validateChangePassword = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { userId, currentPassword, newPassword, confirmPassword } = req.body;
  const missingFields = [];

  if (!userId) missingFields.push("userId");
  if (!currentPassword) missingFields.push("currentPassword");
  if (!newPassword) missingFields.push("newPassword");
  if (!confirmPassword) missingFields.push("confirmPassword");

  if (missingFields.length) {
    return res.status(400).json({
      success: false,
      message: "Thiếu thông tin bắt buộc",
      missing: missingFields,
    });
  }

  // Kiểm tra độ dài mật khẩu mới
  if (newPassword.length < 6) {
    return res.status(400).json({
      success: false,
      message: "Mật khẩu mới phải có ít nhất 6 ký tự",
    });
  }

  // Kiểm tra mật khẩu mới và xác nhận có khớp không
  if (newPassword !== confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "Mật khẩu mới và xác nhận mật khẩu không khớp",
    });
  }

  // Kiểm tra mật khẩu mới không giống mật khẩu cũ
  if (currentPassword === newPassword) {
    return res.status(400).json({
      success: false,
      message: "Mật khẩu mới phải khác mật khẩu hiện tại",
    });
  }

  next();
};