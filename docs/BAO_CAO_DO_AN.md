# TÀI LIỆU HỖ TRỢ VIẾT BÁO CÁO ĐỒ ÁN TỐT NGHIỆP
**Đề tài:** Xây dựng website đặt món ăn trực tuyến DualeoFood (React – Node.js – MongoDB, thời gian thực, tích hợp chatbot AI)

> Cách dùng: mỗi chương dưới đây là **nội dung đã trích từ mã nguồn thật** để bạn chép/diễn đạt lại theo mẫu của trường. Mục có dấu ⚠️ là chỗ **bạn phải tự điền** (số liệu, ảnh chụp, tên GVHD…) vì không thể suy ra từ mã nguồn. Đừng chép số liệu kiểm thử mẫu nếu bạn chưa tự chạy.

---

## MỤC LỤC ĐỀ XUẤT

- Lời cam đoan, Lời cảm ơn, Tóm tắt (Abstract), Mục lục, Danh mục hình/bảng/từ viết tắt
- **Chương 1.** Giới thiệu đề tài
- **Chương 2.** Cơ sở lý thuyết và công nghệ
- **Chương 3.** Phân tích và thiết kế hệ thống
- **Chương 4.** Cài đặt và triển khai
- **Chương 5.** Kiểm thử và đánh giá
- **Chương 6.** Kết luận và hướng phát triển
- Tài liệu tham khảo, Phụ lục

---

## CHƯƠNG 1. GIỚI THIỆU ĐỀ TÀI

### 1.1 Lý do chọn đề tài
- Nhu cầu đặt món trực tuyến tăng; quán nhỏ khó có hệ thống riêng, phải phụ thuộc ứng dụng trung gian (chiết khấu cao, không sở hữu dữ liệu khách).
- Các hệ thống đơn giản thường thiếu: cập nhật đơn **thời gian thực**, phân quyền nhân viên/quản trị, hỗ trợ khách tức thì, tính phí giao hàng theo **quãng đường thực**.
- Đề tài xây dựng hệ thống trọn vẹn cho một cửa hàng: phía khách, phía nhân viên, phía quản trị.

### 1.2 Mục tiêu
1. Cho phép khách xem thực đơn, tùy biến món (size/topping), đặt hàng và thanh toán (tiền mặt, QR).
2. Cho phép nhân viên xử lý đơn theo quy trình, chat hỗ trợ khách thời gian thực.
3. Cho phép quản trị viên quản lý toàn bộ danh mục, khuyến mãi, người dùng, nội dung, xem thống kê và nhật ký thao tác.
4. Tự động hóa: chatbot AI trả lời khi chưa có nhân viên, sao lưu dữ liệu, dọn đơn cũ.
5. Triển khai được trên máy chủ Linux với Nginx + PM2, có thể cài như ứng dụng di động (PWA).

### 1.3 Đối tượng và phạm vi
- **Đối tượng sử dụng:** khách hàng (kể cả khách vãng lai khi chat), nhân viên, quản trị viên của **một** cửa hàng.
- **Trong phạm vi:** đặt hàng, thanh toán tiền mặt/QR thủ công, giao hàng nội bộ, khuyến mãi, blog/story có kiểm duyệt, chat, thống kê.
- **Ngoài phạm vi:** cổng thanh toán tự động, ứng dụng tài xế riêng, đa chi nhánh, quản lý kho nguyên liệu, ứng dụng native.

### 1.4 Phương pháp thực hiện
Khảo sát website đặt món hiện có → xác định yêu cầu → thiết kế (use case, ERD, kiến trúc) → lập trình lặp theo từng mô-đun (lịch sử commit từ 08/2026 đến 12/2026) → kiểm thử thủ công → triển khai thử trên Ubuntu (WSL2).

### 1.5 Bố cục báo cáo
Tóm tắt từng chương (viết sau cùng).

---

## CHƯƠNG 2. CƠ SỞ LÝ THUYẾT VÀ CÔNG NGHỆ

