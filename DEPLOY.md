# Hướng dẫn deploy: Backend → Render, Frontend → Vercel

Thứ tự: **deploy backend trước** (để có URL), rồi mới deploy frontend.

## 0. Chuẩn bị
- **MongoDB Atlas**: tạo cluster free, lấy connection string `MONGO_URI`.
  Vào *Network Access* → thêm `0.0.0.0/0` (Render free không có IP cố định).
- Tài khoản Cloudinary, Google OAuth Client ID, Gemini API key, Brevo API key (nếu dùng).

## 1. Backend trên Render
Cách A – Blueprint (dùng file `render.yaml` ở thư mục gốc):
1. Render Dashboard → **New → Blueprint** → chọn repo → Apply.
2. Điền các biến môi trường được hỏi (MONGO_URI, CLOUDINARY_*, GOOGLE_CLIENT_ID, GEMINI_API_KEY, BREVO_API_KEY, EMAIL_FROM).
   `JWT_SECRET` được Render tự sinh.

Cách B – tạo tay: **New → Web Service** → chọn repo
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Thêm biến môi trường như trong `backend/.env.example` (không cần đặt `PORT`, Render tự cấp).

Kiểm tra: mở `https://<ten-service>.onrender.com/` → thấy “API Hệ thống Bán đồ ăn đang hoạt động!”.

> Gói free của Render sẽ “ngủ” sau ~15 phút không có request; lần truy cập đầu mất ~30–60 giây.
> Trước khi demo nên mở URL backend trước để đánh thức server.

## 2. Frontend trên Vercel
1. Vercel → **Add New → Project** → import repo.
2. **Root Directory: `frontend`** (bắt buộc). Framework: Vite (tự nhận).
   Build Command `npm run build`, Output Directory `dist`.
3. Environment Variables:
   - `VITE_API_URL` = `https://<ten-service>.onrender.com` (không có `/` ở cuối)
   - `VITE_GOOGLE_CLIENT_ID` = Client ID Google
4. Deploy. `frontend/vercel.json` đã cấu hình rewrite để React Router không bị 404 khi F5.

> Biến `VITE_*` được nhúng lúc build: nếu đổi giá trị thì phải **Redeploy**.

## 3. Sau khi có domain Vercel
- **Google Cloud Console → OAuth Client → Authorized JavaScript origins**: thêm
  `https://<du-an>.vercel.app`, nếu không đăng nhập Google sẽ lỗi `origin_mismatch`.
- Tạo tài khoản admin (chạy 1 lần ở máy, trỏ `MONGO_URI` tới Atlas):
  ```bash
  cd backend && node createAdmin.js
  ```
