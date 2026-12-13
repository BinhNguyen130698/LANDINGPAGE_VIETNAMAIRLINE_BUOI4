# 01 — Design System & Giao Diện Dùng Chung

Tài liệu quy định bảng màu, font chữ, bố cục và các thành phần dùng chung trên toàn bộ website **Vietnam Airlines**.

---

## 1. Bảng màu (Color Palette)

Website sử dụng **tông màu sáng**, nền trắng chủ đạo, kết hợp màu thương hiệu `#006494`:

| Vai trò | Mã màu | Mô tả sử dụng |
| :--- | :--- | :--- |
| **Primary (Chủ đạo)** | `#006494` | Nút bấm chính (CTA), tiêu đề nhấn mạnh, link active, icon nổi bật, header accent |
| **Primary Hover** | `#004E75` | Trạng thái hover của nút chính và link |
| **Primary Light** | `#E6F2F8` | Nền badge, tag, vùng highlight nhẹ, thẻ được chọn |
| **Accent (Điểm nhấn phụ)** | `#D97706` | Tag nổi bật / hạng Thương Gia / đánh giá sao |
| **Background (Nền chính)** | `#FFFFFF` | Nền trang tổng thể, nền card |
| **Surface (Nền phụ)** | `#F8FAFC` | Nền các section xen kẽ, nền sidebar filter, nền footer |
| **Border (Viền)** | `#E2E8F0` | Đường viền card, input, bảng biểu, đường phân cách |
| **Text Primary** | `#0F172A` | Văn bản chính, tiêu đề |
| **Text Secondary** | `#64748B` | Văn bản phụ, mô tả ngắn, nhãn (label) |
| **Success** | `#16A34A` | Thông báo thêm giỏ hàng thành công, tiện ích có sẵn |
| **Danger** | `#DC2626` | Nút xóa khỏi giỏ hàng, thông báo lỗi form |

---

## 2. Typography (Kiểu chữ)

- **Font chính:** `'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif` (import Google Fonts `Inter` weights 400, 500, 600, 700).
- **Kích thước chuẩn:**
  - `H1` (Hero title): `36px` – `44px`, `font-weight: 700`
  - `H2` (Section title): `26px` – `30px`, `font-weight: 700`
  - `H3` (Card title): `18px` – `20px`, `font-weight: 600`
  - `Body`: `15px` – `16px`, `line-height: 1.6`
  - `Caption / Label`: `13px` – `14px`
- **Định dạng tiền tệ:** Hiển thị dạng `1.850.000 ₫` hoặc `1.850.000 VNĐ` (dùng `Intl.NumberFormat('vi-VN')`).

---

## 3. Header & Navigation (Dùng chung mọi trang)

- Thanh điều hướng cố định phía trên (`sticky top: 0; z-index: 100`), nền `#FFFFFF`, viền dưới `1px solid #E2E8F0`, chiều cao `72px`.
- **Bên trái:** Logo `images/Vietnamairline.png` + chữ **Vietnam Airlines** màu `#006494`, click dẫn về `index.html`.
- **Ở giữa / Bên phải:** Menu điều hướng:
  - `Trang chủ` (`index.html`)
  - `Chuyến bay` (`flights.html`)
  - `Tour du lịch` (`tours.html`)
  - `Giỏ hàng` (`cart.html`) — kèm **badge số lượng** sản phẩm đang có trong `localStorage` (ví dụ icon giỏ hàng + số `2` màu `#006494`).
- **Responsive:** Trên màn hình mobile (`< 768px`), hiển thị nút hamburger menu để đóng/mở danh sách liên kết.

---

## 4. Footer (Dùng chung mọi trang)

- Nền `#F8FAFC` hoặc `#0F172A` chữ sáng (hoặc `#F1F5F9` giữ đúng tông sáng nhẹ nhàng với viền trên `#E2E8F0` — ưu tiên tông sáng đồng bộ nền trắng).
- Gồm 3–4 cột:
  1. Giới thiệu ngắn về **Vietnam Airlines** & slogan du lịch.
  2. Liên kết nhanh: Trang chủ, Chuyến bay, Tour du lịch, Giỏ hàng.
  3. Hỗ trợ khách hàng: Chính sách hành lý, Hoàn/đổi vé, Câu hỏi thường gặp.
  4. Thông tin liên hệ giả lập (Hotline, Email, Địa chỉ).
- Dòng bản quyền phía dưới cùng.

---

## 5. Components & Layout Chuẩn

- **Container:** `max-width: 1200px; margin: 0 auto; padding: 0 20px;`
- **Card:** `background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);` Khi hover: `box-shadow: 0 8px 24px rgba(0, 100, 148, 0.12); transform: translateY(-2px); transition: all 0.2s ease;`
- **Primary Button:** `background: #006494; color: #FFFFFF; border-radius: 8px; padding: 10px 20px; font-weight: 600;`
- **Secondary / Outline Button:** `background: #FFFFFF; color: #006494; border: 1.5px solid #006494; border-radius: 8px;`
- **Toast Notification:** Khi người dùng thêm chuyến bay hoặc tour vào giỏ hàng, hiển thị thông báo nổi góc phải dưới/trên trong 3 giây (kèm nút "Xem giỏ hàng").
