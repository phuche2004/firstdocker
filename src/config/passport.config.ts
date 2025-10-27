import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "../api/models/user.model";
import { UserRole } from "../api/models/enum/userRole.enum";

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      callbackURL: process.env.GOOGLE_CALLBACK_URL!,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // Kiểm tra xem user đã tồn tại chưa
        let user = await User.findOne({ email: profile.emails?.[0]?.value });

        if (user) {
          // Nếu user đã tồn tại, kiểm tra trạng thái active
          if (!user.isActive) {
            return done(null, false, { message: "Tài khoản đã bị vô hiệu hóa" });
          }
          return done(null, user);
        }

        // Nếu user chưa tồn tại, tạo user mới
        const newUser = new User({
          email: profile.emails?.[0]?.value,
          firstName: profile.name?.givenName || "User",
          lastName: profile.name?.familyName || "",
          password: Math.random().toString(36).slice(-8), // Random password (không dùng để login)
          role: UserRole.JOB_SEEKER, // Mặc định là job seeker
          birthday: new Date("2000-01-01"), // Giá trị mặc định, user có thể cập nhật sau
          phone: "0000000000", // Giá trị mặc định, user có thể cập nhật sau
          isActive: true,
          googleId: profile.id,
        });

        await newUser.save();
        return done(null, newUser);
      } catch (error) {
        console.error("Google OAuth error:", error);
        return done(error, false);
      }
    }
  )
);

// Serialize user
passport.serializeUser((user: any, done) => {
  done(null, user._id);
});

// Deserialize user
passport.deserializeUser(async (id: string, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

export default passport;