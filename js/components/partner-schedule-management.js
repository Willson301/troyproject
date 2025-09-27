// p6 스케줄 관리 로직 요약 이식
let partnerSchedulesCurrentDate = new Date();
let partnerSchedules = [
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
  {
    id: 3,
    campaignName: "킹기문주식회사 네이버 블로그",
    clientName: "킹기문주식회사",
    startDate: "2025-09-10T14:00",
    endDate: "2025-09-13T16:00",
  },
];

function initPartnerScheduleManagement() {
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
  const year = partnerSchedulesCurrentDate.getFullYear();
  const month = monthNames[partnerSchedulesCurrentDate.getMonth()];
  const el = document.getElementById("currentMonth");
  if (el) el.textContent = `${year}년 ${month}`;
}

function generateCalendarGrid() {
  const grid = document.getElementById("calendarGrid");
  if (!grid) return;
  grid.innerHTML = "";
  // 요일 헤더
  ["일", "월", "화", "수", "목", "금", "토"].forEach((d) => {
    const hd = document.createElement("div");
    hd.textContent = d;
    hd.style.cssText =
      "background:linear-gradient(135deg,#f8fafc 0%,#e2e8f0 100%);padding:16px 8px;text-align:center;font-weight:600;color:#64748b;border-bottom:2px solid #e2e8f0;border-radius:8px 8px 0 0;margin-bottom:8px;";
    grid.appendChild(hd);
  });
  const first = new Date(
    partnerSchedulesCurrentDate.getFullYear(),
    partnerSchedulesCurrentDate.getMonth(),
    1
  );
  const last = new Date(
    partnerSchedulesCurrentDate.getFullYear(),
    partnerSchedulesCurrentDate.getMonth() + 1,
    0
  );
  const start = new Date(first);
  start.setDate(start.getDate() - first.getDay());
  const daysInMonth = last.getDate();
  const startDow = first.getDay();
  const total = Math.ceil((daysInMonth + startDow) / 7) * 7;
  for (let i = 0; i < total; i++) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    if (date.getMonth() !== partnerSchedulesCurrentDate.getMonth()) {
      const empty = document.createElement("div");
      empty.style.cssText = "background:transparent;";
      grid.appendChild(empty);
      continue;
    }
    const cell = document.createElement("div");
    cell.className = "calendar-day";
    const num = document.createElement("div");
    num.className = "calendar-day-number";
    num.textContent = date.getDate();
    cell.appendChild(num);
    const ds = getSchedulesForDate(date);
    const max = 3;
    ds.slice(0, max).forEach((s) => {
      const ev = document.createElement("div");
      ev.className = "calendar-event";
      ev.textContent = s.campaignName;
      ev.title = `${s.campaignName}\n${s.clientName}`;
      ev.onclick = () => viewSchedule(s.id);
      cell.appendChild(ev);
    });
    if (ds.length > max) {
      const more = document.createElement("div");
      more.className = "calendar-more";
      more.textContent = `+${ds.length - max}`;
      more.title = `추가 일정 ${ds.length - max}개`;
      more.onclick = () => showAllSchedules(date, ds);
      cell.appendChild(more);
    }
    grid.appendChild(cell);
  }
}

function getSchedulesForDate(date) {
  return partnerSchedules.filter((s) => {
    const st = new Date(s.startDate);
    const en = new Date(s.endDate);
    return date >= st && date <= en;
  });
}

function changeMonth(dir) {
  partnerSchedulesCurrentDate.setMonth(
    partnerSchedulesCurrentDate.getMonth() + dir
  );
  updateCalendarHeader();
  generateCalendarGrid();
}
function switchView() {
  /* stub - 캘린더 외 뷰 생기면 확장 */
}
function resetFilters() {
  const si = document.getElementById("searchInput");
  if (si) si.value = "";
}
function applyFilters() {
  generateCalendarGrid();
}
function openAddScheduleModal() {
  const m = document.getElementById("scheduleModal");
  if (m) m.style.display = "flex";
}
function closeScheduleModal() {
  const m = document.getElementById("scheduleModal");
  if (m) m.style.display = "none";
}
function saveSchedule(e) {
  e.preventDefault();
  alert("일정 저장 기능은 준비 중입니다.");
  closeScheduleModal();
}
function viewSchedule(id) {
  const s = partnerSchedules.find((x) => x.id === id);
  if (!s) return;
  alert(`일정: ${s.campaignName}\n클라이언트: ${s.clientName}`);
}
function showAllSchedules(date, list) {
  const d = date.toLocaleDateString("ko-KR");
  let msg = `${d}의 모든 일정:\n\n`;
  list.forEach((s, i) => {
    msg += `${i + 1}. ${s.campaignName}\n   클라이언트: ${s.clientName}\n\n`;
  });
  alert(msg);
}

window.initPartnerScheduleManagement = initPartnerScheduleManagement;
// 전역에서 inline onclick 접근 가능하도록 노출
window.openAddScheduleModal = openAddScheduleModal;
window.closeScheduleModal = closeScheduleModal;
window.saveSchedule = saveSchedule;
