# 05 — Đặc Tả Giỏ Hàng (`cart.html`) & Cấu Trúc Dữ Liệu (`js/data.js`)

---

## Phần A: Trang Giỏ Hàng (`cart.html`)

Vì website không có backend, toàn bộ giỏ hàng được lưu trữ trên trình duyệt thông qua `localStorage` với key `vna_cart`.

### 1. Tính năng trên trang `cart.html`
- **Trạng thái trống:** Nếu `vna_cart` rỗng, hiển thị minh họa trống gọn gàng kèm 2 nút CTA: *"Tìm Chuyến Bay"* (`flights.html`) và *"Khám Phá Tour"* (`tours.html`).
- **Danh sách sản phẩm trong giỏ:**
  - Phân biệt rõ bằng badge: `[Chuyến bay]` hoặc `[Tour du lịch]`.
  - **Với Chuyến bay:** Hiển thị hãng bay, mã chuyến bay, hành trình (`HAN → SGN`), ngày & giờ cất cánh, loại máy bay, **Hạng vé đã chọn** (`Phổ Thông` hoặc `Thương Gia`), đơn giá, nút tăng/giảm số lượng hành khách, thành tiền, nút Xóa.
  - **Với Tour du lịch:** Hiển thị thumbnail nhỏ, tên tour, số ngày/đêm, hãng bay & giờ bay, đơn giá, nút tăng/giảm số lượng khách, thành tiền, nút Xóa.
- **Khối Tóm tắt thanh toán (Order Summary):**
  - Tổng số lượng mục đã chọn.
  - Tổng tiền thanh toán (định dạng `VNĐ`).
  - Form thông tin liên hệ nhanh (Họ tên, Số điện thoại, Email) có validation cơ bản bằng JS.
  - Nút **"Xác Nhận Đặt Chỗ"**: Khi bấm, hiển thị Modal xác nhận đặt chỗ thành công (kèm mã đặt chỗ ngẫu nhiên kiểu `VNA-849201`), xóa giỏ hàng hoặc cho phép quay về Trang chủ.

### 2. Hàm dùng chung trong `js/cart.js`
- `getCart()` / `saveCart(cart)`
- `addToCart(item)` (nếu trùng `id` + `type` + `fareClass` thì cộng dồn `quantity`)
- `removeFromCart(cartItemKey)`
- `updateQuantity(cartItemKey, delta)`
- `updateCartBadge()` (tự động chạy khi load mọi trang để cập nhật số lượng trên Header)
- `formatCurrency(amount)` (format `1.850.000 ₫`)

---

## Phần B: Cấu Trúc Dữ Liệu Mẫu (`js/data.js`)

### 1. Danh sách Hãng hàng không (`AIRLINES`)
Sử dụng các file ảnh có sẵn trong `images/` (và fallback/SVG cho Singapore Airlines):

```js
const AIRLINES = [
  { id: "vna", name: "Vietnam Airlines", logo: "images/Vietnamairline.png" },
  { id: "vj", name: "VietJet Air", logo: "images/VietjetAir.jpg" },
  { id: "sun", name: "Sun AirLine", logo: "images/SunAirLine.jpg" },
  { id: "sq", name: "Singapore Airlines", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/6/6b/Singapore_Airlines_Logo_2.svg/200px-Singapore_Airlines_Logo_2.svg.png" }
];
```
> **Lưu ý:** Nếu ảnh ngoài không tải được khi chạy offline, thẻ `<img>` cần có thuộc tính `onerror` hoặc fallback hiển thị tên hãng sạch sẽ.

