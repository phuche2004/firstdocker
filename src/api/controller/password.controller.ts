import { Request, Response } from "express";
import { ChangePasswordDTO } from "../dto/changePassword.dto";
import { changePassword } from "../service/password.service";

export const handleChangePassword = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const dto = new ChangePasswordDTO(req.body);
    
    await changePassword(dto);

    res.status(200).json({
      success: true,
      message: "Đổi mật khẩu thành công",
    });
  } catch (error) {
    console.error("Lỗi khi đổi mật khẩu:", error);

    res.status(400).json({
      success: false,
      message: error.message || "Lỗi khi đổi mật khẩu",
    });
  }
};