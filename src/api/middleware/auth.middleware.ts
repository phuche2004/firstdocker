import { Request, Response, NextFunction } from "express";

export const validateRegisterUser = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { email, password, firstName, lastName, birthday, phone, role } =
    req.body;
  const missingFields = [];

  if (!email) missingFields.push("email");
  if (!password) missingFields.push("password");
  if (!firstName) missingFields.push("firstName");
  if (!lastName) missingFields.push("lastName");
  if (!birthday) missingFields.push("birthday");
  if (!phone) missingFields.push("phone");
  if (!role) missingFields.push("role");

  if (missingFields.length) {
    return res.status(400).json({
      ok: false,
      message: "Missing fields",
      missing: missingFields,
    });
  }

  // Optional: basic format checks
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ ok: false, message: "Invalid email format" });
  }

  next();
};

export const validateLoginUser = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { email, password } = req.body;
  const missingFields = [];

  if (!email) missingFields.push("email");
  if (!password) missingFields.push("password");

  if (missingFields.length) {
    return res.status(400).json({
      success: false,
      message: "Thiếu thông tin đăng nhập",
      missing: missingFields,
    });
  }

  // Check email format
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Định dạng email không hợp lệ",
    });
  }

  next();
};
