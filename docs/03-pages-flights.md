# 03 — Đặc Tả Trang Chuyến Bay (`flights.html`) & Chi Tiết Chuyến Bay (`flight-detail.html`)

---

## Phần A: Trang Chuyến Bay (`flights.html`)

### 1. Bố cục tổng thể
- **Thanh tóm tắt tìm kiếm (Top Bar):** Hiển thị nhanh điểm đi, điểm đến, ngày đi/về (nếu có từ trang chủ) hoặc cho phép sửa nhanh.
- **Layout 2 cột:**
  - **Cột trái (`280px` – `300px`):** Thanh bộ lọc (Sidebar Filter), nền `#F8FAFC` hoặc thẻ trắng viền `#E2E8F0`, bo góc `12px`. Trên mobile có nút "Bộ lọc" để mở dạng drawer/collapse.
  - **Cột phải (`flex: 1`):** Hiển thị tổng số chuyến bay tìm thấy và danh sách các thẻ chuyến bay.

### 2. Bộ lọc bên trái (Sidebar Filter)
Tất cả bộ lọc hoạt động **real-time bằng JavaScript** (không reload trang) và có nút **"Xóa tất cả bộ lọc"**:

1. **Sắp xếp giá vé:**
   - Mặc định / Giá tăng dần (Thấp → Cao)
   - Giá giảm dần (Cao → Thấp)
2. **Loại vé & Hành trình (Checkbox / Radio):**
   - `Vé khứ hồi`
   - `Vé một chiều`
   - `Bay thẳng`
   - `Nhiều thành phố` (hoặc có điểm dừng)
3. **Các hãng hàng không (Checkbox):**
   - `Vietnam Airlines`
   - `VietJet Air`
   - `Singapore Airlines`
   - `Sun AirLine`
4. **Thời gian cất cánh (Giờ) (Checkbox):**
   - `Sáng sớm` (`00:00 - 06:00`)
   - `Buổi sáng` (`06:00 - 12:00`)
   - `Buổi chiều` (`12:00 - 18:00`)
   - `Buổi tối` (`18:00 - 24:00`)
5. **Hạng dịch vụ (Checkbox):**
   - `Phổ thông` (Economy)
   - `Thương gia` (Business)

### 3. Danh sách chuyến bay bên phải
Mỗi thẻ chuyến bay (Flight Card) hiển thị rõ ràng theo hàng ngang:
- **Thông tin hãng:** Logo hãng (`images/...`) + Tên hãng bay + Mã chuyến bay (vd: `VN245`).
- **Thông tin giờ & ngày:**
  - Ngày cất cánh (vd: `10/12/2026`)
  - Giờ cất cánh & Mã sân bay đi (vd: `08:30 HAN`)
  - Timeline ở giữa: Thời gian bay (vd: `2g 10p`) + loại bay (`Bay thẳng` / `1 điểm dừng` / `Nhiều thành phố`)
  - Giờ hạ cánh & Mã sân bay đến (vd: `10:40 SGN`)
- **Dịch vụ đi kèm (Icons / Tags):** Hành lý xách tay 7kg/12kg, Ký gửi 23kg, Suất ăn miễn phí, Giải trí trên máy bay...
- **Giá tiền & CTA:** Giá hiển thị nổi bật màu `#006494` (giá từ hạng Phổ thông) + nút **"Chọn chuyến bay"**.
- **Hành vi click:** Click vào thẻ chuyến bay hoặc nút **"Chọn chuyến bay"** sẽ chuyển sang trang **Chi tiết chuyến bay**: `flight-detail.html?id=<flightId>`.

---

## Phần B: Trang Chi Tiết Chuyến Bay (`flight-detail.html`)

### 1. Thông tin chi tiết chuyến bay
- Đọc `id` từ URL query (`?id=...`) để lấy dữ liệu chuyến bay từ `js/data.js`.
- Hiển thị card tổng quan hành trình:
  - **Điểm đi** (Thành phố, Sân bay, Giờ & Ngày cất cánh)
  - **Điểm đến** (Thành phố, Sân bay, Giờ & Ngày hạ cánh)
  - **Thời gian bay** (vd: `2 giờ 10 phút`)
  - **Hãng bay** (Logo + Tên hãng + Mã chuyến bay)
  - **Loại máy bay** (vd: `Boeing 787-9 Dreamliner`, `Airbus A350-900`, `Airbus A321neo`)
  - **Loại hành trình** (Bay thẳng / Một chiều / Khứ hồi)

### 2. Chọn giá vé: Hạng Phổ Thông vs Hạng Thương Gia
Thiết kế **2 thẻ so sánh đặt cạnh nhau** (grid 2 cột trên desktop, 1 cột trên mobile) để người dùng click chọn trực tiếp:

- **Thẻ 1: Hạng Phổ Thông (Economy)**
  - Tên hạng: `Hạng Phổ Thông`
  - Giá vé (vd: `1.850.000 ₫`)
  - Danh sách quyền lợi:
    - ✓ Hành lý xách tay: 12kg (hoặc 7kg tùy hãng)
    - ✓ Hành lý ký gửi: 23kg (hoặc tùy chọn)
    - ✓ Suất ăn & đồ uống tiêu chuẩn
    - ✕ Không bao gồm phòng chờ Thương gia
    - ~ Đổi vé có thu phí
  - Nút / Radio trạng thái: **"Chọn Hạng Phổ Thông"** (mặc định chọn sẵn).

- **Thẻ 2: Hạng Thương Gia (Business)**
  - Tên hạng: `Hạng Thương Gia` (kèm badge nổi bật màu `#D97706` hoặc `#006494`)
  - Giá vé (vd: `4.650.000 ₫`)
  - Danh sách quyền lợi:
    - ✓ Hành lý xách tay: 18kg
    - ✓ Hành lý ký gửi: 32kg + ưu tiên gắn thẻ
    - ✓ Ghế ngả phẳng / Khoang rộng rãi
    - ✓ Đặc quyền Phòng chờ Bông Sen / Thương gia
    - ✓ Suất ăn cao cấp & đồ uống không giới hạn
    - ✓ Miễn phí đổi vé & ưu tiên làm thủ tục
  - Nút / Radio trạng thái: **"Chọn Hạng Thương Gia"**.

- **Hiệu ứng tương tác:** Thẻ nào đang được chọn sẽ có viền đậm `2px solid #006494` và nền nhẹ `#E6F2F8`.

### 3. Thanh xác nhận & Lưu vào Giỏ Hàng
- Cho phép chọn **Số lượng hành khách** (mặc định `1`, nút `-` / `+`).
- Hiển thị **Tổng tiền tạm tính** = `Giá hạng vé đã chọn × Số lượng hành khách`.
- Nút chính **"Chọn Chuyến Bay (Thêm vào Giỏ Hàng)"**:
  - Lưu đối tượng chuyến bay (gồm `id`, `type: 'flight'`, `airline`, `from`, `to`, `departDate`, `departTime`, `duration`, `aircraft`, `fareClass`, `unitPrice`, `quantity`) vào `localStorage`.
  - Cập nhật ngay badge số lượng trên Header.
  - Hiện Toast thông báo thành công kèm 2 lựa chọn: **"Tiếp tục tìm kiếm"** hoặc **"Đi tới Giỏ Hàng (`cart.html`)"**.
