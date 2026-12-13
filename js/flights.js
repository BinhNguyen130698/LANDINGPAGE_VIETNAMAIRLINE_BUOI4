document.addEventListener("DOMContentLoaded", async () => {
  await window.appDataReady;
  const params = new URLSearchParams(window.location.search);
  const urlFrom = params.get("from") || "";
  const urlTo = params.get("to") || "";
  const urlTripType = params.get("tripType") || "";
  const urlAirline = params.get("airline") || "";
  const urlDepart = params.get("depart") || "";

  let activeFrom = urlFrom;
  let activeTo = urlTo;

  const summaryEl = document.getElementById("flightSearchSummary");
  if (urlFrom && urlTo) {
    summaryEl.textContent = `Hành trình: ${urlFrom} → ${urlTo}${urlDepart ? ` | Ngày đi: ${urlDepart}` : ""}`;
  } else if (urlAirline) {
    summaryEl.textContent = `Đang lọc các chuyến bay của hãng: ${urlAirline}`;
  }

  // Render airline checkboxes
  const airlineContainer = document.getElementById("airlineFilterOptions");
  airlineContainer.innerHTML = AIRLINES.map(
    (al) => `
      <label class="filter-option">
        <input type="checkbox" name="airlineFilter" value="${al.name}" ${urlAirline === al.name ? "checked" : ""} />
        <span>${al.name}</span>
      </label>
    `
  ).join("");

  // Pre-check tripType if provided
  if (urlTripType) {
    const tripCb = document.querySelector(`input[name="tripTypeFilter"][value="${urlTripType}"]`);
    if (tripCb) tripCb.checked = true;
  }

  const sortSelect = document.getElementById("sortPrice");
  const flightsListEl = document.getElementById("flightsList");
  const flightsCountEl = document.getElementById("flightsCount");
  const resetBtn = document.getElementById("resetFiltersBtn");
  const mobileToggle = document.getElementById("mobileFilterToggle");
  const sidebar = document.getElementById("filterSidebar");

  if (mobileToggle && sidebar) {
    mobileToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  }

  function getCheckedValues(name) {
    return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map((el) => el.value);
  }

  function applyFilters() {
    const selectedTrips = getCheckedValues("tripTypeFilter");
    const selectedStops = getCheckedValues("stopTypeFilter");
    const selectedAirlines = getCheckedValues("airlineFilter");
    const selectedTimes = getCheckedValues("timeFilter");
    const selectedCabins = getCheckedValues("cabinFilter");
    const sortOrder = sortSelect.value;

    let filtered = FLIGHTS.filter((f) => {
      if (activeFrom && f.fromCode !== activeFrom) return false;
      if (activeTo && f.toCode !== activeTo) return false;
      if (selectedTrips.length && !selectedTrips.includes(f.tripType)) return false;
      if (selectedStops.length && !selectedStops.includes(f.stopType)) return false;
      if (selectedAirlines.length && !selectedAirlines.includes(f.airline)) return false;
      if (selectedTimes.length && !selectedTimes.includes(getDeparturePeriod(f.departTime))) return false;
      if (selectedCabins.length && !selectedCabins.some((c) => f.cabinClasses.includes(c))) return false;
      return true;
    });

    if (sortOrder === "asc") {
      filtered.sort((a, b) => a.prices.economy - b.prices.economy);
    } else if (sortOrder === "desc") {
      filtered.sort((a, b) => b.prices.economy - a.prices.economy);
    }

    renderFlights(filtered);
  }

  function renderFlights(list) {
    flightsCountEl.textContent = list.length;

    if (!list.length) {
      flightsListEl.innerHTML = `
        <div class="empty-state">
          <h3>Không tìm thấy chuyến bay phù hợp</h3>
          <p>Vui lòng thử bỏ bớt bộ lọc hoặc xem tất cả các chuyến bay đang có.</p>
          <button type="button" class="btn btn-primary" id="showAllFlightsBtn">Xem tất cả chuyến bay</button>
        </div>
      `;
      document.getElementById("showAllFlightsBtn").addEventListener("click", resetAllFilters);
      return;
    }

    flightsListEl.innerHTML = list
      .map(
        (f) => `
        <article class="card card-hover flight-card" onclick="window.location.href='flight-detail.html?id=${f.id}'">
          <div class="flight-airline-col">
            <img src="${f.airlineLogo}" alt="${f.airline}" class="flight-airline-logo" />
            <div class="flight-airline-name">${f.airline}</div>
            <div class="flight-number">${f.flightNumber} • ${f.aircraft}</div>
          </div>

          <div class="flight-schedule-col">
            <div class="flight-route-row">
              <div class="flight-time-point">
                <div class="flight-time">${f.departTime}</div>
                <div class="flight-code">${f.fromCode} (${f.fromCity})</div>
              </div>
              <div class="flight-timeline">
                <div class="flight-duration">${f.duration}</div>
                <div class="flight-line"></div>
                <div class="flight-stop-type">${f.stopType === "direct" ? "Bay thẳng" : "Nhiều thành phố"}</div>
              </div>
              <div class="flight-time-point">
                <div class="flight-time">${f.arriveTime}</div>
                <div class="flight-code">${f.toCode} (${f.toCity})</div>
              </div>
            </div>
            <div class="flight-meta-tags">
              <span class="badge badge-neutral">Ngày: ${f.departDate}</span>
              <span class="badge badge-primary">${f.tripType === "roundtrip" ? "Khứ hồi" : "Một chiều"}</span>
              ${f.services.map((s) => `<span class="badge badge-neutral">${s}</span>`).join("")}
            </div>
          </div>

          <div class="flight-price-col">
            <div>
              <div class="flight-price-label">Giá từ</div>
              <div class="flight-price">${formatCurrency(f.prices.economy)}</div>
            </div>
            <a href="flight-detail.html?id=${f.id}" class="btn btn-primary" onclick="event.stopPropagation()">Chọn chuyến bay</a>
          </div>
        </article>
      `
      )
      .join("");
  }

  function resetAllFilters() {
    activeFrom = "";
    activeTo = "";
    sortSelect.value = "default";
    document.querySelectorAll('.filter-sidebar input[type="checkbox"]').forEach((cb) => (cb.checked = false));
    summaryEl.textContent = "Hiển thị toàn bộ các chuyến bay đang mở bán";
    applyFilters();
  }

  document.querySelectorAll('.filter-sidebar input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener("change", applyFilters);
  });
  sortSelect.addEventListener("change", applyFilters);
  resetBtn.addEventListener("click", resetAllFilters);

  applyFilters();
});
