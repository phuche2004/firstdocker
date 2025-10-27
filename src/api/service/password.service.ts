import bcrypt from "bcrypt";
import User from "../models/user.model";
import { ChangePasswordDTO } from "../dto/changePassword.dto";

export const changePassword = async (
    dto: ChangePasswordDTO
): Promise<boolean> => {
    try {
        // Tìm user theo ID
        const user = await User.findById(dto.userId);

        if (!user) {
            throw new Error("Không tìm thấy người dùng");
        }

        // Kiểm tra user có active không
        if (!user.isActive) {
            throw new Error("Tài khoản đã bị vô hiệu hóa");
        }

        // Kiểm tra xem mật khẩu đã được hash chưa
        const isHashed = /^\$2[aby]\$/.test(user.password);
        let isPasswordValid = false;

        if (isHashed) {
            // Nếu đã hash, dùng bcrypt.compare
            isPasswordValid = await bcrypt.compare(
                dto.currentPassword,
                user.password
            );
        } else {
            // Nếu chưa hash (plain text), so sánh trực tiếp
            isPasswordValid = dto.currentPassword === user.password;
        }

        if (!isPasswordValid) {
            throw new Error("Mật khẩu hiện tại không đúng");
        }

        // // Hash mật khẩu mới
        // const salt = await bcrypt.genSalt(10);
        // const hashedNewPassword = await bcrypt.hash(dto.newPassword, salt);

        // // Cập nhật chỉ mật khẩu, bỏ qua validation các trường khác
        // await User.findByIdAndUpdate(
        //   dto.userId,
        //   { password: hashedNewPassword },
        //   { runValidators: false } // Tắt validation
        // );


        // Cập nhật chỉ mật khẩu, bỏ qua validation các trường khác
        // Cập nhật mật khẩu mới (plain text - không hash)
        await User.findByIdAndUpdate(
            dto.userId,
            { password: dto.newPassword },
            { runValidators: false }
        );


        return true;
    } catch (error) {
        throw error;
    }
};