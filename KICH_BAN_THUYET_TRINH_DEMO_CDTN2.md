# DANH SÁCH LỆNH VẬN HÀNH, KIỂM TRA & TRÌNH CHIẾU TRÊN UBUNTU (CĐTN2)

Tài liệu tổng hợp toàn bộ các lệnh ngắn gọn, tách riêng từng dòng kèm **nơi gõ**, **ý nghĩa** và **dấu hiệu kiểm tra thành công** để bạn chủ động bật hệ thống, kiểm tra trạng thái và mở show trực tiếp khi thuyết trình.

---

## 1. NHÓM LỆNH KIỂM TRA ĐÃ BẬT CHƯA & KHỞI ĐỘNG TRƯỚC GIỜ DEMO (PRE-FLIGHT)

### Kiểm tra trạng thái máy ảo WSL2 từ Windows *(gõ trên Windows PowerShell)*
```powershell
wsl -l -v
```
* **Ý nghĩa:** Kiểm tra xem Ubuntu WSL2 đang `Running` hay `Stopped`.
* **Kiểm tra thành công:** Thấy tên `Ubuntu` ở `VERSION 2`.

### Mở môi trường Ubuntu *(gõ trên Windows PowerShell)*
```powershell
wsl -d Ubuntu
```
* **Ý nghĩa:** Đánh thức và đi vào giao diện dòng lệnh Linux Ubuntu từ Windows.
* **Kiểm tra thành công:** Dấu nhắc dòng lệnh chuyển sang dạng `ducthanh@LAPTOP-...:~$`.

### Vào thư mục dự án *(gõ trên Terminal Ubuntu)*
```bash
cd /mnt/c/Users/ADMIN/Desktop/test-bandoan
```
* **Ý nghĩa:** Di chuyển vào thư mục gốc chứa mã nguồn và thư mục `deployment/`.
* **Kiểm tra thành công:** Đường dẫn hiện tại hiển thị `/mnt/c/Users/ADMIN/Desktop/test-bandoan`.

### Kiểm tra Nginx đã bật chưa *(gõ trên Terminal Ubuntu)*
```bash
sudo systemctl is-active nginx
```
* **Ý nghĩa:** Kiểm tra nhanh dịch vụ Web Server Nginx đang bật hay đang tắt.
* **Kiểm tra thành công:** Trả về chữ `active` (nếu trả về `inactive` thì chạy lệnh bật bên dưới).

### Bật Web Server Nginx *(gõ trên Terminal Ubuntu)*
```bash
sudo systemctl start nginx
```
* **Ý nghĩa:** Khởi động dịch vụ Nginx lắng nghe cổng `80` để phục vụ giao diện web và chuyển tiếp API.
* **Kiểm tra thành công:** Lệnh chạy xong không báo lỗi; gõ lại `sudo systemctl is-active nginx` sẽ trả về `active`.

### Kiểm tra file cấu hình Nginx có hợp lệ không *(gõ trên Terminal Ubuntu)*
```bash
sudo nginx -t
```
* **Ý nghĩa:** Kiểm tra cú pháp file cấu hình Virtual Host trước khi phục vụ thực tế.
* **Kiểm tra thành công:** Hiện 2 dòng `syntax is ok` và `test is successful`.

### Kiểm tra Backend PM2 đã bật chưa *(gõ trên Terminal Ubuntu)*
```bash
pm2 status
```
* **Ý nghĩa:** Kiểm tra xem các tiến trình Backend Node.js đã chạy hay chưa.
* **Kiểm tra thành công:** Nếu bảng trống hoặc báo `stopped`, chạy lệnh khởi động bên dưới. Nếu đã thấy các dòng `food-backend` trạng thái `online` là sẵn sàng.

### Bật Backend Node.js qua PM2 *(gõ trên Terminal Ubuntu)*
```bash
pm2 start deployment/ecosystem.config.js
```
* **Ý nghĩa:** Kích hoạt Backend (`backend/server.js`) ở chế độ Cluster với `12` tiến trình chạy ngầm trên cổng `5000`.
* **Kiểm tra thành công:** Bảng trạng thái hiện ra với cột `status` màu xanh `online` ở cả `12` dòng và cột `↺` (restart) bằng `0`.

### Lưu trạng thái PM2 đang chạy *(gõ trên Terminal Ubuntu)*
```bash
pm2 save
```
* **Ý nghĩa:** Lưu danh sách `12` tiến trình đang `online` vào snapshot để lần sau khôi phục nhanh bằng `pm2 resurrect`.
* **Kiểm tra thành công:** Màn hình hiện thông báo `[PM2] Successfully saved in ...`.

