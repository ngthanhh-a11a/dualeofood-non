# DualeoFood — Hệ thống đặt món ăn trực tuyến

Website bán đồ ăn đầy đủ quy trình: khách xem thực đơn → đặt hàng → thanh toán (tiền mặt hoặc QR chuyển khoản) → nhân viên xử lý → giao hàng. Có phân hệ quản trị, chat hỗ trợ thời gian thực kèm chatbot AI, và có thể cài lên điện thoại như một ứng dụng (PWA).

> Đồ án tốt nghiệp. Tài liệu viết báo cáo nằm ở [docs/BAO_CAO_DO_AN.md](docs/BAO_CAO_DO_AN.md).

---

## 1. Tổng quan

| Hạng mục | Nội dung |
| :--- | :--- |
| Kiểu ứng dụng | Web SPA (React) + REST API (Node.js/Express) + WebSocket (Socket.IO) |
| Cơ sở dữ liệu | MongoDB (Mongoose), 14 collection |
| Vai trò người dùng | `customer` (khách), `staff` (nhân viên), `admin` (quản trị) |
| Lưu ảnh/video | Cloudinary |
| Gửi email OTP | Brevo HTTP API |
| AI | Google Gemini (chatbot tư vấn món) |
| Bản đồ & cước ship | OpenStreetMap (Leaflet, Nominatim) + OSRM |
| Triển khai | Nginx + PM2 (cluster) trên Ubuntu/WSL2; frontend cũng có cấu hình cho Vercel |

### Kiến trúc

```mermaid
flowchart LR
    U[Trình duyệt / PWA] -->|HTTP 80| N[Nginx]
    N -->|/ : file tĩnh React| FE[frontend/dist]
    N -->|/api/*| API[Express - PM2 cluster :5000]
    N -->|/socket.io/*| IO[Socket.IO]
    API --- IO
    API --> DB[(MongoDB)]
    API --> CL[Cloudinary]
    API --> BR[Brevo - email OTP]
    API --> GM[Google Gemini]
    U --> OSM[OpenStreetMap / Nominatim / OSRM]
    U --> VQ[VietQR - ảnh QR]
```

---

## 2. Chức năng

### Khách hàng
- **Tài khoản:** đăng ký bằng email + mã OTP 6 số (hết hạn sau 10 phút), đăng nhập mật khẩu, **đăng nhập Google**, quên/đặt lại mật khẩu bằng OTP, đổi mật khẩu, đổi ảnh đại diện.
- **Thực đơn:** lọc theo danh mục, tìm kiếm, sắp xếp (giá tăng/giảm, tên A-Z), phân trang, món được ghim.
- **Chi tiết món:** chọn **size** và **topping** (giá cộng thêm), ghi chú, xem/gửi **đánh giá sao** (mỗi người đánh giá một món một lần).
- **Giỏ hàng:** lưu trong Redux + localStorage (tách riêng theo tài khoản và khách vãng lai); cùng một món khác size/topping/ghi chú được tính là dòng riêng. **Gợi ý mua kèm** (upsell) hiển thị ngay tại giỏ.
- **Thanh toán:** chọn địa chỉ từ sổ địa chỉ, GPS hoặc chọn trên bản đồ; **bắt buộc có tọa độ**. Cước ship tính theo quãng đường thật (OSRM) với cấu hình do admin đặt. Hai hình thức: **tiền mặt** hoặc **QR chuyển khoản** (trang tự chuyển sang "thành công" khi nhân viên xác nhận đã nhận tiền).
- **Mã giảm giá:** nhập tay hoặc **lưu vào ví voucher** rồi chọn khi thanh toán (mỗi mã chỉ lưu 1 lần/người).
- **Đơn hàng:** theo dõi trạng thái theo thời gian thực, lọc/tìm/sắp xếp, thống kê chi tiêu, **tự hủy khi đơn còn "Chờ duyệt"**, viết đánh giá sau khi nhận hàng.
- **Cộng đồng:** đọc blog, **thả "clap"**, bình luận; **gửi bài viết** và **đăng Story** (ảnh) — đều chờ admin kiểm duyệt.
- **Thông báo** thời gian thực (chuông, âm thanh), trang thông báo riêng.
- **Hỗ trợ:** khung **live chat** (khách vãng lai hay đã đăng nhập đều dùng được), form liên hệ, các trang chính sách.
- **PWA:** cài đặt lên màn hình chính (có hướng dẫn riêng cho iOS), banner khi mất mạng.

