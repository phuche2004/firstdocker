import { Request, Response } from "express";
import { ForgotPasswordDTO, ResetPasswordDTO } from "../dto/forgotPassword.dto";
import { sendOTP, resetPassword } from "../service/forgotPassword.service";

// Xử lý gửi OTP
export const handleForgotPassword = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const dto = new ForgotPasswordDTO(req.body);

    await sendOTP(dto);

    res.status(200).json({
      success: true,
      message: "Mã OTP đã được gửi đến email của bạn. Vui lòng kiểm tra hộp thư.",
    });
  } catch (error) {
    console.error("Lỗi khi gửi OTP:", error);

    res.status(400).json({
      success: false,
      message: error.message || "Lỗi khi gửi mã OTP",
    });
  }
};

// Xử lý đặt lại mật khẩu
export const handleResetPassword = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const dto = new ResetPasswordDTO(req.body);

    await resetPassword(dto);

    res.status(200).json({
      success: true,
      message: "Đặt lại mật khẩu thành công",
    });
  } catch (error) {
    console.error("Lỗi khi đặt lại mật khẩu:", error);

    res.status(400).json({
      success: false,
      message: error.message || "Lỗi khi đặt lại mật khẩu",
    });
  }
};