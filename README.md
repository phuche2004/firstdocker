# Job Portal Backend

Đây là phần backend của dự án Job Portal, được xây dựng bằng Node.js, Express và MongoDB.

## Yêu cầu hệ thống

- Node.js v18 trở lên
- MongoDB đã được cài đặt và chạy trên máy local
- Docker (nếu muốn chạy bằng container)

## Cài đặt

1. Clone repository:
```bash
git clone <repository-url>
cd BE
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Cấu hình môi trường:
- Tạo file `.env` với các biến môi trường sau (hoặc sử dụng các giá trị trong docker-compose.yml):
```env
PORT=8080
MONGODB_URI=mongodb://localhost:27017/job
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=your-email@gmail.com
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:8080/api/v1/user/auth/google/callback
```

## Chạy ứng dụng

### Cách 1: Chạy trực tiếp bằng Node.js

```bash
npm run dev
```

### Cách 2: Chạy bằng Docker

```bash
docker-compose up -d --build
```

## API Endpoints

### User Authentication
- `POST /api/v1/user/register` - Đăng ký tài khoản mới
- `POST /api/v1/user/login` - Đăng nhập
- `GET /api/v1/user/auth/google` - Đăng nhập bằng Google
- `GET /api/v1/user/auth/google/callback` - Callback URL cho Google OAuth

### Password Management
- `POST /api/v1/user/forgot-password` - Yêu cầu đặt lại mật khẩu
- `POST /api/v1/user/change-password` - Thay đổi mật khẩu

### User Management
- `GET /api/v1/users` - Lấy danh sách người dùng
- `GET /api/v1/users/:id` - Lấy thông tin một người dùng
- `PUT /api/v1/users/:id` - Cập nhật thông tin người dùng
- `DELETE /api/v1/users/:id` - Xóa người dùng

## Troubleshooting
//
1. Kiểm tra kết nối MongoDB:
   - Đảm bảo MongoDB đã được cài đặt và đang chạy
   - Kiểm tra kết nối bằng MongoDB Compass với URI: `mongodb://localhost:27017`
   - Kiểm tra database `job` đã tồn tại

2. Kiểm tra logs:
   ```bash
   # Nếu chạy bằng Docker
   docker-compose logs -f backend
   
   # Nếu chạy trực tiếp
   npm run dev
   ```

3. Nếu không hiển thị được dữ liệu:
   - Kiểm tra collection `users` trong database `job`
   - Đảm bảo đã có dữ liệu trong database
   - Kiểm tra response từ API có lỗi không