### Nhân viên (`staff`)
- Bảng **Kanban** đơn hàng: Chờ duyệt → Đang chuẩn bị → Đang giao → Hoàn thành. Nhân viên **không được hủy đơn**.
- Xác nhận thanh toán QR, trả lời live chat, xem tin nhắn liên hệ.
- Tạo/duyệt banner, bài viết, story (nội dung nhân viên tạo cho banner cần admin duyệt).

### Quản trị (`admin`)
- **Dashboard:** doanh thu, số đơn, mã giảm giá đã dùng, **top 5 món bán chạy**, biểu đồ tự đổi đơn vị (giờ/ngày/tháng/năm) theo khoảng ngày chọn; cập nhật tức thời qua socket; **xuất Excel và PDF**.
- Quản lý món ăn, danh mục, **cấu hình gợi ý mua kèm**, mã giảm giá (% giảm, trần giảm, đơn tối thiểu, hạn dùng, giới hạn lượt), banner (ảnh/video, vị trí chữ), bài viết, đánh giá (ẩn/ghim), tin nhắn liên hệ, live chat.
- **Người dùng & phân quyền**, thống kê đăng ký mới; **gửi thông báo hàng loạt**.
- **Cài đặt:** thông tin quán, vị trí quán, bảng cước ship (đổi là mọi trình duyệt đang mở cập nhật ngay), tự xóa đơn hoàn thành cũ.
- **Nhật ký hoạt động** (audit trail) mọi thao tác của staff/admin.

### Tự động hóa
- **Chatbot AI (Gemini):** khách nhắn mà **10 giây** không có nhân viên trả lời thì AI trả lời dựa trên thực đơn thật trong CSDL; nhân viên trả lời trước thì AI tự hủy.
- **Cron 02:00 hằng ngày:** xóa đơn `COMPLETED` quá hạn nếu admin bật (mặc định tắt, 90 ngày).
- **Sao lưu MongoDB** hằng ngày, giữ 7 ngày (`deployment/backup.sh`).

---

## 3. Công nghệ

**Backend** (`backend/`): Node.js 20, Express 5, Mongoose 9, Socket.IO 4, JWT, bcryptjs, Multer + Cloudinary, node-cron, google-auth-library, @google/generative-ai, slugify.

**Frontend** (`frontend/`): React 19, Vite 8, Tailwind CSS 3, React Router 7, Redux Toolkit, TanStack Query, Axios, socket.io-client, Recharts, ExcelJS, jsPDF + html2canvas, React-Quill, Leaflet (nạp động), GSAP/Motion/Lenis (hiệu ứng), react-hot-toast.

---

## 4. Cấu trúc thư mục

```text
.
├── backend/
│   ├── server.js                # Khởi động Express + Socket.IO + cron + chatbot
│   ├── createAdmin.js           # Script tạo tài khoản admin mẫu
│   ├── createStaff.js           # Script tạo tài khoản staff mẫu
│   ├── utils/sendEmail.js       # Gửi mail qua Brevo
│   └── src/
│       ├── config/              # db.js (MongoDB), cloudinary.js
│       ├── middleware/          # authMiddleware.js (JWT, RBAC), errorHandler.js
│       ├── models/              # 14 schema Mongoose
│       ├── controllers/         # Logic nghiệp vụ
│       ├── routes/              # Khai báo endpoint
│       ├── services/aiService.js# Gọi Gemini
│       └── utils/adminRealtime.js # Đếm việc cần xử lý & phát qua socket
├── frontend/
│   ├── src/{pages,components,layouts,redux,contexts,hooks,utils}
│   ├── public/                  # sw.js, manifest PWA, icon, âm thanh
│   ├── ARCHITECTURE.md          # Giải thích kiến trúc frontend
│   └── vercel.json              # Rewrite SPA khi deploy Vercel
├── deployment/                  # nginx.conf, ecosystem.config.js (PM2), setup-wsl.sh, backup.sh, restore.sh
├── backups/                     # File sao lưu .tar.gz (sinh ra khi chạy backup.sh)
├── docs/BAO_CAO_DO_AN.md        # Tài liệu hỗ trợ viết báo cáo
└── KICH_BAN_THUYET_TRINH_DEMO_CDTN2.md  # Lệnh vận hành/trình chiếu khi bảo vệ
```

---

## 5. Chạy thử trên máy cá nhân

### Yêu cầu
- Node.js ≥ 18 (khuyến nghị 20 LTS)
- MongoDB (cài cục bộ hoặc dùng MongoDB Atlas)
- Tùy chọn (để dùng đủ tính năng): tài khoản Cloudinary, Brevo, Google Cloud (OAuth), Google AI Studio (Gemini)

