import User from "../models/user.model";
import OTP from "../models/otp.model";
import { sendOTPEmail } from "./email.service";
import { ForgotPasswordDTO, ResetPasswordDTO } from "../dto/forgotPassword.dto";

// Tạo mã OTP 6 số
const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Gửi OTP
export const sendOTP = async (dto: ForgotPasswordDTO): Promise<boolean> => {
  try {
    // Kiểm tra email có tồn tại không
    const user = await User.findOne({ email: dto.email.toLowerCase() });
    if (!user) {
      throw new Error("Email không tồn tại trong hệ thống");
    }

    // Kiểm tra tài khoản có active không
    if (!user.isActive) {
      throw new Error("Tài khoản đã bị vô hiệu hóa");
    }

    // Xóa các OTP cũ của email này
    await OTP.deleteMany({ email: dto.email.toLowerCase() });

    // Tạo OTP mới
    const otpCode = generateOTP();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 phút

    // Lưu OTP vào database
    await OTP.create({
      email: dto.email.toLowerCase(),
      otp: otpCode,
      expiresAt: expiresAt,
      isUsed: false,
    });

    // Gửi OTP qua email
    await sendOTPEmail(dto.email, otpCode);

    return true;
  } catch (error) {
    throw error;
  }
};

// Xác thực OTP và đặt lại mật khẩu
export const resetPassword = async (
  dto: ResetPasswordDTO
): Promise<boolean> => {
  try {
    // Kiểm tra mật khẩu mới và xác nhận có khớp không
    if (dto.newPassword !== dto.confirmPassword) {
      throw new Error("Mật khẩu mới và xác nhận mật khẩu không khớp");
    }

    // Tìm OTP
    const otpRecord = await OTP.findOne({
      email: dto.email.toLowerCase(),
      otp: dto.otp,
      isUsed: false,
    });

    if (!otpRecord) {
      throw new Error("Mã OTP không hợp lệ hoặc đã được sử dụng");
    }

    // Kiểm tra OTP có hết hạn chưa
    if (otpRecord.expiresAt < new Date()) {
      await OTP.deleteOne({ _id: otpRecord._id });
      throw new Error("Mã OTP đã hết hạn");
    }

    // Tìm user
    const user = await User.findOne({ email: dto.email.toLowerCase() });
    if (!user) {
      throw new Error("Không tìm thấy người dùng");
    }

    // Cập nhật mật khẩu mới (plain text)
    await User.findByIdAndUpdate(
      user._id,
      { password: dto.newPassword },
      { runValidators: false }
    );

    // Đánh dấu OTP đã sử dụng
    otpRecord.isUsed = true;
    await otpRecord.save();

    // Xóa tất cả OTP của email này
    await OTP.deleteMany({ email: dto.email.toLowerCase() });

    return true;
  } catch (error) {
    throw error;
  }
};