### 2. Cấu trúc Dữ liệu Chuyến Bay (`FLIGHTS` — tối thiểu 10–12 chuyến)
```js
{
  id: "VN245",
  airline: "Vietnam Airlines",
  airlineLogo: "images/Vietnamairline.png",
  flightNumber: "VN 245",
  fromCode: "HAN",
  fromCity: "Hà Nội",
  toCode: "SGN",
  toCity: "TP. Hồ Chí Minh",
  departDate: "2026-12-10",
  departTime: "08:30",
  arriveTime: "10:40",
  duration: "2g 10p",
  tripType: "roundtrip",       // "roundtrip" | "oneway"
  stopType: "direct",          // "direct" (Bay thẳng) | "multicity" (Nhiều thành phố)
  aircraft: "Boeing 787-9 Dreamliner",
  services: ["Hành lý 23kg", "Suất ăn nóng", "Giải trí màn hình"],
  prices: {
    economy: 1850000,
    business: 4650000
  }
}
```
*Gợi ý dữ liệu đa dạng:*
- Đủ 4 hãng: `Vietnam Airlines`, `VietJet Air`, `Singapore Airlines`, `Sun AirLine`.
- Đủ 4 khung giờ cất cánh: Sáng sớm (`05:15`), Buổi sáng (`08:30`, `10:00`), Buổi chiều (`14:20`, `16:45`), Buổi tối (`19:30`, `21:15`).
- Đủ các loại máy bay: `Boeing 787-9 Dreamliner`, `Airbus A350-900`, `Airbus A321neo`, `Boeing 777-300ER`.
- Đủ các tuyến bay phổ biến: `HAN ↔ SGN`, `HAN ↔ DAD`, `SGN ↔ PQC`, `HAN ↔ SIN`, `SGN ↔ BKK`.

### 3. Cấu trúc Dữ Liệu Tour Du Lịch (`TOURS` — tối thiểu 8 tour nổi bật)
```js
{
  id: "tour-phu-quoc-4n3d",
  title: "Khám Phá Đảo Ngọc Phú Quốc - Grand World & VinWonders",
  thumbnail: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=600&h=400&fit=crop", // Tỷ lệ 600x400
  travelAgency: "Vietnam Airlines Holidays",
  airline: "Vietnam Airlines",
  airlineLogo: "images/Vietnamairline.png",
  duration: "4 Ngày 3 Đêm",
  fromCity: "Hà Nội (HAN)",
  toCity: "Phú Quốc (PQC)",
  departDate: "2026-12-12",
  departTime: "07:45",
  flightDuration: "2g 05p",
  aircraft: "Airbus A321neo",
  price: 6490000,
  services: ["Vé máy bay khứ hồi", "Khách sạn 4 sao", "Xe đưa đón", "Hướng dẫn viên"],
  itinerary: [
    { day: "Ngày 1", title: "Hà Nội – Phú Quốc – Grand World", desc: "Đón khách tại sân bay Nội Bài, bay đến Phú Quốc, nhận phòng và tham quan thành phố không ngủ Grand World." },
    { day: "Ngày 2", title: "Tour 4 Đảo – Cáp Treo Hòn Thơm", desc: "Trải nghiệm cáp treo vượt biển dài nhất thế giới, lặn ngắm san hô." },
    { day: "Ngày 3", title: "VinWonders & Safari Phú Quốc", desc: "Vui chơi công viên chủ đề và tham quan vườn thú bán hoang dã." },
    { day: "Ngày 4", title: "Mua sắm đặc sản – Trở về Hà Nội", desc: "Tham quan cơ sở nước mắm, ngọc trai và ra sân bay về lại Hà Nội." }
  ]
}
```
*8 tour nổi bật gợi ý:*
1. Phú Quốc (4 Ngày 3 Đêm) — Vietnam Airlines
2. Đà Nẵng - Hội An - Bà Nà Hills (3 Ngày 2 Đêm) — VietJet Air
3. Nha Trang - Đảo Bình Ba (3 Ngày 2 Đêm) — Sun AirLine
4. Singapore - Gardens by the Bay (4 Ngày 3 Đêm) — Singapore Airlines
5. Hà Nội - Hạ Long - Sapa (5 Ngày 4 Đêm) — Vietnam Airlines
6. Quy Nhơn - Kỳ Co - Eo Gió (3 Ngày 2 Đêm) — VietJet Air
7. Bangkok - Pattaya (5 Ngày 4 Đêm) — Vietnam Airlines
8. Đà Lạt - Thành Phố Ngàn Hoa (3 Ngày 2 Đêm) — Sun AirLine
