// 대행사 스케줄 관리 컴포넌트 초기화
function initAgencyScheduleManagement() {
  initializeCalendar();
}

// 이하 로직은 제공된 원본의 핵심만 발췌하여 동작하도록 구성
let currentView = "calendar";
let currentDate = new Date();
let schedules = [
  {
    id: 1,
    campaignName: "백마로지스 쿠팡 구매평",
    clientName: "백마로지스",
    startDate: "2025-09-10T09:00",
    endDate: "2025-09-12T18:00",
  },
  {
    id: 2,
    campaignName: "바눈 인스타그램 체험단",
    clientName: "바눈",
    startDate: "2025-09-10T10:00",
    endDate: "2025-09-15T17:00",
  },
];

function initializeCalendar() {
  updateCalendarHeader();
  generateCalendarGrid();
}

function updateCalendarHeader() {
  const monthNames = [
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
  const year = currentDate.getFullYear();
  const month = monthNames[currentDate.getMonth()];
  const el = document.getElementById("currentMonth");
  if (el) el.textContent = `${year}년 ${month}`;
}

function generateCalendarGrid() {
  const calendarGrid = document.getElementById("calendarGrid");
  if (!calendarGrid) return;
  calendarGrid.innerHTML = "";
  calendarGrid.style.cssText = `display:grid; grid-template-columns:repeat(7,1fr); gap:4px; background:#e2e8f0; border-radius:12px; overflow:hidden; box-shadow:0 4px 12px rgba(0,0,0,0.1); padding:8px;`;

  const firstDay = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  );
  const lastDay = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  );
  const startDate = new Date(firstDay);
  startDate.setDate(startDate.getDate() - firstDay.getDay());
  const daysInMonth = lastDay.getDate();
  const startDayOfWeek = firstDay.getDay();
  const totalCells = Math.ceil((daysInMonth + startDayOfWeek) / 7) * 7;

  const dayHeaders = ["일", "월", "화", "수", "목", "금", "토"];
  dayHeaders.forEach((day) => {
    const dayHeader = document.createElement("div");
    dayHeader.textContent = day;
    dayHeader.style.cssText = `background:linear-gradient(135deg,#f8fafc 0%, #e2e8f0 100%); padding:16px 8px; text-align:center; font-weight:600; color:#64748b; border-bottom:2px solid #e2e8f0; border-radius:8px 8px 0 0; margin-bottom:8px;`;
    calendarGrid.appendChild(dayHeader);
  });

  for (let i = 0; i < totalCells; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);
    if (date.getMonth() !== currentDate.getMonth()) {
      const empty = document.createElement("div");
      empty.style.cssText = `background: transparent;`;
      calendarGrid.appendChild(empty);
      continue;
    }
    const day = document.createElement("div");
    day.className = "calendar-day";
    day.style.cssText = `background:white; padding:16px 8px; min-height:120px; position:relative; border:1px solid #f1f5f9; border-radius:8px; margin:1px;`;

    const today = new Date();
    if (date.toDateString() === today.toDateString()) {
      day.style.background = "linear-gradient(135deg,#eff6ff 0%, #dbeafe 100%)";
      day.style.border = "2px solid #3b82f6";
    }

    const num = document.createElement("div");
    num.className = "calendar-day-number";
    num.textContent = date.getDate();
    num.style.cssText = `font-weight:600; margin-bottom:8px; color:#1e293b;`;
    day.appendChild(num);

    const daySchedules = getSchedulesForDate(date);
    daySchedules.slice(0, 3).forEach((s) => {
      const ev = document.createElement("div");
      ev.className = "calendar-event";
      ev.textContent = s.campaignName;
      ev.title = `${s.campaignName}\n${s.clientName}`;
      ev.style.cssText = `background:#3b82f6; color:white; padding:2px 6px; border-radius:4px; font-size:11px; margin-bottom:2px; cursor:pointer; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;`;
      day.appendChild(ev);
    });

    calendarGrid.appendChild(day);
  }
}

function getSchedulesForDate(date) {
  return schedules.filter((s) => {
    const start = new Date(s.startDate);
    const end = new Date(s.endDate);
    return date >= start && date <= end;
  });
}

function changeMonth(direction) {
  currentDate.setMonth(currentDate.getMonth() + direction);
  updateCalendarHeader();
  generateCalendarGrid();
}

function switchView(view) {
  currentView = view;
  document
    .querySelectorAll(".view-content")
    .forEach((c) => c.classList.remove("active"));
  const viewEl = document.getElementById(`${view}View`);
  if (viewEl) viewEl.classList.add("active");
}

function resetFilters() {
  const el = document.getElementById("searchInput");
  if (el) el.value = "";
}
function applyFilters() {
  generateCalendarGrid();
}

// 전역 노출
window.initAgencyScheduleManagement = initAgencyScheduleManagement;