### Kiểm tra trang chủ Frontend đã lên chưa *(gõ trên Terminal Ubuntu)*
```bash
curl -I http://localhost
```
* **Ý nghĩa:** `curl -I` chỉ lấy phần tiêu đề phản hồi (`Header`) của cổng `80` để kiểm tra Nginx đã trả về trang web React build tĩnh hay chưa.
* **Kiểm tra thành công:** Dòng đầu tiên hiển thị `HTTP/1.1 200 OK`.

### Kiểm tra đường dẫn API qua Reverse Proxy *(gõ trên Terminal Ubuntu)*
```bash
curl -I http://localhost/api/products
```
* **Ý nghĩa:** Kiểm tra Nginx có chuyển tiếp thành công yêu cầu `/api/products` sang Backend cổng `5000` và kết nối được MongoDB hay không.
* **Kiểm tra thành công:** Dòng đầu tiên hiển thị `HTTP/1.1 200 OK`.

---

## 2. NHÓM LỆNH SHOW TRỰC TIẾP KHI THUYẾT TRÌNH (LIVE DEMO)

*(Tất cả các lệnh bên dưới đều gõ trên **Terminal Ubuntu** — bạn có thể chạy sẵn mỗi nhóm ở 1 Tab của Windows Terminal để chỉ việc chuyển Tab và chỉ giải thích; nếu Giảng viên yêu cầu chạy lại thì bấm phím `↑` rồi `Enter`)*

### A. Trạng thái Web Server & Quản trị tiến trình Backend

#### Xem chi tiết dịch vụ Nginx đang chạy:
```bash
sudo systemctl status nginx
```
* **Ý nghĩa:** Show cho Hội đồng thấy Nginx đang chạy dưới quyền quản lý `systemd` của Linux. *(Bấm phím `q` để thoát màn hình trạng thái)*.
* **Kiểm tra thành công:** Hiện dòng chữ xanh `Active: active (running)` và các worker process của Nginx.

#### Xem bảng trạng thái 12 workers Backend:
```bash
pm2 status
```
* **Ý nghĩa:** Show chế độ `cluster`, mức RAM khoảng `~93–96 MB` mỗi worker, trạng thái `online` và số lần khởi động lại (`↺`) bằng `0`.
* **Kiểm tra thành công:** Cả `12` tiến trình `food-backend` đều hiển thị màu xanh `online`, `↺ = 0`.

#### Mở biểu đồ giám sát CPU & RAM trực tiếp:
```bash
pm2 monit
```
* **Ý nghĩa:** Hiển thị giao diện giám sát tải CPU và bộ nhớ của từng worker theo thời gian thực *(bấm phím `q` để thoát sau khi show xong)*.
* **Kiểm tra thành công:** Giao diện giám sát 3 khung mở ra và cập nhật thông số liên tục.

#### Xem tổng thể tài nguyên CPU/RAM của máy chủ Ubuntu:
```bash
htop
```
* **Ý nghĩa:** Cho thấy tổng mức tiêu thụ phần cứng của toàn bộ hệ điều hành Linux *(bấm phím `q` để thoát)*.
* **Kiểm tra thành công:** Hiện các thanh đo CPU, Memory và danh sách tiến trình `node` / `nginx`.

---

### B. Kiểm thử chịu tải & Nhật ký truy cập (Logs)

#### Gửi đồng loạt 50 request vào API để kiểm tra độ ổn định:
```bash
for i in {1..50}; do curl -s -o /dev/null -w "%{http_code} " http://localhost/api/products & done; wait; echo ""
```
* **Ý nghĩa từng cụm ngắn:**
  * `for i in {1..50}; do ... done`: Lặp lại lệnh gọi API đúng `50` lần.
  * `curl -s -o /dev/null -w "%{http_code} "`: Gọi ngầm (`-s`), bỏ qua nội dung JSON (`-o /dev/null`) và chỉ in mã trạng thái (`200`).
  * `&`: Đẩy cả `50` lệnh chạy song song cùng một lúc.
  * `wait; echo ""`: Đợi toàn bộ chạy xong rồi xuống dòng.
* **Kiểm tra thành công:** Terminal in ra một hàng ngang gồm đúng `50` số `200`.

#### Xác nhận Backend không bị sập sau khi chịu tải:
```bash
pm2 status
```
* **Ý nghĩa:** Chứng minh không có worker nào bị tràn RAM hay bị crash khởi động lại sau đợt nhận `50` request đồng thời.
* **Kiểm tra thành công:** Cột `↺` (restart) vẫn giữ nguyên số `0`.