Với mỗi công nghệ viết: **là gì → vì sao chọn → dùng ở đâu trong đề tài**.

| Công nghệ | Dùng để làm gì trong đề tài |
| :--- | :--- |
| **Node.js + Express 5** | Xây REST API, middleware xác thực/phân quyền, xử lý lỗi tập trung (`errorHandler.js`) |
| **MongoDB + Mongoose** | CSDL dạng tài liệu; dùng *embedded document* cho dữ liệu luôn đọc cùng nhau (món–đánh giá, đơn–các dòng hàng, hội thoại–tin nhắn); dùng *aggregation* cho thống kê |
| **React 19 + Vite** | Giao diện SPA, build nhanh |
| **Tailwind CSS** | Dựng giao diện responsive nhất quán |
| **Redux Toolkit** | Giỏ hàng + trạng thái modal đăng nhập; middleware tự lưu giỏ hàng vào localStorage |
| **TanStack Query** | Cache/đồng bộ dữ liệu từ server |
| **React Router 7** | Định tuyến, bảo vệ route theo vai trò |
| **JWT (JSON Web Token)** | Xác thực phi trạng thái; payload `{id, role}`, hạn 30 ngày |
| **bcrypt (bcryptjs)** | Băm mật khẩu (salt 10) |
| **OTP qua email (Brevo)** | Xác thực email khi đăng ký, khôi phục mật khẩu |
| **Google OAuth 2.0** | Đăng nhập bằng Google; backend xác minh `idToken`, liên kết tài khoản theo email |
| **Socket.IO (WebSocket)** | Đẩy đơn hàng/thông báo/chat tức thời; dùng *room* theo user và `admin_room` |
| **Cloudinary + Multer** | Lưu ảnh/video trên đám mây, upload trực tiếp qua `multer-storage-cloudinary` |
| **Google Gemini API** | Chatbot tư vấn món dựa trên thực đơn (kỹ thuật *prompt có ngữ cảnh*; thử lần lượt nhiều model dự phòng) |
| **OpenStreetMap: Leaflet, Nominatim, OSRM** | Chọn vị trí, đổi tọa độ ↔ địa chỉ, tính quãng đường lái xe (dự phòng Haversine × 1,25) |
| **VietQR** | Sinh ảnh QR chuyển khoản theo số tiền & nội dung |
| **node-cron** | Tác vụ định kỳ 02:00 dọn đơn cũ |
| **PWA (Service Worker, manifest)** | Cài lên màn hình, chạy offline phần vỏ ứng dụng; API & socket luôn *network-only* |
| **Nginx** | Web server tĩnh + reverse proxy + gzip + chuyển tiếp WebSocket |
| **PM2** | Quản lý tiến trình, chế độ *cluster* nhiều worker, tự khởi động lại |
| **mongodump / mongorestore, cron Linux** | Sao lưu / phục hồi |
| **Thư viện báo cáo** | ExcelJS, jsPDF + html2canvas xuất báo cáo/hóa đơn |

Khái niệm nên trình bày thêm: REST, SPA, RBAC, JWT vs Session, WebSocket vs HTTP polling, NoSQL vs SQL (vì sao chọn embedded), Reverse proxy, PWA.

---

## CHƯƠNG 3. PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG

### 3.1 Tác nhân (Actor)
| Tác nhân | Mô tả |
| :--- | :--- |
| Khách vãng lai | Xem thực đơn, blog, khuyến mãi; chat hỗ trợ (định danh bằng `guestId`) |
| Khách hàng | Mọi quyền của khách vãng lai + đặt hàng, ví voucher, đánh giá, đăng bài/story… |
| Nhân viên | Xử lý đơn, hỗ trợ khách, duyệt nội dung |
| Quản trị viên | Toàn quyền hệ thống |
| Hệ thống ngoài | Google, Brevo, Cloudinary, Gemini, OSM/OSRM, VietQR |

