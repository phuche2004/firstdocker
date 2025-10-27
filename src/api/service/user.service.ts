import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.model";
import { RegisterUserDTO } from "../dto/registerUser.dto";
import { LoginUserDTO } from "../dto/loginUser.dto";
import { UserRole } from "../models/enum/userRole.enum";

export const registerUser = async (
  dto: RegisterUserDTO
): Promise<InstanceType<typeof User> | false> => {
  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email: dto.email });
    if (existingUser) {
      throw new Error("Email already exists");
    }

    // Generate salt and hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(dto.password, salt);

    // Create new user
    const user = new User({
      email: dto.email,
      password: hashedPassword,
      firstName: dto.firstName,
      lastName: dto.lastName,
      birthday: dto.birthday,
      phone: dto.phone,
      role: dto.role,
      isActive: true,
    });

    // Save user to database
    const savedUser = await user.save();
    return savedUser;
  } catch (error) {
    throw error;
  }
};

export const loginUser = async (dto: LoginUserDTO) => {
  try {
    // Find user by email
    const user = await User.findOne({ email: dto.email });
    if (!user) {
      throw new Error("Email hoặc mật khẩu không đúng");
    }

    // Check if user is active
    if (!user.isActive) {
      throw new Error("Tài khoản đã bị vô hiệu hóa");
    }

    // Check if account is temporarily locked
    if (user.lockUntil && user.lockUntil > new Date()) {
      const remainingTime = Math.ceil(
        (user.lockUntil.getTime() - new Date().getTime()) / 60000
      );
      throw new Error(
        `Tài khoản tạm thời bị khóa do đăng nhập sai quá nhiều lần. Vui lòng thử lại sau ${remainingTime} phút`
      );
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid) {
      // Increment login attempts
      user.loginAttempts = (user.loginAttempts || 0) + 1;

      // Lock account if exceeded max attempts
      const MAX_LOGIN_ATTEMPTS = parseInt(process.env.MAX_LOGIN_ATTEMPTS || "5");
      const LOCK_TIME_MINUTES = parseInt(process.env.LOCK_TIME_MINUTES || "15");
      const LOCK_TIME = LOCK_TIME_MINUTES * 60 * 1000; // Convert to milliseconds

      if (user.loginAttempts >= MAX_LOGIN_ATTEMPTS) {
        user.lockUntil = new Date(Date.now() + LOCK_TIME);
        await user.save();
        throw new Error(
          `Đã đăng nhập sai ${MAX_LOGIN_ATTEMPTS} lần. Tài khoản tạm thời bị khóa trong ${LOCK_TIME_MINUTES} phút`
        );
      }

      await user.save();
      throw new Error(
        `Email hoặc mật khẩu không đúng. Còn ${MAX_LOGIN_ATTEMPTS - user.loginAttempts} lần thử`
      );
    }

    // Reset login attempts on successful login
    if (user.loginAttempts > 0 || user.lockUntil) {
      user.loginAttempts = 0;
      user.lockUntil = null;
      await user.save();
    }

    // Generate JWT token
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

    return {
      token,
    };
  } catch (error) {
    throw error;
  }
};
