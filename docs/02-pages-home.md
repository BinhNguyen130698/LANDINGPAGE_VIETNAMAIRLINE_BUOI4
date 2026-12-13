# 02 — Đặc Tả Trang Chủ (`index.html`)

Trang chủ là điểm khởi đầu giúp người dùng tìm kiếm chuyến bay nhanh chóng, khám phá 8 tour du lịch nổi bật và chọn lọc theo các hãng hàng không đối tác.

---

## 1. Hero Section & Khung Tìm Kiếm Chuyến Bay

- **Bố cục:** Banner sáng sủa (nền gradient nhẹ từ `#E6F2F8` sang `#FFFFFF` hoặc ảnh bầu trời/du lịch nhẹ kết hợp overlay sáng), tiêu đề nổi bật màu `#006494`, bên dưới là thẻ (card) Form tìm kiếm chuyến bay nền trắng đổ bóng rõ nét.
- **Các trường trong Form tìm kiếm:**
  1. **Loại vé (Radio / Tab):**
     - `Vé khứ hồi` (Round-trip) — mặc định được chọn.
     - `Vé một chiều` (One-way) — khi chọn, ô **Ngày về** sẽ bị ẩn hoặc vô hiệu hóa (`disabled`).
  2. **Điểm xuất phát (From):** Dropdown hoặc input gợi ý các sân bay phổ biến (vd: `Hà Nội (HAN)`, `TP. Hồ Chí Minh (SGN)`, `Đà Nẵng (DAD)`, `Phú Quốc (PQC)`, `Nha Trang (CXR)`).
  3. **Nút hoán đổi (Swap):** Nút icon `⇄` nằm giữa Điểm xuất phát và Điểm đến để đảo nhanh 2 địa điểm.
  4. **Điểm đến (To):** Dropdown/input tương tự (vd: `TP. Hồ Chí Minh (SGN)`, `Hà Nội (HAN)`, `Đà Nẵng (DAD)`, `Singapore (SIN)`, `Bangkok (BKK)`, `Tokyo (NRT)`).
  5. **Ngày đi (Departure Date):** Input `type="date"` (mặc định là ngày hiện tại hoặc ngày mai).
  6. **Ngày về (Return Date):** Input `type="date"` (chỉ hiệu lực khi chọn `Vé khứ hồi`, validate ngày về >= ngày đi).
  7. **Nút "Tìm Kiếm":** Nút CTA lớn màu `#006494`.
- **Hành vi khi click "Tìm Kiếm":**
  - Điều hướng sang trang **Chuyến Bay (`flights.html`)** kèm theo URL Query Parameters, ví dụ:
    `flights.html?tripType=roundtrip&from=HAN&to=SGN&depart=2026-12-10&return=2026-12-15`
  - Trang `flights.html` sẽ đọc các tham số này để tự động điền vào bộ lọc và lọc danh sách chuyến bay tương ứng.

---

## 2. Phần Tour Du Lịch Nổi Bật (8 Tour)

- **Tiêu đề section:** *"Tour Du Lịch Nổi Bật"* kèm phụ đề ngắn và nút *"Xem tất cả tour →"* dẫn đến `tours.html`.
- **Bố cục lưới (Grid):**
  - Desktop: 4 cột x 2 hàng (= **8 tour du lịch nổi bật**).
  - Tablet: 2 cột x 4 hàng.
  - Mobile: 1 cột.
- **Thông tin hiển thị trên mỗi Card Tour:**
  1. **Hình thumbnail:** Tỷ lệ chuẩn `600x400` (`aspect-ratio: 3 / 2; object-fit: cover; width: 100%;`), bo góc trên.
  2. **Hãng du lịch / Hãng hàng không đồng hành:** Ví dụ: `Vietnam Airlines Holidays`, `Vietravel`, `Saigontourist`, `Sun World Travel`...
  3. **Tên tour:** Ngắn gọn, tối đa 2 dòng.
  4. **Số ngày/đêm:** Badge hoặc dòng icon đồng hồ/lịch, ví dụ: `4 Ngày 3 Đêm`, `3 Ngày 2 Đêm`.
  5. **Giá tour:** Nổi bật màu `#006494`, ví dụ: `5.990.000 ₫ / khách`.
- **Hành vi khi click vào Card Tour:**
  - Dẫn đến trang **Tour (`tours.html`)** (có thể truyền query `?highlight=<tourId>` hoặc mở trang `tours.html` để người dùng xem/lọc danh sách tour).

---

## 3. Phần Các Hãng Hàng Không Đối Tác

- **Tiêu đề section:** *"Các Hãng Hàng Không Đồng Hành"*
- **Bố cục:** Hàng ngang (flex wrap hoặc grid 4–5 cột cân đối), mỗi hãng là một thẻ logo nền trắng, viền nhẹ `#E2E8F0`, hiệu ứng hover nâng nhẹ và đổi viền `#006494`.
- **Danh sách các hãng bay hiển thị:**
  - **Vietnam Airlines** — sử dụng `images/Vietnamairline.png`
  - **VietJet Air** — sử dụng `images/VietjetAir.jpg`
  - **Sun AirLine** — sử dụng `images/SunAirLine.jpg`
  - **Singapore Airlines** — sử dụng SVG/logo clean hoặc ảnh minh họa chất lượng cao kèm tên hãng
  - *(Có thể thêm Bamboo Airways / Pacific Airlines nếu muốn danh sách đầy đặn 5–6 hãng)*
- **Hành vi khi click vào Logo hãng bay:**
  - Dẫn đến trang **Chuyến Bay (`flights.html`)** kèm query param lọc đúng hãng bay đó, ví dụ:
    - Click Vietnam Airlines → `flights.html?airline=Vietnam%20Airlines`
    - Click VietJet Air → `flights.html?airline=VietJet%20Air`
    - Click Singapore Airlines → `flights.html?airline=Singapore%20Airlines`
    - Click Sun AirLine → `flights.html?airline=Sun%20AirLine`
  - Trên trang `flights.html`, checkbox của hãng bay tương ứng sẽ được tự động tick và danh sách chỉ hiển thị chuyến bay của hãng đó.