### 3.2 Yêu cầu chức năng
Bám theo mục 2 của [README](../README.md). Gợi ý đánh mã: `FR-01 Đăng ký`, `FR-02 Đăng nhập`, … Mỗi mã ghi: mô tả – tác nhân – màn hình – API.

| Mã | Chức năng | Tác nhân | API chính |
| :--- | :--- | :--- | :--- |
| FR-01 | Đăng ký + OTP | Khách | `POST /auth/register`, `/auth/verify-otp` |
| FR-02 | Đăng nhập mật khẩu/Google | Khách | `/auth/login`, `/auth/google-login` |
| FR-03 | Quên mật khẩu | Khách | `/auth/forgot-password-otp`, `/auth/reset-password-otp` |
| FR-04 | Xem/lọc/tìm thực đơn | Mọi người | `GET /products` |
| FR-05 | Chọn size/topping, giỏ hàng | Khách | (client) + `GET /products/:id` |
| FR-06 | Gợi ý mua kèm | Khách | `GET /products/upsell-suggestions` |
| FR-07 | Đặt hàng + tính cước | Khách | `POST /orders` |
| FR-08 | Thanh toán QR + xác nhận | Khách, Staff | `PUT /orders/:id/confirm-payment` |
| FR-09 | Theo dõi / hủy đơn | Khách | `GET /orders/my-orders`, `PUT …/cancel` |
| FR-10 | Mã giảm giá & ví voucher | Khách | `/coupons/verify`, `/vouchers/*` |
| FR-11 | Đánh giá món | Khách | `POST /products/:id/reviews` |
| FR-12 | Blog, clap, bình luận, gửi bài | Khách | `/articles/*` |
| FR-13 | Story (đăng, kiểm duyệt) | Khách, Staff | `/stories/*` |
| FR-14 | Live chat + AI | Khách, Staff | Socket.IO, `/chats/*` |
| FR-15 | Thông báo realtime | Khách | `/notifications`, socket `new_notification` |
| FR-16 | Sổ địa chỉ, hồ sơ, avatar | Khách | `/users/*` |
| FR-17 | Kanban xử lý đơn | Staff | `PUT /orders/:id/status` |
| FR-18 | Quản lý món/danh mục/upsell | Admin | `/products`, `/categories` |
| FR-19 | Quản lý mã giảm giá | Admin | `/coupons` |
| FR-20 | Quản lý banner, bài viết, đánh giá | Admin/Staff | `/banners`, `/articles`, `/products/reviews/*` |
| FR-21 | Quản lý người dùng & phân quyền | Admin | `/users` |
| FR-22 | Thống kê & xuất báo cáo | Admin | `GET /orders/stats/dashboard` |
| FR-23 | Cài đặt cửa hàng, cước ship, tự xóa đơn | Admin | `/settings/*` |
| FR-24 | Nhật ký hoạt động | Admin | `/activity-logs` |
| FR-25 | Thông báo hàng loạt | Admin | `POST /notifications/broadcast` |

### 3.3 Yêu cầu phi chức năng
- **Bảo mật:** băm mật khẩu, JWT, RBAC hai lớp, xác minh Google `idToken` ở server, server tự tính lại giá/giảm giá, không tiết lộ email có tồn tại hay không khi quên mật khẩu.
- **Hiệu năng:** phân trang, `Promise.all` cho truy vấn song song, aggregation `$facet`, index cho `ActivityLog` và `UserVoucher`, chạy cluster nhiều worker.
- **Tin cậy:** PM2 tự khởi động lại (giới hạn RAM 500 MB/worker), sao lưu hằng ngày giữ 7 ngày.
- **Khả dụng:** responsive, PWA, cảnh báo mất mạng.
- **Bảo trì:** tách `routes / controllers / models / services`, ghi nhật ký thao tác.

### 3.4 Biểu đồ Use Case
⚠️ Vẽ bằng draw.io/StarUML theo bảng 3.2. Gợi ý nhóm: *Khách* (FR-01…16), *Nhân viên* (FR-14, 17, 20 một phần), *Quản trị* (FR-18…25). Quan hệ `<<include>>`: Đặt hàng include Tính cước, Áp mã; `<<extend>>`: Đặt hàng extend Thanh toán QR.