### Bước 1 — Backend
```bash
cd backend
npm install
```
Tạo file `backend/.env`:

```env
# Bắt buộc
MONGO_URI=mongodb://127.0.0.1:27017/bandoan
JWT_SECRET=hay_doi_thanh_chuoi_bi_mat_dai
PORT=5000

# Ảnh/video (cần để tạo món, banner, bài viết, avatar, story)
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Email OTP (cần để đăng ký bằng email)
BREVO_API_KEY=
EMAIL_FROM=email_da_xac_thuc_tren_brevo@example.com

# Đăng nhập Google (trùng với VITE_GOOGLE_CLIENT_ID phía frontend)
GOOGLE_CLIENT_ID=

# Chatbot AI (không có key: bot trả lời câu xin lỗi cố định)
GEMINI_API_KEY=

NODE_ENV=development
```
Chạy:
```bash
npm run dev      # nodemon, hoặc: npm start
```
Mở `http://localhost:5000` sẽ thấy dòng "API Hệ thống Bán đồ ăn đang hoạt động!".

### Bước 2 — Tạo tài khoản quản trị / nhân viên
```bash
node createAdmin.js    # boss@dualeofood.com / Admin@123
node createStaff.js    # staff@dualeofood.com / Staff@123
```
> Đây là tài khoản mẫu để dev. **Đổi mật khẩu ngay** nếu đưa lên môi trường thật.

Sau khi đăng nhập admin, vào **Danh mục → Món ăn** để tạo dữ liệu, và **Cài đặt** để đặt vị trí quán/cước ship.

### Bước 3 — Frontend
```bash
cd frontend
npm install
```
Tạo `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=xxxx.apps.googleusercontent.com
```
```bash
npm run dev      # http://localhost:5173
```

| Lệnh (frontend) | Tác dụng |
| :--- | :--- |
| `npm run dev` | Chạy chế độ phát triển |
| `npm run build` | Build production ra `dist/` |
| `npm run preview` | Chạy thử bản build |
| `npm run lint` | Kiểm tra ESLint |

---

## 6. Triển khai (Ubuntu / WSL2 + Nginx + PM2)

```bash
bash deployment/setup-wsl.sh                 # cài nginx, node 20, pm2, mongo-tools; nạp cấu hình nginx
cd frontend && npm run build && cd ..        # tạo frontend/dist
pm2 start deployment/ecosystem.config.js     # backend ở chế độ cluster, cổng 5000
pm2 save
curl -I http://localhost                     # kiểm tra: 200 OK
curl -I http://localhost/api/products        # kiểm tra proxy API
```

- Nginx phục vụ `frontend/dist`, chuyển `/api/` và `/socket.io/` sang cổng 5000, bật gzip.
- **Lưu ý:** đường dẫn trong `nginx.conf`, `ecosystem.config.js` và các script `.sh` đang trỏ tới `/mnt/c/Users/ADMIN/Desktop/test-bandoan/...`. Clone về máy khác cần sửa lại các đường dẫn này.
- Số worker PM2 đặt trong `ecosystem.config.js` (`instances`).
- Sao lưu: `bash deployment/backup.sh` · Phục hồi: `bash deployment/restore.sh backups/backup_YYYYMMDD_HHMMSS.tar.gz` (**ghi đè dữ liệu hiện tại**).
- Lịch sao lưu tự động cài bằng `crontab` (ví dụ `0 2 * * * bash /đường/dẫn/deployment/backup.sh`).
- Kịch bản lệnh khi bảo vệ: [KICH_BAN_THUYET_TRINH_DEMO_CDTN2.md](KICH_BAN_THUYET_TRINH_DEMO_CDTN2.md).

---

## 7. Phân quyền (RBAC)

| Hành động | Khách | Nhân viên | Admin |
| :--- | :---: | :---: | :---: |
| Xem thực đơn, blog, mã giảm giá | ✔ | ✔ | ✔ |
| Đặt hàng, tự hủy đơn `PENDING` | ✔ | – | – |
| Xem toàn bộ đơn, chuyển `PROCESSING/DELIVERING/COMPLETED` | – | ✔ | ✔ |
| Hủy đơn bất kỳ | – | ✘ | ✔ |
| Xác nhận thanh toán QR | – | ✔ | ✔ |
| Live chat, tin nhắn liên hệ | – | ✔ | ✔ |
| Xóa tin nhắn | – | ✘ | ✔ |
| Duyệt bài viết/story/banner, ẩn-ghim đánh giá | – | ✔ | ✔ |
| Quản lý món, danh mục, mã giảm giá, người dùng, cài đặt, thống kê, nhật ký | – | ✘ | ✔ |

