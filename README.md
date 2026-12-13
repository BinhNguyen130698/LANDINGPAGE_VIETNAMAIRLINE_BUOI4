# Vietnam Airlines — Website Du Lịch & Đặt Vé Máy Bay

Tài liệu đặc tả kỹ thuật (Specification) dùng cho **Antigravity** để xây dựng website lĩnh vực du lịch & đặt vé máy bay hoàn chỉnh bằng **HTML, CSS, JavaScript thuần** (không có backend).

---

## 1. Thông tin chung

- **Tên website:** Vietnam Airlines
- **Công nghệ:** HTML5, CSS3, Vanilla JavaScript (ES6+), không sử dụng framework hay backend.
- **Lưu trữ trạng thái:** `localStorage` (Giỏ hàng) & URL Query Parameters (truyền bộ lọc/tìm kiếm giữa các trang).
- **Phong cách giao diện:** Tông màu sáng, nền trắng (`#FFFFFF`), màu chủ đạo `#006494`.

---

## 2. Cấu trúc thư mục dự kiến

```text
LANGDING_VIETNAMAIRLINE/
├── index.html                  # Trang chủ
├── flights.html                # Trang danh sách & lọc chuyến bay
├── flight-detail.html          # Trang chi tiết chuyến bay & chọn hạng vé
├── tours.html                  # Trang danh sách & lọc tour du lịch
├── tour-detail.html            # Trang chi tiết tour & lịch trình
├── cart.html                   # Trang giỏ hàng (lưu chuyến bay & tour đã chọn)
├── css/
│   ├── style.css               # Design system, header, footer, components dùng chung
│   ├── home.css                # CSS riêng cho trang chủ
│   ├── listing.css             # CSS cho trang danh sách (flights & tours)
│   ├── detail.css              # CSS cho trang chi tiết (flight-detail & tour-detail)
│   └── cart.css                # CSS cho trang giỏ hàng
├── js/
│   ├── data.js                 # Dữ liệu mẫu (hãng bay, chuyến bay, 8+ tour du lịch)
│   ├── cart.js                 # Logic quản lý giỏ hàng với localStorage & badge header
│   ├── home.js                 # Logic form tìm kiếm, render 8 tour & logo hãng bay
│   ├── flights.js              # Logic lọc/sắp xếp chuyến bay
│   ├── flight-detail.js        # Logic hiển thị chi tiết, chọn hạng vé & thêm vào giỏ
│   ├── tours.js                # Logic lọc/sắp xếp tour du lịch
│   └── tour-detail.js          # Logic hiển thị chi tiết tour, lịch trình & thêm vào giỏ
├── images/                     # Tài nguyên hình ảnh có sẵn
│   ├── Vietnamairline.png
│   ├── VietjetAir.jpg
│   └── SunAirLine.jpg
└── docs/                       # Bộ tài liệu đặc tả cho Antigravity
    ├── 01-design-system.md
    ├── 02-pages-home.md
    ├── 03-pages-flights.md
    ├── 04-pages-tours.md
    └── 05-cart-and-data.md
```

---

## 3. Hướng dẫn sử dụng với Antigravity

Bạn có thể mở workspace này trong Antigravity và nhập trực tiếp prompt từ file [PROMPT_ANTIGRAVITY.md](file:///d:/APP_TU_TAO/VIBE_CODING/LANGDING_VIETNAMAIRLINE/PROMPT_ANTIGRAVITY.md), hoặc tham chiếu trực tiếp các file trong thư mục `docs/`:

- **Tạo toàn bộ website một lần:** Mở file `PROMPT_ANTIGRAVITY.md` và gửi nội dung cho Antigravity.
- **Tạo/sửa từng phần:** Tham chiếu file tương ứng, ví dụ: *"Dựa vào @docs/01-design-system.md và @docs/02-pages-home.md, hãy code trang index.html"*.
