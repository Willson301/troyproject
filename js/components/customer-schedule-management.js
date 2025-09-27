// 고객 스케줄 관리 JavaScript (대시보드 로더용)

let currentDate = new Date();
let currentView = "calendar";

function switchView(view) {
  document
    .querySelectorAll(".view-content")
    .forEach((v) => v.classList.remove("active"));
  document.getElementById(view + "View").classList.add("active");

  document
    .querySelectorAll("#calendarBtn, #tableBtn")
    .forEach((btn) => btn.classList.remove("search-btn"));
  document
    .querySelectorAll("#calendarBtn, #tableBtn")
    .forEach((btn) => btn.classList.add("reset-btn"));

  if (view === "calendar") {
    document.getElementById("calendarBtn").classList.remove("reset-btn");
    document.getElementById("calendarBtn").classList.add("search-btn");
  } else {
    document.getElementById("tableBtn").classList.remove("reset-btn");
    document.getElementById("tableBtn").classList.add("search-btn");
  }

  currentView = view;
  if (view === "calendar") {
    generateCalendar();
  }
}

function changeMonth(delta) {
  currentDate.setMonth(currentDate.getMonth() + delta);
  updateCurrentMonth();
  generateCalendar();
}

function updateCurrentMonth() {
  const months = [
    "1월",
    "2월",
    "3월",
    "4월",
    "5월",
    "6월",
    "7월",
    "8월",
    "9월",
    "10월",
    "11월",
    "12월",
  ];
  document.getElementById(
    "currentMonth"
  ).textContent = `${currentDate.getFullYear()}년 ${
    months[currentDate.getMonth()]
  }`;
}

function generateCalendar() {
  const grid = document.getElementById("calendarGrid");
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startingDayOfWeek = firstDay.getDay();
  const daysInMonth = lastDay.getDate();

  let html = '<div class="calendar-header">';
  const dayNames = ["일", "월", "화", "수", "목", "금", "토"];
  dayNames.forEach((day) => {
    html += `<div class="calendar-day-name">${day}</div>`;
  });
  html += '</div><div class="calendar-days">';

  for (let i = 0; i < startingDayOfWeek; i++) {
    html += '<div class="calendar-day empty"></div>';
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const isToday =
      new Date().toDateString() === new Date(year, month, day).toDateString();
    html +=
      `<div class="calendar-day ${isToday ? "today" : ""}">` +
      `<span class="day-number">${day}</span>` +
      `<div class="day-events">${getEventsForDay(year, month, day)}</div>` +
      `</div>`;
  }

  html += "</div>";
  grid.innerHTML = html;
}

function getEventsForDay(year, month, day) {
  const events = [];
  if (month === 7 && day === 3)
    events.push('<div class="event blue">쿠팡 구매평 시작</div>');
  if (month === 7 && day === 21)
    events.push('<div class="event blue">쿠팡 구매평 종료</div>');
  if (month === 7 && day === 10)
    events.push('<div class="event orange">인스타 체험단 시작</div>');
  if (month === 7 && day === 25)
    events.push('<div class="event orange">인스타 체험단 종료</div>');
  return events.join("");
}

function applyFilters() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();
  console.log("검색어:", searchTerm);
}

function resetFilters() {
  document.getElementById("searchInput").value = "";
}

// 초기화 훅
function initCustomerScheduleManagement() {
  updateCurrentMonth();
  generateCalendar();
}

// 전역 노출 (inline 핸들러/로더에서 접근 가능)
window.switchView = switchView;
window.changeMonth = changeMonth;
window.applyFilters = applyFilters;
window.resetFilters = resetFilters;
window.initCustomerScheduleManagement = initCustomerScheduleManagement;