Quyền được kiểm tra **hai lớp**: route phía frontend (`RoleBasedRoute`) và middleware phía backend (`verifyToken` + `authorizeRoles`). Lớp backend mới là lớp bảo vệ thực sự.

---

## 8. Luồng nghiệp vụ chính

### Đặt hàng
```mermaid
sequenceDiagram
    participant K as Khách
    participant API as Backend
    participant S as Staff/Admin
    K->>API: POST /api/orders (giỏ + địa chỉ + GPS)
    API->>API: Tính lại giá từ DB (size, topping), kiểm tra voucher, tính tiền
    alt Tiền mặt
        API-->>S: socket new_order (trạng thái PENDING)
    else QR
        API-->>K: đơn AWAITING_PAYMENT, hiện mã VietQR
        S->>API: PUT /orders/:id/confirm-payment
        API-->>K: socket payment_confirmed
        API-->>S: socket new_order (PENDING)
    end
    S->>API: PUT /orders/:id/status
    API-->>K: socket order_status_updated + thông báo
```
Vòng đời: `AWAITING_PAYMENT → PENDING → PROCESSING → DELIVERING → COMPLETED`, hoặc `CANCELLED`.

Điểm an toàn: **server không tin giá do client gửi** — đơn giá, giảm giá, hạn/lượt dùng voucher đều được tính lại ở backend.

### Live chat + AI
1. Khách gửi tin qua socket → lưu `ChatConversation`, báo cho phòng `admin_room`.
2. Đặt hẹn giờ 10 giây. Hết giờ mà chưa có nhân viên trả lời → Gemini trả lời theo thực đơn hiện có.
3. Nhân viên gửi tin → hủy hẹn giờ AI.

### Kiểm duyệt nội dung
Bài viết/Story do khách đăng ở trạng thái `pending`; admin/staff duyệt (`approved`) hoặc từ chối (`rejected`) và khách nhận thông báo kết quả. Bài của admin được duyệt sẵn.

---

## 9. API tóm tắt

Tiền tố `/api`. Ký hiệu: 🔓 công khai · 🔑 cần đăng nhập · 👷 staff/admin · 👑 admin.

| Nhóm | Endpoint chính |
| :--- | :--- |
| **auth** | 🔓 `POST /auth/register`, `/verify-otp`, `/login`, `/google-login`, `/forgot-password-otp`, `/reset-password-otp` |
| **products** | 🔓 `GET /products`, `/products/:id`, `/products/pinned/all`, `/products/upsell-suggestions` · 🔑 `POST /products/:id/reviews` · 👷 ẩn/ghim đánh giá, `GET /products/reviews/all` · 👑 tạo/sửa/xóa món, `PUT /:id/pin`, `PUT /:id/upsell`, `GET /stats/reviews` |
| **categories** | 🔓 `GET` · 👑 `POST/PUT/DELETE` (không xóa được nếu còn món) |
| **orders** | 🔑 `POST /orders`, `GET /my-orders`, `PUT /my-orders/:id/cancel` · 👷 `GET /orders`, `PUT /:id/status`, `PUT /:id/confirm-payment`, `GET /count/pending`, `GET /user/:userId` · 👑 `GET /stats/dashboard` |
| **coupons** | 🔓 `POST /coupons/verify`, `GET /coupons` · 👑 CRUD |
| **vouchers** | 🔑 `POST /vouchers/save`, `GET /vouchers/my-vouchers` |
| **users** | 🔑 hồ sơ, avatar, đổi mật khẩu, sổ địa chỉ (thêm/sửa/xóa/mặc định), `my-reviews`, `my-article-comments` · 👷 `GET /users/:id` · 👑 danh sách, đổi role, xóa, `stats` |
| **articles** | 🔓 `GET` (có `:slug`) · 🔑 tạo, clap/unclap, bình luận, `my-articles` · 👷 ẩn/ghim bình luận · 👑 sửa/duyệt |
| **stories** | 🔓 `GET` · 🔑 tạo, `my-stories`, xóa của mình · 👷 duyệt, ẩn/hiện, ghim, sửa |
| **banners** | 🔓 `GET` · 👷 tạo/sửa · 👑 xóa |
| **notifications** | 🔑 danh sách, đã đọc, xóa · 👑 `POST /broadcast` · 👷 `GET /admin-pending-counts` |
| **messages** | 🔓 `POST` (form liên hệ) · 👷 xem/đánh dấu · 👑 xóa |
| **chats** | 🔓 `GET /chats/history` · 👷 danh sách/chi tiết/đánh dấu đã đọc |
| **settings** | 🔓 `GET /settings/public` · 👑 `/orders`, `/general` |
| **activity-logs** | 👑 `GET /`, `/stats` |

