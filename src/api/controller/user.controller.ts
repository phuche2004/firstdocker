import { Request, Response } from "express";
import User from "../models/user.model";
import { RegisterUserDTO } from "../dto/registerUser.dto";
import { LoginUserDTO } from "../dto/loginUser.dto";
import { registerUser, loginUser } from "../service/user.service";
//
export const index = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await User.find();

    res.status(200).json({
      success: true,
      message: "Lấy danh sách người dùng thành công",
      data: users,
    });
  } catch (error) {
    console.error("Lỗi khi lấy danh sách user:", error);

    res.status(500).json({
      success: false,
      message: "Lỗi server khi lấy danh sách người dùng",
    });
  }
};

export const registerJobSeeker = async (req, res) => {
  try {
    const dto = new RegisterUserDTO(req.body);
    const user = await registerUser(dto);
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "Registration failed" });
    }
    res.status(201).json({
      success: true,
      userID: user._id,
      message: "Job Seeker registered successfully",
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const dto = new LoginUserDTO(req.body);
    const result = await loginUser(dto);

    res.status(200).json({
      success: true,
      message: "Đăng nhập thành công",
      data: result,
    });
  } catch (error) {
    console.error("Lỗi khi đăng nhập:", error);

    res.status(401).json({
      success: false,
      message: error.message || "Đăng nhập thất bại",
    });
  }
};