### 3.5 Kiến trúc hệ thống
Dùng sơ đồ trong README (mục 1). Giải thích:
- **Client–Server 3 tầng:** Trình bày (React) – Nghiệp vụ (Express controllers) – Dữ liệu (MongoDB).
- Nginx đứng trước: tĩnh + proxy `/api` + proxy `/socket.io`.
- Kênh **hai chiều** (Socket.IO) song song kênh yêu cầu–phản hồi (REST).

### 3.6 Thiết kế cơ sở dữ liệu

#### 3.6.1 Sơ đồ quan hệ

```mermaid
erDiagram
    USER ||--o{ ORDER : "đặt"
    USER ||--o{ USERVOUCHER : "sở hữu"
    COUPON ||--o{ USERVOUCHER : "phát hành"
    USER ||--o{ NOTIFICATION : "nhận"
    USER ||--o{ ARTICLE : "viết"
    USER ||--o{ STORY : "đăng"
    USER ||--o{ ACTIVITYLOG : "thực hiện"
    USER ||--o| CHATCONVERSATION : "có"
    CATEGORY ||--o{ PRODUCT : "chứa"
    PRODUCT ||--o{ PRODUCT : "upsell"
    ORDER }o--o{ PRODUCT : "items"
    ORDER ||--o{ NOTIFICATION : "liên quan"
```

#### 3.6.2 Mô tả các collection

**User** — `name, email(unique), password, googleId, avatar, role[customer|staff|admin], isActive, hiredAt, isVerified, otp, otpExpires, addresses[{label,name,phone,street,location{lat,lng},isDefault}]`

**Category** — `name(unique), slug(unique), image, isActive`

**Product** — `name, price, description, image, category→Category, isPinned, sizes[{name,priceOffset}], toppings[{name,price}], upsellProducts→Product[], reviews[{user,name,avatar,rating,comment,isHidden,isPinned}], averageRating, numReviews`

**Order** — `user→User, items[{product,quantity,price,size{name,priceOffset},toppings[],note}], totalAmount, discountAmount, shippingFee, distanceKm, finalAmount, paymentMethod[CASH|QR_CODE], customerInfo{name,phone,address,note,location}, status[AWAITING_PAYMENT|PENDING|PROCESSING|DELIVERING|COMPLETED|CANCELLED]`

**Coupon** — `code(unique), discountPercent, maxDiscountAmount, minOrderValue, expiryDate, isActive, usageLimit(null=vô hạn), usageCount`

**UserVoucher** — `user, coupon, isUsed, usedAt`; **chỉ mục duy nhất (user, coupon)** chống lưu trùng.

**Notification** — `user, title, content, type[ORDER_UPDATE|PROMOTION|SYSTEM|ARTICLE_*|STORY_*], orderId, articleId, storyId, link, isRead`

**Article** — `title, slug(unique), thumbnail, content(HTML), author, tags, views, isPublished, status[pending|approved|rejected], claps, clappedBy[], comments[{user,name,avatar,content,isHidden,isPinned}]`

**Story** — `title, caption, image, imagePublicId, user, author, avatar, btnText, link, status, isPublished, isPinned, viewsCount`

**Banner** — `title, subtitle, buttonText, posX, posY, textAlign, image, linkUrl, mediaType[image|video], showContent, isActive, status, order`

**ChatConversation** — `guestId, userId, customerName, status[active|closed], hasUnreadAdmin, messages[{sender[customer|support|ai], content, timestamp, isRead}]`

**Message** (liên hệ) — `name, phone, content, isRead`

**ActivityLog** — `user, action(enum 25 loại), description, targetModel, targetId, metadata`; index `(user, createdAt)`, `(action, createdAt)`.

**Setting** — `key(unique), value(Mixed)`; hai khóa dùng: `orderSettings` (tự xóa đơn), `generalSettings` (thông tin quán, vùng phục vụ, `shippingConfig`, cổng thanh toán).

