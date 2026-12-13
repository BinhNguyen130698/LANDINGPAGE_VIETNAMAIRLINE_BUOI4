document.addEventListener("DOMContentLoaded", async () => {
  await window.appDataReady;
  const params = new URLSearchParams(window.location.search);
  const flightId = params.get("id");
  const container = document.getElementById("flightDetailContent");

  const flight = FLIGHTS.find((f) => f.id === flightId) || FLIGHTS[0];
  let selectedFare = "economy";
  let quantity = 1;

  function render() {
    const unitPrice = selectedFare === "business" ? flight.prices.business : flight.prices.economy;
    const totalPrice = unitPrice * quantity;

    container.innerHTML = `
      <div class="card flight-summary-card">
        <div class="summary-top">
          <div class="summary-airline">
            <img src="${flight.airlineLogo}" alt="${flight.airline}" />
            <div>
              <h1 style="font-size: 22px; color: var(--text-primary);">${flight.airline} (${flight.flightNumber})</h1>
              <span style="font-size: 14px; color: var(--text-secondary);">Máy bay: <strong>${flight.aircraft}</strong></span>
            </div>
          </div>
          <span class="badge badge-primary" style="font-size: 13px; padding: 6px 14px;">
            ${flight.stopType === "direct" ? "Bay thẳng" : "Nhiều thành phố"} • ${flight.tripType === "roundtrip" ? "Vé khứ hồi" : "Vé một chiều"}
          </span>
        </div>

        <div class="summary-grid">
          <div class="summary-item">
            <label>Điểm đi</label>
            <strong>${flight.fromCity} (${flight.fromCode})</strong>
            <div style="font-size: 13px; color: var(--text-secondary);">${flight.departTime} • ${flight.departDate}</div>
          </div>
          <div class="summary-item">
            <label>Điểm đến</label>
            <strong>${flight.toCity} (${flight.toCode})</strong>
            <div style="font-size: 13px; color: var(--text-secondary);">${flight.arriveTime} • ${flight.departDate}</div>
          </div>
          <div class="summary-item">
            <label>Thời gian bay</label>
            <strong>${flight.duration}</strong>
          </div>
          <div class="summary-item">
            <label>Loại máy bay</label>
            <strong>${flight.aircraft}</strong>
          </div>
        </div>
      </div>

      <h2 class="fare-section-title">Chọn Hạng Vé</h2>
      <div class="fare-grid">
        <!-- Economy Card -->
        <div class="card fare-card ${selectedFare === "economy" ? "selected" : ""}" id="fareEconomyCard">
          <div class="fare-card-header">
            <div>
              <div class="fare-name">Hạng Phổ Thông</div>
              <span class="badge badge-neutral">Economy Class</span>
            </div>
            <div class="fare-price">${formatCurrency(flight.prices.economy)}</div>
          </div>
          <div class="fare-perks">
            <div class="fare-perk included">✓ Hành lý xách tay: 12kg</div>
            <div class="fare-perk included">✓ Hành lý ký gửi: 23kg</div>
            <div class="fare-perk included">✓ Suất ăn & đồ uống tiêu chuẩn</div>
            <div class="fare-perk included">✓ Đổi vé có thu phí theo quy định</div>
            <div class="fare-perk excluded">✕ Phòng chờ Thương gia</div>
          </div>
          <div class="fare-select-indicator">
            ${selectedFare === "economy" ? "✓ Đang chọn Hạng Phổ Thông" : "Chọn Hạng Phổ Thông"}
          </div>
        </div>

        <!-- Business Card -->
        <div class="card fare-card ${selectedFare === "business" ? "selected" : ""}" id="fareBusinessCard">
          <div class="fare-card-header">
            <div>
              <div class="fare-name">Hạng Thương Gia</div>
              <span class="badge badge-accent">Business Class</span>
            </div>
            <div class="fare-price">${formatCurrency(flight.prices.business)}</div>
          </div>
          <div class="fare-perks">
            <div class="fare-perk included">✓ Hành lý xách tay: 18kg</div>
            <div class="fare-perk included">✓ Hành lý ký gửi: 32kg + Ưu tiên</div>
            <div class="fare-perk included">✓ Ghế ngả phẳng khoang Thương gia</div>
            <div class="fare-perk included">✓ Đặc quyền Phòng chờ Bông Sen / Thương gia</div>
            <div class="fare-perk included">✓ Suất ăn cao cấp & Miễn phí đổi vé</div>
          </div>
          <div class="fare-select-indicator">
            ${selectedFare === "business" ? "✓ Đang chọn Hạng Thương Gia" : "Chọn Hạng Thương Gia"}
          </div>
        </div>
      </div>

      <div class="card booking-action-bar">
        <div>
          <div style="font-size: 13px; color: var(--text-secondary); margin-bottom: 6px;">Số lượng hành khách</div>
          <div class="qty-control">
            <button type="button" class="qty-btn" id="qtyMinus">-</button>
            <span class="qty-value">${quantity}</span>
            <button type="button" class="qty-btn" id="qtyPlus">+</button>
          </div>
        </div>

        <div class="total-price-box">
          <div style="text-align: right;">
            <div style="font-size: 13px; color: var(--text-secondary);">Tổng tiền tạm tính</div>
            <div class="total-amount">${formatCurrency(totalPrice)}</div>
          </div>
          <button type="button" class="btn btn-primary btn-lg" id="addFlightToCartBtn">
            Chọn Chuyến Bay (Thêm vào Giỏ Hàng)
          </button>
        </div>
      </div>
    `;

    document.getElementById("fareEconomyCard").addEventListener("click", () => {
      selectedFare = "economy";
      render();
    });
    document.getElementById("fareBusinessCard").addEventListener("click", () => {
      selectedFare = "business";
      render();
    });
    document.getElementById("qtyMinus").addEventListener("click", () => {
      if (quantity > 1) {
        quantity--;
        render();
      }
    });
    document.getElementById("qtyPlus").addEventListener("click", () => {
      quantity++;
      render();
    });
    document.getElementById("addFlightToCartBtn").addEventListener("click", () => {
      addToCart({
        type: "flight",
        id: flight.id,
        title: `${flight.fromCity} (${flight.fromCode}) → ${flight.toCity} (${flight.toCode})`,
        airline: flight.airline,
        flightNumber: flight.flightNumber,
        departDate: flight.departDate,
        departTime: flight.departTime,
        duration: flight.duration,
        aircraft: flight.aircraft,
        fareClass: selectedFare === "business" ? "Hạng Thương Gia" : "Hạng Phổ Thông",
        unitPrice,
        quantity
      });
      showToast(
        "Đã thêm chuyến bay vào Giỏ hàng",
        `${flight.flightNumber} (${selectedFare === "business" ? "Thương Gia" : "Phổ Thông"}) × ${quantity} khách`
      );
    });
  }

  render();
});
