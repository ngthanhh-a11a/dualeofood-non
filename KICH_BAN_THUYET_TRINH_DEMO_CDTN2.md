# KỊCH BẢN THUYẾT TRÌNH & THAO TÁC TỪ ĐẦU ĐẾN KẾT THÚC (CĐTN2)

**Thời lượng dự kiến:** 7 – 9 phút  
**Nguyên tắc trình bày:** Đi từ **Slide lý thuyết (Canva)** $\rightarrow$ **Mở Ubuntu WSL2 nói & chạy trực tiếp** $\rightarrow$ **Quay lại Slide cảm ơn**. Mọi câu lệnh đều tách ngắn từng dòng, dễ bấm, không gộp chuỗi dài.

---

## PHẦN 1: CHUẨN BỊ MỞ SẴN TRƯỚC KHI BẮT ĐẦU (3 PHÚT TRƯỚC GIỜ BẢO VỆ)

### Bước 1: Mở Ubuntu và bật các dịch vụ
Mở **Windows Terminal** (hoặc PowerShell), gõ lần lượt từng lệnh ngắn sau:

1. Vào môi trường Ubuntu:
   ```powershell
   wsl -d Ubuntu
   ```
2. Di chuyển vào thư mục dự án:
   ```bash
   cd /mnt/c/Users/ADMIN/Desktop/test-bandoan
   ```
3. Khởi động Nginx:
   ```bash
   sudo systemctl start nginx
   ```
4. Khởi động Backend bằng PM2:
   ```bash
   pm2 start deployment/ecosystem.config.js
   ```
5. Kiểm tra nhanh Web đã lên chưa (phải thấy `200 OK`):
   ```bash
   curl -I http://localhost
   ```
6. Kiểm tra nhanh API đã thông chưa (phải thấy `200 OK`):
   ```bash
   curl -I http://localhost/api/products
   ```

