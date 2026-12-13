document.addEventListener("DOMContentLoaded", async () => {
  await window.appDataReady;
  const params = new URLSearchParams(window.location.search);
  const tourId = params.get("id");
  const container = document.getElementById("tourDetailContent");

  const tour = TOURS.find((t) => t.id === tourId) || TOURS[0];
  let quantity = 1;

  const fallbackImg = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><rect width='600' height='400' fill='%23E6F2F8'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='22' fill='%23006494'>Vietnam Airlines Tour</text></svg>";

  function render() {
    const total = tour.price * quantity;

    container.innerHTML = `
      <div class="tour-detail-layout">
        <div>
          <div class="tour-hero-img">
            <img src="${tour.thumbnail}" alt="${tour.title}" onerror="this.src='${fallbackImg}'" />
          </div>

          <div style="display: flex; gap: 10px; margin-bottom: 10px; flex-wrap: wrap;">
            <span class="badge badge-primary">${tour.duration}</span>
            <span class="badge badge-accent">${tour.travelAgency}</span>
          </div>

          <h1 class="tour-title-main">${tour.title}</h1>

          <!-- Flight Info Box -->
          <div class="card tour-flight-box">
            <h3>Thông Tin Chuyến Bay Đi Kèm</h3>
            <div class="summary-grid">
              <div class="summary-item">
                <label>Điểm đi</label>
                <strong>${tour.fromCity}</strong>
              </div>
              <div class="summary-item">
                <label>Điểm đến</label>
                <strong>${tour.toCity}</strong>
              </div>
              <div class="summary-item">
                <label>Thời gian bay</label>
                <strong>${tour.flightDuration}</strong>
                <div style="font-size: 12px; color: var(--text-secondary);">${tour.departDate} • ${tour.departTime}</div>
              </div>
              <div class="summary-item">
                <label>Hãng bay & Máy bay</label>
                <strong>${tour.airline}</strong>
                <div style="font-size: 12px; color: var(--text-secondary);">${tour.aircraft}</div>
              </div>
            </div>
          </div>

          <!-- Services Included -->
          <div style="margin-bottom: 24px;">
            <h3 style="font-size: 19px; margin-bottom: 12px;">Dịch vụ bao gồm</h3>
            <div style="display: flex; flex-wrap: wrap; gap: 10px;">
              ${tour.services.map((s) => `<span class="badge badge-success" style="padding: 6px 12px; font-size: 13px;">✓ ${s}</span>`).join("")}
            </div>
          </div>

          <!-- Itinerary Accordion -->
          <div class="itinerary-section">
            <h3>Lịch Trình Chuyến Đi</h3>
            <div class="itinerary-list">
              ${tour.itinerary
                .map(
                  (item, idx) => `
                  <div class="itinerary-item ${idx === 0 ? "open" : ""}">
                    <button type="button" class="itinerary-trigger">
                      <div><span class="day-tag">${item.day}:</span> ${item.title}</div>
                      <span>${idx === 0 ? "−" : "+"}</span>
                    </button>
                    <div class="itinerary-body">${item.desc}</div>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        </div>

        <!-- Sticky Booking Box -->
        <aside class="card sticky-booking-card">
          <div style="font-size: 13px; color: var(--text-secondary);">Giá tour trọn gói / khách</div>
          <div class="price-big">${formatCurrency(tour.price)}</div>

          <div style="margin-bottom: 18px; padding-bottom: 16px; border-bottom: 1px solid var(--border);">
            <div style="font-size: 13px; color: var(--text-secondary); margin-bottom: 8px;">Số lượng hành khách</div>
            <div class="qty-control">
              <button type="button" class="qty-btn" id="tourQtyMinus">-</button>
              <span class="qty-value">${quantity}</span>
              <button type="button" class="qty-btn" id="tourQtyPlus">+</button>
            </div>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 20px;">
            <span style="font-weight: 600; color: var(--text-primary);">Tổng cộng</span>
            <span style="font-size: 22px; font-weight: 700; color: var(--primary);">${formatCurrency(total)}</span>
          </div>

          <button type="button" class="btn btn-primary btn-lg" style="width: 100%;" id="addTourToCartBtn">
            Chọn Tour (Thêm vào Giỏ Hàng)
          </button>
        </aside>
      </div>
    `;

    // Accordion toggle
    document.querySelectorAll(".itinerary-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const parent = trigger.closest(".itinerary-item");
        parent.classList.toggle("open");
        const icon = trigger.querySelector("span:last-child");
        icon.textContent = parent.classList.contains("open") ? "−" : "+";
      });
    });

    document.getElementById("tourQtyMinus").addEventListener("click", () => {
      if (quantity > 1) {
        quantity--;
        render();
      }
    });
    document.getElementById("tourQtyPlus").addEventListener("click", () => {
      quantity++;
      render();
    });

    document.getElementById("addTourToCartBtn").addEventListener("click", () => {
      addToCart({
        type: "tour",
        id: tour.id,
        title: tour.title,
        airline: tour.airline,
        duration: tour.duration,
        departDate: tour.departDate,
        departTime: tour.departTime,
        aircraft: tour.aircraft,
        fareClass: "Trọn gói",
        unitPrice: tour.price,
        quantity
      });
      showToast("Đã thêm tour vào Giỏ hàng", `${tour.title} × ${quantity} khách`);
    });
  }

  render();
});