> Điểm nên bàn trong báo cáo: vì sao **nhúng** `reviews` vào Product (đọc cùng sản phẩm, số lượng vừa phải) nhưng lưu `Order` riêng; vì sao `Order.items.price` lưu **giá chốt** (giá món sau này đổi không làm sai đơn cũ).

### 3.7 Thiết kế xử lý (thuật toán / nghiệp vụ trọng tâm)

**a) Tính tiền đơn hàng (phía server — `orderController.createOrder`)**
1. Kiểm tra có tọa độ GPS.
2. Lấy tất cả sản phẩm một lần (`$in`), dựng `Map`.
3. Với mỗi dòng: `đơn giá = giá món + priceOffset(size) + Σ giá topping` — **đọc từ DB**, không tin giá client.
4. `totalAmount = Σ đơn giá × số lượng`.
5. Voucher (ví hoặc nhập tay): kiểm hạn, đơn tối thiểu, lượt dùng → `giảm = min(total × %/100, mức giảm tối đa)`.
6. `finalAmount = total + phí ship − giảm`.
7. Trạng thái đầu: `QR_CODE → AWAITING_PAYMENT`, `CASH → PENDING`.
8. Lưu đơn, đánh dấu voucher đã dùng, tăng `usageCount`, tạo thông báo, phát socket.

**b) Tính cước giao hàng (frontend `calculateShippingFee`, cấu hình do admin)**
Mặc định: trong 3 km miễn phí; km đầu tiên vượt mức = 10.000 đ; mỗi km tiếp theo +5.000 đ; làm tròn nghìn; tối đa 25 km (vượt thì cảnh báo ngoài vùng). Quãng đường lấy từ OSRM (timeout 4 giây), nếu lỗi dùng Haversine × 1,25.

**c) Gợi ý mua kèm 3 tầng (`getUpsellSuggestions`, tối đa 8 món)**
1. Món admin cấu hình `upsellProducts` của các món trong giỏ.
2. Nếu thiếu: món thuộc danh mục phụ (nước/ăn vặt/tráng miệng…, nhận dạng bằng regex) sắp theo đánh giá; nếu không có danh mục như vậy thì lấy món ≤ 40.000 đ.
3. Vẫn thiếu: món ghim / điểm cao.
Luôn loại món đã có trong giỏ.

**d) Chatbot AI**: khi khách nhắn, đặt `setTimeout(10s)` theo từng hội thoại; hết giờ → nạp thực đơn từ DB đưa vào *system prompt* (quy tắc: không bịa món, trả lời <50 từ, xưng "Dạ") → gọi Gemini, thử lần lượt `gemini-3.6-flash → 2.5-flash → 2.0-flash → 1.5-flash → flash`; thất bại hết thì trả câu xin lỗi cố định. Nhân viên trả lời trước thì `clearTimeout`.

**e) Thống kê doanh thu**: aggregation `$facet` chạy song song 3 pipeline (tổng quan, doanh thu theo thời gian, top 5 bán chạy). Đơn vị gom nhóm tự đổi: ≤2 ngày → giờ, ≤62 ngày → ngày, ≤366 ngày → tháng, lớn hơn → năm; múi giờ `Asia/Ho_Chi_Minh`; loại đơn `CANCELLED` và `AWAITING_PAYMENT` khỏi doanh thu.

**f) Phân quyền**: `verifyToken` giải mã JWT gắn `req.user`; `authorizeRoles(...)` kiểm tra role; `optionalAuth` cho route công khai có thể nhận biết người đăng nhập. Riêng nhân viên bị giới hạn trong controller: chỉ được chuyển sang `PROCESSING/DELIVERING/COMPLETED`.

**g) Kiểm duyệt nội dung**: máy trạng thái `pending → approved | rejected`; admin đăng thì duyệt sẵn; kết quả gửi thông báo cho tác giả.