### Sự kiện Socket.IO
| Sự kiện | Hướng | Ý nghĩa |
| :--- | :--- | :--- |
| `join_chat`, `customer_send_message` | khách → server | Vào phòng chat / gửi tin |
| `support_send_message` | staff → server | Nhân viên trả lời |
| `receive_message`, `new_chat_message` | server → client | Tin nhắn mới |
| `new_order`, `order_status_updated`, `payment_confirmed` | server → client | Vòng đời đơn hàng |
| `new_notification` | server → khách | Thông báo cá nhân |
| `admin_pending_counts`, `update_pending_orders_count`, `new_admin_notification`, `dashboard_updated` | server → admin/staff | Số việc cần xử lý, cập nhật dashboard |
| `shipping_config_updated`, `settings_updated` | server → tất cả | Đồng bộ cài đặt |

Mỗi socket có token hợp lệ sẽ vào phòng riêng theo `userId`; staff/admin vào thêm `admin_room`.

---

## 10. Mô hình dữ liệu (14 collection)

`User` · `Product` (nhúng `reviews`, `sizes`, `toppings`, `upsellProducts`) · `Category` · `Order` (nhúng `items`) · `Coupon` · `UserVoucher` · `Notification` · `Article` (nhúng `comments`) · `Story` · `Banner` · `ChatConversation` (nhúng `messages`) · `Message` (liên hệ) · `ActivityLog` · `Setting` (cặp key–value linh hoạt).

Sơ đồ quan hệ và mô tả từng trường xem trong [docs/BAO_CAO_DO_AN.md](docs/BAO_CAO_DO_AN.md).

---

## 11. Hạn chế đã biết (nên xử lý trước khi chạy thật)

Phần này ghi thẳng để người đọc không bị bất ngờ:

1. **Bí mật mặc định:** nếu thiếu `JWT_SECRET`, server dùng chuỗi mặc định có trong mã nguồn → luôn đặt biến môi trường.
2. **Tài khoản mẫu** trong `createAdmin.js`/`createStaff.js` dùng mật khẩu cố định.
3. **Thông tin ngân hàng** cho mã QR được viết cứng trong `frontend/src/pages/checkout/Checkout.jsx`; nên chuyển sang cài đặt của admin.
4. **Thanh toán QR xác nhận thủ công** (nhân viên đối chiếu sao kê). Chưa tích hợp cổng thanh toán tự động (VNPay/MoMo mới chỉ có chỗ cấu hình, chưa dùng).
5. **CORS Socket.IO mở (`*`)**, `GET /api/coupons` công khai, chưa có giới hạn tần suất (rate limit) cho đăng nhập/OTP.
6. **Hủy đơn không hoàn lại lượt dùng voucher**; việc tăng `usageCount` chưa nằm trong transaction nên có thể vượt giới hạn khi nhiều người đặt cùng lúc.
7. **Chưa có test tự động** (unit/integration).
8. Trường `phone`, `address` được gửi khi đăng ký nhưng schema `User` không lưu (địa chỉ nằm ở sổ địa chỉ).
9. Cước ship được tính ở **frontend** và gửi lên; backend nhận `shippingFee` từ client mà chưa tính lại.
10. Backend chạy nhiều worker (PM2 cluster) nhưng Socket.IO chưa có adapter dùng chung (Redis) và các `Map` hẹn giờ chatbot nằm trong bộ nhớ từng worker → khi chạy nhiều worker cần sticky session hoặc Redis adapter để realtime/AI hoạt động ổn định.

---

## 12. Tài liệu liên quan
- [frontend/README.md](frontend/README.md) — chi tiết giao diện, danh sách trang
- [frontend/ARCHITECTURE.md](frontend/ARCHITECTURE.md) — kiến trúc frontend
- [docs/BAO_CAO_DO_AN.md](docs/BAO_CAO_DO_AN.md) — khung và nội dung báo cáo đồ án
- [KICH_BAN_THUYET_TRINH_DEMO_CDTN2.md](KICH_BAN_THUYET_TRINH_DEMO_CDTN2.md) — kịch bản demo

## 13. Giấy phép
Dự án học thuật. Chưa chọn giấy phép mã nguồn mở; liên hệ tác giả trước khi tái sử dụng.
