document.addEventListener("DOMContentLoaded", async () => {
  await window.appDataReady;
  const airlineContainer = document.getElementById("tourAirlineFilterOptions");
  airlineContainer.innerHTML = AIRLINES.map(
    (al) => `
      <label class="filter-option">
        <input type="checkbox" name="tourAirlineFilter" value="${al.name}" />
        <span>${al.name}</span>
      </label>
    `
  ).join("");

  const sortSelect = document.getElementById("sortTourPrice");
  const toursListEl = document.getElementById("toursList");
  const toursCountEl = document.getElementById("toursCount");
  const resetBtn = document.getElementById("resetTourFiltersBtn");
  const mobileToggle = document.getElementById("mobileTourFilterToggle");
  const sidebar = document.getElementById("tourFilterSidebar");

  if (mobileToggle && sidebar) {
    mobileToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  }

  const fallbackImg = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><rect width='600' height='400' fill='%23E6F2F8'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='22' fill='%23006494'>Vietnam Airlines Tour</text></svg>";

  function getCheckedValues(name) {
    return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map((el) => el.value);
  }

  function applyFilters() {
    const selectedAirlines = getCheckedValues("tourAirlineFilter");
    const selectedTimes = getCheckedValues("tourTimeFilter");
    const sortOrder = sortSelect.value;

    let filtered = TOURS.filter((t) => {
      if (selectedAirlines.length && !selectedAirlines.includes(t.airline)) return false;
      if (selectedTimes.length && !selectedTimes.includes(getDeparturePeriod(t.departTime))) return false;
      return true;
    });

    if (sortOrder === "asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "desc") {
      filtered.sort((a, b) => b.price - a.price);
    }

    renderTours(filtered);
  }

  function renderTours(list) {
    toursCountEl.textContent = list.length;

    if (!list.length) {
      toursListEl.innerHTML = `
        <div class="empty-state">
          <h3>Không có tour phù hợp với bộ lọc</h3>
          <p>Vui lòng thử chọn lại hãng bay hoặc khung giờ cất cánh khác.</p>
          <button type="button" class="btn btn-primary" id="clearToursEmptyBtn">Xem tất cả tour</button>
        </div>
      `;
      document.getElementById("clearToursEmptyBtn").addEventListener("click", resetFilters);
      return;
    }

    toursListEl.innerHTML = list
      .map(
        (t) => `
        <article class="card card-hover tour-list-card" onclick="window.location.href='tour-detail.html?id=${t.id}'">
          <div class="tour-list-thumb">
            <img src="${t.thumbnail}" alt="${t.title}" onerror="this.src='${fallbackImg}'" />
          </div>
          <div class="tour-list-content">
            <div>
              <div class="tour-list-top">
                <span class="badge badge-primary">${t.duration}</span>
                <span style="font-size: 13px; color: var(--text-secondary); font-weight: 600;">${t.travelAgency}</span>
              </div>
              <h3 class="tour-list-title" style="margin-top: 8px;">${t.title}</h3>
              <div class="tour-list-meta">
                <span>✈ Hãng bay: <strong>${t.airline}</strong></span>
                <span>📅 Cất cánh: <strong>${t.departDate} (${t.departTime})</strong></span>
                <span>⏱ Thời gian bay: <strong>${t.flightDuration}</strong></span>
              </div>
            </div>

            <div class="tour-list-services">
              ${t.services.map((s) => `<span class="badge badge-neutral">✓ ${s}</span>`).join("")}
            </div>

            <div class="tour-list-bottom">
              <div>
                <span style="font-size: 12px; color: var(--text-secondary); display: block;">Giá trọn gói / khách</span>
                <span style="font-size: 22px; font-weight: 700; color: var(--primary);">${formatCurrency(t.price)}</span>
              </div>
              <a href="tour-detail.html?id=${t.id}" class="btn btn-primary" onclick="event.stopPropagation()">Xem chi tiết</a>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  function resetFilters() {
    sortSelect.value = "default";
    document.querySelectorAll('#tourFilterSidebar input[type="checkbox"]').forEach((cb) => (cb.checked = false));
    applyFilters();
  }

  document.querySelectorAll('#tourFilterSidebar input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener("change", applyFilters);
  });
  sortSelect.addEventListener("change", applyFilters);
  resetBtn.addEventListener("click", resetFilters);

  applyFilters();
});