### 3.8 Sơ đồ tuần tự gợi ý vẽ
1. Đăng ký + OTP. 2. Đặt hàng tiền mặt. 3. Đặt hàng QR + xác nhận. 4. Live chat + AI. 5. Duyệt bài viết. (Mẫu mermaid cho 2–3 có trong README mục 8.)

### 3.9 Thiết kế giao diện
⚠️ Chèn ảnh chụp (xem danh sách ở mục *Phụ lục A*). Mô tả: bố cục `PublicLayout` (Header + nội dung + Footer, thanh điều hướng đáy trên di động), `AdminLayout` (sidebar + huy hiệu số việc cần xử lý), `StaffLayout`, bảng Kanban, tông màu xanh da trời.

---

## CHƯƠNG 4. CÀI ĐẶT VÀ TRIỂN KHAI

### 4.1 Môi trường & công cụ
Node.js 20, MongoDB, VS Code, Git (47 commit), Postman (⚠️ nếu bạn dùng), Ubuntu 22.04 trên WSL2.

### 4.2 Cấu trúc mã nguồn
Dùng cây thư mục trong README mục 4. Nêu quy ước: backend theo mô hình route → controller → model; frontend theo vai trò (`pages/public|user|staff|admin`) và `components/common|features`.

### 4.3 Các kỹ thuật cài đặt đáng nêu
- **Axios interceptor** gắn JWT, tự xóa token khi 401 (`utils/axiosConfig.js`).
- **Giỏ hàng bền vững:** key localStorage riêng cho từng user (`cart_<id>`) và khách (`cart_anonymous`); định danh dòng hàng `productId-size-topping-note`.
- **Tối ưu ảnh Cloudinary:** tự chèn `q_auto,f_auto,dpr_auto` vào URL.
- **Realtime:** `SocketContext` dùng chung một kết nối; xử lý **bfcache** (ngắt/nối lại khi rời/quay lại trang).
- **Service Worker:** cache vỏ ứng dụng, bỏ qua method ≠ GET, API và socket.
- **Xử lý lỗi tập trung:** bắt lỗi trùng khóa (11000) và validation của Mongoose, ẩn stack trace ở production.
- **Email qua HTTP API (Brevo)** thay SMTP vì nền tảng host chặn cổng 587/465 (ghi lại trong lịch sử commit 08/2026).
- **Tự động hoá vận hành:** `ecosystem.config.js`, `nginx.conf`, `setup-wsl.sh`, `backup.sh`, `restore.sh`.

### 4.4 Triển khai
Các bước ở README mục 6. Trong báo cáo mô tả: cài đặt môi trường → build frontend → PM2 cluster → Nginx → UFW (mở 22/80/443) → cron sao lưu. Chụp: `pm2 status`, `nginx -t`, `curl -I`, file backup.

### 4.5 Hướng dẫn sử dụng
Viết theo từng vai trò, mỗi bước kèm ảnh. Tài khoản demo: xem README mục 5.

---

## CHƯƠNG 5. KIỂM THỬ VÀ ĐÁNH GIÁ

> Trong mã nguồn **chưa có test tự động**. Phần này bạn cần tự chạy và điền kết quả — đừng điền số chưa kiểm chứng.

