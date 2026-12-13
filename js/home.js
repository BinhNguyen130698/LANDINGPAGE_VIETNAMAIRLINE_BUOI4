document.addEventListener("DOMContentLoaded", async () => {
  await window.appDataReady;
  const fromSelect = document.getElementById("fromSelect");
  const toSelect = document.getElementById("toSelect");
  const swapBtn = document.getElementById("swapAirportsBtn");
  const departInput = document.getElementById("departDate");
  const returnInput = document.getElementById("returnDate");
  const returnGroup = document.getElementById("returnDateGroup");
  const tripRadios = document.querySelectorAll('input[name="tripType"]');
  const searchForm = document.getElementById("homeSearchForm");

  // Populate airport dropdowns
  AIRPORTS.forEach((ap) => {
    const opt1 = new Option(ap.label, ap.code);
    const opt2 = new Option(ap.label, ap.code);
    fromSelect.add(opt1);
    toSelect.add(opt2);
  });
  fromSelect.value = "HAN";
  toSelect.value = "SGN";

  // Default dates
  const today = new Date();
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 5);
  departInput.value = today.toISOString().split("T")[0];
  returnInput.value = nextWeek.toISOString().split("T")[0];

  // Toggle roundtrip / oneway
  tripRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      if (radio.value === "oneway" && radio.checked) {
        returnInput.disabled = true;
        returnGroup.style.opacity = "0.5";
      } else if (radio.value === "roundtrip" && radio.checked) {
        returnInput.disabled = false;
        returnGroup.style.opacity = "1";
      }
    });
  });

  // Swap origin & destination
  swapBtn.addEventListener("click", () => {
    const temp = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = temp;
  });

  // Submit search -> flights.html
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const tripType = document.querySelector('input[name="tripType"]:checked').value;
    const params = new URLSearchParams({
      tripType,
      from: fromSelect.value,
      to: toSelect.value,
      depart: departInput.value
    });
    if (tripType === "roundtrip" && returnInput.value) {
      params.set("return", returnInput.value);
    }
    window.location.href = `flights.html?${params.toString()}`;
  });

  // Render 8 featured tours
  const toursGrid = document.getElementById("homeToursGrid");
  const fallbackImg = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><rect width='600' height='400' fill='%23E6F2F8'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='22' fill='%23006494'>Vietnam Airlines Tour</text></svg>";

  toursGrid.innerHTML = TOURS.slice(0, 8)
    .map(
      (tour) => `
      <article class="card card-hover tour-card-home" onclick="window.location.href='tours.html?highlight=${tour.id}'">
        <div class="tour-thumb-wrap">
          <img src="${tour.thumbnail}" alt="${tour.title}" onerror="this.src='${fallbackImg}'" />
          <span class="tour-duration-pill">${tour.duration}</span>
        </div>
        <div class="tour-card-body">
          <div class="tour-agency">${tour.travelAgency}</div>
          <h3 class="tour-title">${tour.title}</h3>
          <div class="tour-card-footer">
            <span class="tour-price-label">Giá chỉ từ</span>
            <span class="tour-price">${formatCurrency(tour.price)}</span>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  // Render partner airlines
  const airlinesGrid = document.getElementById("homeAirlinesGrid");
  airlinesGrid.innerHTML = AIRLINES.map(
    (al) => `
      <a href="flights.html?airline=${encodeURIComponent(al.name)}" class="card card-hover airline-logo-card">
        <div class="airline-logo-box">
          <img src="${al.logo}" alt="${al.name}" />
        </div>
        <div class="airline-logo-name">${al.name}</div>
        <div class="airline-logo-sub">Xem chuyến bay →</div>
      </a>
    `
  ).join("");
});
