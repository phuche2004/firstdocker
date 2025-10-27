import { Request, Response } from "express";
import jwt from "jsonwebtoken";

// Controller để xử lý callback từ Google
export const googleAuthCallback = (req: Request, res: Response) => {
  try {
    const user = req.user as any;

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Đăng nhập Google thất bại",
      });
    }

    // Tạo JWT token
    const jwtSecret: string = process.env.JWT_SECRET || "your_jwt_secret_key_here";
    const jwtExpiresIn: string = process.env.JWT_EXPIRES_IN || "7d";

    const token: string = jwt.sign(
      {
        userId: user._id,
        email: user.email,
        role: user.role,
        firstName: user.firstName,
        lastName: user.lastName,
      },
      jwtSecret as jwt.Secret,
      {
        expiresIn: jwtExpiresIn,
      } as jwt.SignOptions
    );

    // Redirect về frontend với token
    // Hoặc trả về JSON nếu dùng API
    res.status(200).json({
      success: true,
      message: "Đăng nhập Google thành công",
      data: {
        token,
        user: {
          id: user._id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
        },
      },
    });

    // Nếu muốn redirect về frontend với token
    // const frontendURL = process.env.FRONTEND_URL || "http://localhost:3000";
    // res.redirect(`${frontendURL}/auth/callback?token=${token}`);
  } catch (error) {
    console.error("Lỗi khi xử lý Google callback:", error);
    res.status(500).json({
      success: false,
      message: "Lỗi server khi xử lý đăng nhập Google",
    });
  }
};