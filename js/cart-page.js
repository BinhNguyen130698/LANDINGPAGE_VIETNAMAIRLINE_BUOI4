document.addEventListener("DOMContentLoaded", () => {
  const cartMain = document.getElementById("cartMain");
  const modal = document.getElementById("bookingSuccessModal");
  const codeDisplay = document.getElementById("bookingCodeDisplay");

  function renderCart() {
    const cart = getCart();

    if (!cart.length) {
      cartMain.innerHTML = `
        <div class="empty-state" style="margin-top: 32px;">
          <h3>Giỏ hàng của bạn đang trống</h3>
          <p>Hãy chọn chuyến bay hoặc tour du lịch yêu thích để bắt đầu hành trình.</p>
          <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
            <a href="flights.html" class="btn btn-primary">Tìm Chuyến Bay</a>
            <a href="tours.html" class="btn btn-outline">Khám Phá Tour</a>
          </div>
        </div>
      `;
      return;
    }

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

    cartMain.innerHTML = `
      <div class="cart-layout">
        <div class="cart-items-list">
          ${cart
            .map(
              (item) => `
              <article class="card cart-item-card">
                <div class="cart-item-info">
                  <div>
                    <span class="badge ${item.type === "flight" ? "badge-primary" : "badge-accent"}">
                      ${item.type === "flight" ? "Chuyến bay" : "Tour du lịch"}
                    </span>
                    <span class="badge badge-neutral">${item.fareClass || "Tiêu chuẩn"}</span>
                  </div>
                  <div class="cart-item-title">${item.title}</div>
                  <div class="cart-item-meta">
                    Hãng: <strong>${item.airline}</strong> • Máy bay: ${item.aircraft || "Airbus/Boeing"}
                  </div>
                  <div class="cart-item-meta">
                    Khởi hành: ${item.departDate} lúc ${item.departTime} • Thời gian: ${item.duration}
                  </div>
                  <div class="cart-item-meta">
                    Đơn giá: <strong>${formatCurrency(item.unitPrice)}</strong> / khách
                  </div>
                </div>

                <div class="cart-item-actions">
                  <div class="qty-control">
                    <button type="button" class="qty-btn" data-action="minus" data-key="${item.cartKey}">-</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button type="button" class="qty-btn" data-action="plus" data-key="${item.cartKey}">+</button>
                  </div>
                  <div class="cart-item-subtotal">${formatCurrency(item.unitPrice * item.quantity)}</div>
                  <button type="button" class="btn btn-danger-outline" data-action="remove" data-key="${item.cartKey}">Xóa</button>
                </div>
              </article>
            `
            )
            .join("")}
        </div>

        <aside class="card order-summary-card">
          <h3>Tóm Tắt Đặt Chỗ</h3>
          <div class="summary-row">
            <span>Số lượng vé / tour</span>
            <strong>${totalItems}</strong>
          </div>
          <div class="summary-row">
            <span>Thuế & phí sân bay</span>
            <strong>Đã bao gồm</strong>
          </div>
          <div class="summary-total-row">
            <span>Tổng thanh toán</span>
            <span>${formatCurrency(totalPrice)}</span>
          </div>

          <form id="checkoutForm" class="checkout-form">
            <input type="text" id="custName" class="form-control" placeholder="Họ và tên liên hệ *" required />
            <input type="tel" id="custPhone" class="form-control" placeholder="Số điện thoại *" required />
            <input type="email" id="custEmail" class="form-control" placeholder="Email nhận vé điện tử *" required />
            <button type="submit" class="btn btn-primary btn-lg" style="width: 100%; margin-top: 6px;">
              Xác Nhận Đặt Chỗ
            </button>
          </form>
        </aside>
      </div>
    `;

    cartMain.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-key");
        const action = btn.getAttribute("data-action");
        if (action === "minus") updateCartQuantity(key, -1);
        if (action === "plus") updateCartQuantity(key, 1);
        if (action === "remove") removeFromCart(key);
        renderCart();
      });
    });

    document.getElementById("checkoutForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const customerName = document.getElementById("custName").value.trim();
      const customerPhone = document.getElementById("custPhone").value.trim();
      const customerEmail = document.getElementById("custEmail").value.trim();

      let bookingCode = "VNA-" + Math.floor(100000 + Math.random() * 900000);
      let savedToSupabase = false;

      if (typeof window.supabaseFetch === "function") {
        try {
          const insertedBookings = await window.supabaseFetch("bookings", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Prefer: "return=representation"
            },
            body: JSON.stringify({
              booking_code: bookingCode,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              total_amount: totalPrice
            })
          });

          const bookingId = insertedBookings && insertedBookings[0] && insertedBookings[0].id;
          if (bookingId) {
            const bookingItems = cart.map((item) => ({
              booking_id: bookingId,
              item_type: item.type || "flight",
              item_ref_id: String(item.id || ""),
              title: item.title || "",
              fare_class: item.fareClass || "Tiêu chuẩn",
              unit_price: Number(item.unitPrice),
              quantity: Number(item.quantity)
            }));

            await window.supabaseFetch("booking_items", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Prefer: "return=minimal"
              },
              body: JSON.stringify(bookingItems)
            });
            savedToSupabase = true;
          }
        } catch (err) {
          console.warn("Lỗi lưu đặt chỗ lên Supabase:", err);
        }
      }

      if (!savedToSupabase && (window.location.protocol === "http:" || window.location.protocol === "https:")) {
        try {
          const res = await fetch("/api/bookings", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              customerName,
              customerPhone,
              customerEmail,
              items: cart
            })
          });
          const result = await res.json();
          if (result.success && result.bookingCode) {
            bookingCode = result.bookingCode;
          }
        } catch (err) {
          console.warn("Lỗi lưu đặt chỗ vào SQLite:", err);
        }
      }

      codeDisplay.textContent = `Mã đặt chỗ: ${bookingCode}`;
      clearCart();
      modal.classList.add("open");
      renderCart();
    });
  }

  renderCart();
});