### 5.1 Kịch bản kiểm thử chức năng (mẫu để điền cột Kết quả)
| STT | Chức năng | Bước thực hiện | Kết quả mong đợi | Kết quả thực tế ⚠️ | Đạt? |
| :-: | :--- | :--- | :--- | :--- | :-: |
| 1 | Đăng ký | Nhập email mới + mật khẩu | Nhận mã OTP 6 số qua email | | |
| 2 | OTP sai | Nhập sai mã | Báo "Mã OTP không chính xác!" | | |
| 3 | OTP hết hạn | Nhập sau >10 phút | Báo "Mã OTP đã hết hạn!" | | |
| 4 | Đăng nhập chưa xác thực | Đăng nhập tài khoản chưa OTP | HTTP 403 | | |
| 5 | Đăng nhập Google | Chọn tài khoản Google | Vào hệ thống, `isVerified=true` | | |
| 6 | Thêm giỏ hàng | Cùng món, khác size | 2 dòng riêng | | |
| 7 | Đặt hàng thiếu GPS | Không chọn vị trí | HTTP 400 | | |
| 8 | Chống sửa giá | Gửi `price` thấp bằng Postman | Giá vẫn theo DB | | |
| 9 | Mã hết hạn | Áp mã quá hạn | Báo hết hạn | | |
| 10 | Mã hết lượt | `usageCount ≥ usageLimit` | Báo hết lượt | | |
| 11 | Đơn tối thiểu | Giỏ nhỏ hơn `minOrderValue` | Từ chối | | |
| 12 | Lưu mã 2 lần | Bấm lưu mã đã có | Lỗi trùng (unique index) | | |
| 13 | QR | Đặt đơn QR, staff xác nhận | Khách tự chuyển sang trang thành công | | |
| 14 | Hủy đơn | Khách hủy đơn `PROCESSING` | Từ chối; chỉ `PENDING` được hủy | | |
| 15 | Phân quyền staff | Staff gửi `status=CANCELLED` | HTTP 403 | | |
| 16 | Phân quyền khách | Khách gọi `/api/users` | HTTP 403 | | |
| 17 | Realtime | Khách đặt đơn | Admin/Staff nghe chuông và đơn hiện ngay | | |
| 18 | Chat AI | Khách nhắn, không ai trả lời | Sau ~10 giây AI trả lời | | |
| 19 | Chat — staff trả lời | Staff trả lời trong 10 giây | AI không gửi | | |
| 20 | Duyệt bài | Khách gửi bài | Trạng thái `pending`, admin được báo | | |
| 21 | Xóa danh mục có món | Admin xóa | Từ chối, báo số món | | |
| 22 | Ship | Chọn điểm >25 km | Cảnh báo ngoài vùng | | |
| 23 | Sao lưu/phục hồi | Chạy `backup.sh`, `restore.sh` | Có file `.tar.gz`; dữ liệu khôi phục | | |

### 5.2 Kiểm thử chịu tải
Script trong kịch bản demo gửi **50 request song song** tới `/api/products` và kiểm tra tất cả trả `200`, `pm2 status` không có restart (`↺ = 0`).
⚠️ Ghi rõ: cấu hình PM2 khi đo (số worker), cấu hình máy, thời gian, kết quả. **Lưu ý không nhất quán cần xử lý:** `deployment/ecosystem.config.js` hiện đặt `instances: 4` (thay đổi chưa commit), trong khi `KICH_BAN_THUYET_TRINH_DEMO_CDTN2.md` nói 12 worker. Chọn một con số đúng với lần đo thực tế rồi thống nhất ở cả hai nơi. Muốn số liệu thuyết phục hơn, dùng công cụ như `autocannon`/`k6` và báo cáo req/s, độ trễ p95.

### 5.3 Đánh giá
- **Ưu điểm:** nghiệp vụ đầy đủ, realtime, phân quyền rõ, giá tính ở server, triển khai & sao lưu tự động, AI hỗ trợ, PWA.
- **Hạn chế:** lấy từ README mục 11 (viết thẳng, hội đồng thường hỏi đúng chỗ này).

---

## CHƯƠNG 6. KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN

### 6.1 Kết quả đạt được
Đối chiếu từng mục tiêu ở 1.2: đã hoàn thành gì, minh chứng ở chương nào.

### 6.2 Hạn chế
Trích mục 11 README.

### 6.3 Hướng phát triển (đã bám theo hạn chế thật)
1. Tích hợp cổng thanh toán tự động (VNPay/MoMo — schema cài đặt đã chừa chỗ) và đối soát tự động.
2. Tính lại phí ship ở server; dùng giao dịch (transaction) khi áp voucher; hoàn lượt khi hủy đơn.
3. Redis adapter cho Socket.IO và lưu hẹn giờ chatbot ngoài bộ nhớ để chạy nhiều worker đúng.
4. Rate limit, helmet, siết CORS, xoay vòng khóa JWT, refresh token.
5. Viết kiểm thử tự động (Jest + Supertest; Playwright cho giao diện), CI/CD.
6. Ứng dụng tài xế + theo dõi vị trí giao hàng trực tiếp trên bản đồ.
7. Gợi ý món cá nhân hóa bằng lịch sử mua; chatbot hiểu giỏ hàng và đặt hộ.
8. Đa chi nhánh, quản lý tồn kho, điểm thưởng thành viên.

