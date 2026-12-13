# 04 — Đặc Tả Trang Tour (`tours.html`) & Chi Tiết Tour (`tour-detail.html`)

---

## Phần A: Trang Danh Sách Tour (`tours.html`)

### 1. Bố cục tổng thể
- **Banner tiêu đề trang:** *"Khám Phá Tour Du Lịch Trọn Gói"* cùng mô tả ngắn.
- **Layout 2 cột** tương tự trang Chuyến bay:
  - **Cột trái (`280px` – `300px`):** Sidebar bộ lọc.
  - **Cột phải (`flex: 1`):** Danh sách các tour du lịch.

### 2. Bộ lọc bên trái (Sidebar Filter)
1. **Sắp xếp / Filter giá vé:**
   - Mặc định
   - Giá tăng dần (Thấp → Cao)
   - Giá giảm dần (Cao → Thấp)
2. **Các hãng hàng không (Checkbox):**
   - `Vietnam Airlines`
   - `VietJet Air`
   - `Singapore Airlines`
   - `Sun AirLine`
3. **Thời gian cất cánh (Giờ) (Checkbox):**
   - `Sáng sớm` (`00:00 - 06:00`)
   - `Buổi sáng` (`06:00 - 12:00`)
   - `Buổi chiều` (`12:00 - 18:00`)
   - `Buổi tối` (`18:00 - 24:00`)
4. Nút **"Xóa bộ lọc"**.

### 3. Danh sách Tour bên phải
- Hiển thị danh sách các tour du lịch (tối thiểu 8 tour khớp với 8 tour nổi bật ở Trang chủ).
- Mỗi thẻ Tour hiển thị:
  - **Hình ảnh tour** (tỷ lệ `600x400`, `aspect-ratio: 3 / 2`).
  - **Tên tour & Thời lượng** (vd: `4 Ngày 3 Đêm`).
  - **Hãng du lịch & Hãng bay:** Logo/Tên hãng bay (vd: `Vietnam Airlines`), ngày cất cánh, giờ cất cánh, thời gian bay (vd: `2g 10p`).
  - **Dịch vụ bao gồm:** Vé máy bay khứ hồi, Khách sạn 4–5 sao, Xe đưa đón, Hướng dẫn viên, Bữa ăn theo chương trình.
  - **Giá tiền** (màu `#006494`) + nút **"Xem chi tiết"**.
- **Hành vi click:** Click vào thẻ tour hoặc nút **"Xem chi tiết"** dẫn đến trang Chi tiết Tour: `tour-detail.html?id=<tourId>`.

---

## Phần B: Trang Chi Tiết Tour (`tour-detail.html`)

### 1. Thông tin tổng quan & Chuyến bay đi kèm
- Đọc `id` từ URL query (`?id=...`) để hiển thị chi tiết tour từ `js/data.js`.
- **Phần Header Tour:**
  - Hình ảnh lớn (`600x400` hoặc tỷ lệ 3:2 sắc nét), Tên tour, Thời lượng (`4 Ngày 3 Đêm`), Hãng du lịch tổ chức, Đánh giá sao.
- **Khối Thông tin chuyến bay của Tour:**
  - **Điểm đi** → **Điểm đến**
  - **Ngày & Giờ cất cánh**
  - **Thời gian bay** (vd: `2 giờ 15 phút`)
  - **Hãng bay** (Logo + Tên hãng)
  - **Loại máy bay** (vd: `Airbus A350-900`, `Boeing 787-9`, `Airbus A321`)

### 2. Lịch trình chuyến đi (Itinerary)
- Trình bày dạng **Timeline hoặc Accordion** theo từng ngày, có thể bấm mở rộng/thu gọn từng ngày:
  - **Ngày 1:** Đón sân bay – Check-in khách sạn – Tham quan điểm nổi bật buổi chiều/tối.
  - **Ngày 2:** Khám phá các địa danh chính – Trải nghiệm ẩm thực địa phương.
  - **Ngày 3:** Tham quan tự do / Mua sắm / Vui chơi giải trí.
  - **Ngày 4 (nếu có):** Trả phòng – Ra sân bay về lại điểm xuất phát.
- Kèm mục **Dịch vụ bao gồm** (Vé máy bay, khách sạn, vé tham quan, bảo hiểm du lịch) và **Không bao gồm** (chi phí cá nhân, tip...).

### 3. Đặt Tour & Lưu vào Giỏ Hàng
- Khối Sticky Box bên phải (hoặc phía dưới trên mobile):
  - Hiển thị **Giá tour / khách** màu `#006494`.
  - Chọn **Số lượng khách** (`-` / `+`).
  - Hiển thị **Tổng tiền tạm tính**.
  - Nút chính **"Chọn Tour (Thêm vào Giỏ Hàng)"**:
    - Lưu tour (`type: 'tour'`, `id`, `title`, `travelAgency`, `airline`, `durationDays`, `from`, `to`, `departDate`, `departTime`, `flightDuration`, `aircraft`, `unitPrice`, `quantity`) vào `localStorage`.
    - Cập nhật badge giỏ hàng trên Header và hiện Toast thông báo thành công.