### Bước 2: Bố trí sẵn 2 cửa sổ để chuyển `Alt + Tab` mượt
* **Cửa sổ 1 — Trình duyệt (Chrome / Edge):** Mở sẵn 3 tab theo thứ tự:
  * **Tab 1:** Slide Canva [Triển khai DuaLeoFood](https://www.canva.com/d/hHwL-4rZCvKI6zX) *(bấm nút **Thuyết trình / Present** toàn màn hình tại Slide 1)*.
  * **Tab 2:** `http://localhost` *(trang chủ Web DuaLeoFood)*.
  * **Tab 3:** `http://localhost/api/products` *(dữ liệu JSON trả về từ API)*.
* **Cửa sổ 2 — Terminal Ubuntu:** Thu gọn hoặc để nguyên cửa sổ vừa gõ ở Bước 1, sẵn sàng bấm `Alt + Tab` sang là gõ lệnh được ngay.

---

## PHẦN 2: KỊCH BẢN BẤM MỞ & LỜI NÓI CHI TIẾT (TỪ SLIDE 1 ĐẾN KẾT THÚC)

### 1. SLIDE 1 — TRANG BÌA & CHÀO HỘI ĐỒNG (30 giây)
* **[THAO TÁC BẤM]:** Đang đứng sẵn ở **Tab 1 (Slide 1 toàn màn hình)**.
* **[LỜI NÓI]:**
  > "Dạ em xin kính chào Thầy Cô trong Hội đồng. Hôm nay nhóm em xin trình bày báo cáo môn **Chuyên đề tốt nghiệp 2** với đề tài **Xây dựng, Triển khai và Quản trị hệ thống Web DuaLeoFood trên nền tảng Linux**.
  >
  > Thay vì chỉ làm giao diện web hoặc đẩy lên dịch vụ tự động có sẵn, trọng tâm của môn học là thiết kế được kiến trúc hệ thống rõ ràng và trực tiếp triển khai, quản trị vận hành hệ thống trên môi trường **Linux Ubuntu**. Sau đây em xin đi nhanh qua phần công nghệ, mô hình xử lý và chuyển sang mở Ubuntu demo thực tế ạ."

---

### 2. SLIDE 2 — CÔNG NGHỆ SỬ DỤNG (45 giây)
* **[THAO TÁC BẤM]:** Bấm phím mũi tên phải `→` (hoặc Click chuột) sang **Slide 2**.
* **[LỜI NÓI]:**
  > "Về công nghệ sử dụng, hệ thống DuaLeoFood được chia làm 3 lớp chính:
  > 1. **Lớp Client (Frontend):** Dùng **React 19**, **Vite 8** và **Tailwind CSS**, tích hợp chuẩn **PWA**, quản lý trạng thái bằng **Redux Toolkit**, **React Query** và **Socket.IO Client**.
  > 2. **Lớp Backend:** Dùng **Node.js** và **Express 5**, xử lý xác thực bảo mật bằng **JWT**, **bcryptjs**, **Google OAuth**, tích hợp lưu ảnh **Cloudinary**, trợ lý **Gemini AI** và kết nối thời gian thực qua **Socket.IO Server**.
  > 3. **Lớp Hạ tầng Linux & CSDL:** Toàn bộ hệ thống được triển khai trên **Ubuntu**, sử dụng **Nginx** làm Web Server và Reverse Proxy, **PM2 Cluster** quản lý tiến trình, tường lửa **UFW** và lưu trữ dữ liệu trên **MongoDB Atlas**."

---

### 3. SLIDE 3 — SƠ ĐỒ KIẾN TRÚC HỆ THỐNG (1 phút)
* **[THAO TÁC BẤM]:** Bấm `→` sang **Slide 3**.
* **[LỜI NÓI]:**
  > "Đây là sơ đồ kiến trúc phân tầng của hệ thống. Mọi truy cập từ trình duyệt người dùng đi qua cổng `80` sẽ gặp **Nginx** đầu tiên. Tại đây Nginx tách làm 2 nhánh định tuyến:
  > - Với các tài nguyên giao diện tĩnh (`/`), Nginx trả trực tiếp bộ build React SPA để đạt tốc độ tải nhanh nhất.
  > - Với các yêu cầu dữ liệu (`/api`) hoặc kết nối thời gian thực (`/socket.io`), Nginx đóng vai trò **Reverse Proxy** chuyển tiếp ngầm vào Backend **PM2 Cluster** đang chạy ở cổng nội bộ `5000`.
  >
  > Thiết kế này giúp ẩn hoàn toàn cổng Backend phía sau Nginx, kết hợp tường lửa **UFW** chỉ mở các cổng chuẩn `22, 80, 443` và giao tiếp bảo mật **TLS** tới MongoDB Atlas."

---

### 4. SLIDE 4 — MÔ HÌNH XỬ LÝ REST API & REALTIME SOCKET.IO (1 phút)
* **[THAO TÁC BẤM]:** Bấm `→` sang **Slide 4**.
* **[LỜI NÓI]:**
  > "Về mô hình xử lý bên trong, một nghiệp vụ của người dùng đi theo 3 bước trên màn hình:
  > - **Bước 01 (REST API & Bảo mật):** Request từ Nginx đi vào Express Router, qua tầng **Middleware** để kiểm tra chữ ký **JWT** và phân quyền rõ 3 vai trò `User`, `Staff` và `Admin`.
  > - **Bước 02 (Nghiệp vụ & CSDL):** Tầng Controller thực hiện logic đặt món, tính tiền, cập nhật tồn kho, đồng thời đọc ghi dữ liệu xuống **MongoDB Atlas**, xử lý ảnh qua Cloudinary và gợi ý món với Gemini AI.
  > - **Bước 03 (Realtime Socket.IO):** Song song với REST API, kết nối WebSocket được Nginx nâng cấp giao thức (`Upgrade`), giúp cập nhật trạng thái đơn hàng và Live Chat tức thì giữa **Khách hàng – Thu ngân – Bếp** mà không cần tải lại trang."

---

### 5. SLIDE 5 — MÔ HÌNH VẬN HÀNH & CHUYỂN CẢNH DEMO UBUNTU (45 giây)
* **[THAO TÁC BẤM]:** Bấm `→` sang **Slide 5**.
* **[LỜI NÓI]:**
  > "Trước khi mở Ubuntu thực tế, đây là mô hình vận hành và an toàn hệ thống mà nhóm thiết kế trên Linux:
  > - **Nginx** làm cửa ngõ phục vụ web và giấu port `5000`.
  > - **PM2** chạy đa nhân cân bằng tải và tự khởi động lại ngay nếu tiến trình gặp lỗi.
  > - **UFW** khóa toàn bộ luồng truy cập lạ, chỉ mở đúng cổng cần thiết.
  > - **Cronjob** kết hợp script tự động chạy `mongodump` nén thành file `.tar.gz` định kỳ và phục hồi nhanh bằng `mongorestore` khi có sự cố.
  >
  > Bây giờ em xin phép mở trực tiếp trình duyệt và **Ubuntu WSL2** để chạy kiểm tra và trình bày kết quả thực tế ạ."

---

### 6. PHẦN LIVE DEMO TRÊN TRÌNH DUYỆT & UBUNTU WSL2 (3 – 4 phút)

#### A. Mở Web & Kiểm tra Reverse Proxy trên Trình duyệt (1 phút)
* **[THAO TÁC BẤM]:**
  1. Bấm `Esc` thoát toàn màn hình Slide (hoặc bấm `Ctrl + Tab` chuyển qua **Tab 2: `http://localhost`**).
  2. Click chọn 1 món ăn, thêm vào giỏ, chuyển qua trang `/menu` hoặc `/cart` rồi bấm phím **`F5`** tải lại trang.
  3. Bấm qua **Tab 3: `http://localhost/api/products`** để show dữ liệu JSON.
* **[LỜI NÓI]:**
  > "Thưa Thầy Cô, hiện website đang chạy thực tế trên cổng `80` do Nginx phục vụ. Khi em vào trang con và bấm F5 tải lại, trang vẫn hoạt động bình thường không bị lỗi 404 nhờ cấu hình `try_files` cho SPA. Còn ở tab kế bên, đường dẫn `/api/products` trả về đầy đủ JSON từ Backend thông qua Nginx Reverse Proxy."

#### B. Kiểm tra Nginx & PM2 Cluster trên Ubuntu (1 phút)
* **[THAO TÁC BẤM]:** Bấm `Alt + Tab` chuyển sang **Terminal Ubuntu**, gõ lần lượt từng lệnh ngắn:
  1. Kiểm tra cú pháp Nginx:
     ```bash
     sudo nginx -t
     ```
  2. Kiểm tra dịch vụ Nginx đang chạy:
     ```bash
     sudo systemctl status nginx
     ```
     *(Chỉ vào dòng xanh `active (running)`, bấm phím `q` để thoát)*
  3. Xem bảng tiến trình Backend PM2:
     ```bash
     pm2 status
     ```
* **[LỜI NÓI]:**
  > "Chuyển sang màn hình Ubuntu, đầu tiên `nginx -t` báo cấu hình hợp lệ và dịch vụ Nginx đang ở trạng thái `active (running)`.
  > Tiếp theo với lệnh `pm2 status`, Thầy Cô có thể thấy Backend không chạy 1 tiến trình đơn lẻ mà chạy chế độ **Cluster Mode** với tất cả workers đều đang `online`, cột khởi động lại (`↺`) bằng `0`, chứng minh tiến trình chạy ổn định không bị crash."

#### C. Kiểm tra Giám sát, Nhật ký Log & Tài nguyên Linux (1 phút)
* **[THAO TÁC BẤM]:** Gõ lần lượt từng lệnh ngắn:
  1. Gọi thử phản hồi Header qua terminal:
     ```bash
     curl -I http://localhost
     ```
  2. Xem 10 dòng nhật ký truy cập mới nhất của Nginx:
     ```bash
     tail -n 10 /var/log/nginx/access.log
     ```
  3. Xem tài nguyên CPU/RAM trực tiếp:
     ```bash
     htop
     ```
     *(Cho xem 3 giây rồi bấm phím `q` để thoát)*
* **[LỜI NÓI]:**
  > "Kiểm tra nhanh bằng `curl` trả về mã `200 OK`. Trong file `access.log`, Nginx ghi nhận đầy đủ các lượt truy cập vừa rồi để quản trị viên theo dõi. Còn trên `htop`, mức tiêu thụ CPU và RAM của hệ thống Ubuntu rất nhẹ và ổn định."

#### D. Kiểm tra Tường lửa UFW & Sao lưu / Lập lịch Cronjob (1 phút)
* **[THAO TÁC BẤM]:** Gõ lần lượt từng lệnh ngắn:
  1. Xem trạng thái tường lửa:
     ```bash
     sudo ufw status
     ```
  2. Chạy thử script sao lưu CSDL ngay tại chỗ:
     ```bash
     bash deployment/backup.sh
     ```
  3. Mở xem file nén vừa tạo ra:
     ```bash
     ls -lh backups/
     ```
  4. Xem lịch tự động hóa Cronjob:
     ```bash
     crontab -l
     ```
* **[LỜI NÓI]:**
  > "Cuối cùng về phần bảo mật và an toàn dữ liệu:
  > - Tường lửa `ufw` đang `active`, chỉ cho phép 3 cổng `22, 80, 443`.
  > - Khi em chạy script `backup.sh`, công cụ `mongodump` kết nối xuống CSDL và đóng gói ra file nén `.tar.gz` trong thư mục `backups/` chỉ mất vài giây, đồng thời tự động dọn các bản cũ quá 7 ngày.
  > - Lệnh `crontab -l` cho thấy tác vụ này được đặt lịch tự động chạy vào `02:00` sáng hàng ngày; khi cần phục hồi thảm họa chỉ việc gọi script `restore.sh` để nạp lại dữ liệu."

---

### 7. SLIDE 6 — TỔNG KẾT & CẢM ƠN HỘI ĐỒNG (30 giây)
* **[THAO TÁC BẤM]:** Bấm `Alt + Tab` về lại **Trình duyệt (Tab 1: Slide Canva)** $\rightarrow$ Chuyển sang **Slide 6** (bấm nút **Thuyết trình** lại nếu vừa thoát).
* **[LỜI NÓI]:**
  > "Dạ thưa Thầy Cô, qua phần trình bày từ kiến trúc, công nghệ đến vận hành trực tiếp trên Ubuntu vừa rồi, nhóm em đã hoàn thiện hệ thống đáp ứng đầy đủ các tiêu chí về **Kiến trúc chuẩn Linux – Vận hành đa nhân ổn định – Giám sát & Sao lưu tự động**.
  >
  > Nhóm em xin chân thành cảm ơn Thầy Cô đã lắng nghe và rất mong nhận được góp ý cùng các câu hỏi phản biện từ Hội đồng ạ!"

---

## PHẦN 3: CÂU HỎI PHẢN BIỆN THƯỜNG GẶP & CÁCH TRẢ LỜI NHANH

| Câu hỏi từ Thầy/Cô | Cách trả lời ngắn gọn, đúng trọng tâm |
| :--- | :--- |
| **1. Tại sao dùng WSL2 Ubuntu mà không thuê VPS ngoài?** | *"Dạ thưa Thầy, WSL2 chạy nhân Linux thật với đầy đủ systemd, Nginx, PM2 và UFW tương đương 100% một VPS Ubuntu thực thụ, giúp nhóm chủ động thực hành và demo ổn định không phụ thuộc mạng hay chi phí thuê máy chủ."* |
| **2. Vì sao đặt Nginx đứng trước Backend cổng 5000?** | *"Dạ có 3 lý do: ẩn cổng 5000 để tăng bảo mật, Nginx trả file tĩnh React và nén Gzip nhanh hơn Node.js, và dễ nâng cấp giao thức WebSocket cho Socket.IO cũng như cấu hình SSL tập trung."* |
| **3. Nếu 1 worker trong PM2 bị lỗi sập thì web có chết không?** | *"Dạ không ạ. PM2 chạy Cluster Mode nhiều workers độc lập. Khi 1 worker gặp lỗi và tự khởi động lại trong tích tắc thì các worker còn lại vẫn phục vụ người dùng bình thường."* |
| **4. Nếu lỡ xóa mất dữ liệu trong MongoDB thì khôi phục sao?** | *"Dạ nhóm đã có sẵn file nén `.tar.gz` tạo định kỳ lúc 2h sáng qua Cronjob, chỉ cần chạy `bash deployment/restore.sh <tên-file>` để giải nén và gọi `mongorestore` phục hồi lại toàn bộ dữ liệu."* |