---

## TÀI LIỆU THAM KHẢO (gợi ý các nguồn chính thống để trích dẫn)
- Express — https://expressjs.com
- MongoDB Manual — https://www.mongodb.com/docs/manual/
- Mongoose — https://mongoosejs.com/docs/
- React — https://react.dev
- Socket.IO — https://socket.io/docs/v4/
- RFC 7519 (JSON Web Token) — https://www.rfc-editor.org/rfc/rfc7519
- Google Identity (Sign in with Google) — https://developers.google.com/identity
- Gemini API — https://ai.google.dev/gemini-api/docs
- OSRM — https://project-osrm.org
- Nginx — https://nginx.org/en/docs/
- PM2 — https://pm2.keymetrics.io/docs/
- MDN: Progressive Web Apps — https://developer.mozilla.org/docs/Web/Progressive_web_apps

⚠️ Kiểm tra lại từng đường dẫn và ngày truy cập trước khi đưa vào báo cáo.

---

## PHỤ LỤC

### A. Danh sách ảnh chụp cần có (đề xuất 20)
1 Trang chủ · 2 Thực đơn · 3 Chi tiết món (size/topping) · 4 Giỏ hàng + gợi ý mua kèm · 5 Thanh toán + bản đồ + cước · 6 Mã QR · 7 Đặt hàng thành công · 8 Đơn của tôi · 9 Ví voucher · 10 Live chat khách · 11 AI trả lời · 12 Kanban staff · 13 Dashboard · 14 Quản lý món · 15 Cấu hình upsell · 16 Quản lý người dùng · 17 Cài đặt cước ship · 18 Nhật ký hoạt động · 19 `pm2 status` + `nginx -t` · 20 Thư mục `backups/`.

### B. Bảng tổng hợp API
Xem README mục 9.

### C. Từ viết tắt
API, JWT, RBAC, SPA, PWA, OTP, REST, CORS, CRUD, GPS, OSRM, OSM, QR, COD, ERD, UI/UX.

### D. Câu hỏi hội đồng thường gặp và hướng trả lời
| Câu hỏi | Ý trả lời (đúng với mã nguồn) |
| :--- | :--- |
| Vì sao MongoDB mà không phải SQL? | Dữ liệu phân cấp (đơn–dòng hàng, món–đánh giá), schema linh hoạt cho cài đặt; đổi lại không có transaction đa bảng mặc định → hạn chế đã nêu |
| Làm sao chống khách sửa giá? | Server tính lại từ DB (`createOrder`) |
| Phân quyền thế nào? | JWT mang `role`; `authorizeRoles` ở backend; `RoleBasedRoute` ở frontend chỉ để điều hướng UX |
| Realtime hoạt động ra sao? | Socket.IO, phòng theo `userId` và `admin_room`, xác thực token ở handshake |
| AI có bịa món không? | Prompt ép chỉ dùng thực đơn nạp từ DB; vẫn là xác suất, có nhân viên thay thế |
| QR có tự xác nhận không? | Không, nhân viên đối chiếu thủ công — nêu rõ là hạn chế và hướng phát triển |
| Mất dữ liệu thì sao? | `backup.sh` mỗi ngày giữ 7 ngày, `restore.sh` phục hồi |
| Chạy nhiều worker có vấn đề gì? | Socket.IO/hẹn giờ AI cần sticky session hoặc Redis adapter (hạn chế #10) |
| Bảo mật còn thiếu gì? | Rate limit, helmet, CORS chặt, secret bắt buộc (mục 11 README) |