#### Xem nhật ký truy cập mới nhất của Nginx:
```bash
tail -n 10 /var/log/nginx/access.log
```
* **Ý nghĩa:** `tail -n 10` đọc 10 dòng cuối cùng trong file log của Nginx để chứng minh lưu lượng vừa gửi đã được ghi nhận đầy đủ.
* **Kiểm tra thành công:** Hiện 10 dòng log ghi nhận `GET /api/products` kèm mã `200`.

#### Xem nhật ký lỗi Nginx (chứng minh không có lỗi 502/504):
```bash
tail -n 10 /var/log/nginx/error.log
```
* **Ý nghĩa:** Kiểm tra xem có lỗi kết nối upstream hay timeout giữa Nginx và Backend không.
* **Kiểm tra thành công:** Không phát sinh dòng `[error]` mới tại thời điểm chạy demo.

---

### C. Bảo mật tường lửa & Sao lưu / Phục hồi tự động

#### Kiểm tra cấu hình tường lửa UFW:
```bash
sudo ufw status verbose
```
* **Ý nghĩa:** Chứng minh tường lửa Linux đang bật, mặc định chặn toàn bộ kết nối vào (`deny incoming`) và chỉ mở `3` cổng `22`, `80`, `443`.
* **Kiểm tra thành công:** Hiển thị `Status: active` và danh sách 3 cổng `ALLOW IN`.

#### Chạy kịch bản sao lưu dữ liệu ngay tại chỗ:
```bash
bash deployment/backup.sh
```
* **Ý nghĩa:** Kết nối MongoDB Atlas bằng `mongodump`, xuất toàn bộ dữ liệu và nén thành file `.tar.gz`, đồng thời tự động dọn bản cũ quá 7 ngày.
* **Kiểm tra thành công:** Lệnh chạy xong sau khoảng `~3 giây` và in dòng `Sao lưu hoàn tất thành công: ...`.

#### Kiểm tra file sao lưu vừa tạo ra:
```bash
ls -lh backups/
```
* **Ý nghĩa:** `ls -lh` liệt kê các file trong thư mục `backups/` kèm dung lượng dễ đọc (`-h`).
* **Kiểm tra thành công:** Thấy file `backup_YYYYMMDD_HHMMSS.tar.gz` dung lượng khoảng `28K`.

#### Xem lịch sao lưu tự động hằng ngày:
```bash
crontab -l
```
* **Ý nghĩa:** Hiển thị tác vụ hẹn giờ (`cronjob`) đã cài đặt trên Linux.
* **Kiểm tra thành công:** Thấy dòng cấu hình `0 2 * * *` (tự động chạy sao lưu vào lúc `02:00` sáng mỗi ngày).

#### Xem nội dung script phục hồi dữ liệu (khi Hội đồng hỏi về Restore):
```bash
cat deployment/restore.sh
```
* **Ý nghĩa:** Cho thấy quy trình giải nén file `.tar.gz` và gọi `mongorestore --drop` để khôi phục dữ liệu khi xảy ra sự cố *(không cần chạy trực tiếp để tránh ghi đè dữ liệu hiện tại)*.
* **Kiểm tra thành công:** Hiển thị rõ mã nguồn script phục hồi trên màn hình.

---

## 3. NHÓM LỆNH TẮT HỆ THỐNG SAU KHI BẢO VỆ XONG

### Dừng Backend PM2 *(gõ trên Terminal Ubuntu)*
```bash
pm2 stop all
```
* **Ý nghĩa:** Tạm dừng toàn bộ `12` tiến trình Backend.
* **Kiểm tra thành công:** Cột `status` trên bảng PM2 chuyển sang màu đỏ `stopped`.

### Dừng Web Server Nginx *(gõ trên Terminal Ubuntu)*
```bash
sudo systemctl stop nginx
```
* **Ý nghĩa:** Tắt dịch vụ Nginx và đóng cổng `80`.
* **Kiểm tra thành công:** Gõ `sudo systemctl is-active nginx` trả về `inactive`; trình duyệt mở `http://localhost` sẽ không kết nối được nữa.

### Thoát Ubuntu về lại Windows *(gõ trên Terminal Ubuntu)*
```bash
exit
```
* **Ý nghĩa:** Đóng phiên làm việc Linux và quay về cửa sổ PowerShell.
* **Kiểm tra thành công:** Dấu nhắc lệnh chuyển về `PS C:\Users\...>`.

### Tắt hẳn máy ảo WSL2 để giải phóng RAM *(gõ trên Windows PowerShell)*
```powershell
wsl --shutdown
```
* **Ý nghĩa:** Tắt hoàn toàn nhân Linux WSL2 đang chạy ngầm để trả toàn bộ bộ nhớ về cho Windows.
* **Kiểm tra thành công:** Gõ `wsl -l -v` thấy cột `STATE` của `Ubuntu` chuyển thành `Stopped`.
