// 스케줄 필터 기능
function showSchedule(type) {
  console.log("스케줄 필터:", type);

  // 필터 버튼 스타일 업데이트
  const customerBtn = document.getElementById("customer-filter");
  const partnerBtn = document.getElementById("partner-filter");
  const agencyBtn = document.getElementById("agency-filter");
  const calendarTitle = document.getElementById("calendar-title");

  // 모든 버튼 초기화
  if (customerBtn && partnerBtn && agencyBtn) {
    customerBtn.style.background = "white";
    customerBtn.style.border = "2px solid #255ffe";
    customerBtn.style.color = "#255ffe";
    customerBtn.classList.remove("active");

    partnerBtn.style.background = "white";
    partnerBtn.style.border = "2px solid #10b981";
    partnerBtn.style.color = "#10b981";
    partnerBtn.classList.remove("active");

    agencyBtn.style.background = "white";
    agencyBtn.style.border = "2px solid #8b5cf6";
    agencyBtn.style.color = "#8b5cf6";
    agencyBtn.classList.remove("active");

    // 선택된 버튼 스타일링
    if (type === "customer") {
      customerBtn.style.background =
        "linear-gradient(135deg, #255ffe 0%, #1d4ed8 100%)";
      customerBtn.style.border = "none";
      customerBtn.style.color = "white";
      customerBtn.classList.add("active");
      if (calendarTitle) calendarTitle.textContent = "고객사 스케줄";
    } else if (type === "partner") {
      partnerBtn.style.background =
        "linear-gradient(135deg, #10b981 0%, #059669 100%)";
      partnerBtn.style.border = "none";
      partnerBtn.style.color = "white";
      partnerBtn.classList.add("active");
      if (calendarTitle) calendarTitle.textContent = "파트너사 스케줄";
    } else if (type === "agency") {
      agencyBtn.style.background =
        "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)";
      agencyBtn.style.border = "none";
      agencyBtn.style.color = "white";
      agencyBtn.classList.add("active");
      if (calendarTitle) calendarTitle.textContent = "대행사 스케줄";
    }
  }

  // 실제 구현에서는 여기서 해당 타입의 스케줄 데이터를 로드해야 함
  updateCalendarEvents(type);
}

// 캘린더 이벤트 업데이트
function updateCalendarEvents(type) {
  const calendarBody = document.getElementById("calendar-body");
  if (!calendarBody) return;

  // 각 타입별 스케줄 데이터
  const scheduleData = {
    customer: {
      title: "고객사 스케줄",
      events: {
        1: "ABC 마케팅 미팅",
        3: "디지털플러스 검토",
        5: "스마트솔루션 론칭",
        9: "이노베이션 승인",
        13: "글로벌테크 재검토",
        15: "퓨처마케팅 캠페인",
      },
    },
    partner: {
      title: "파트너사 스케줄",
      events: {
        2: "인플루언서 매칭",
        4: "콘텐츠 검토",
        8: "성과 분석 미팅",
        12: "정산 처리",
        16: "새 파트너 등록",
        20: "품질 관리 점검",
        24: "월간 리뷰",
      },
    },
    agency: {
      title: "대행사 스케줄",
      events: {
        1: "대행사 등록 심사",
        6: "계약 갱신",
        10: "성과 평가",
        14: "교육 세션",
        18: "정책 업데이트",
        22: "월간 보고서",
        28: "분기 평가",
      },
    },
  };

  const data = scheduleData[type];
  if (!data) return;

  // 캘린더 바디 초기화
  calendarBody.innerHTML = "";

  // 30일 캘린더 생성
  for (let day = 1; day <= 30; day++) {
    const dayElement = document.createElement("div");
    dayElement.className = "calendar-day";

    // 일요일과 토요일 클래스 추가
    if (day === 1 || day === 8 || day === 15 || day === 22 || day === 29) {
      dayElement.classList.add("sunday");
    }
    if (day === 7 || day === 14 || day === 21 || day === 28) {
      dayElement.classList.add("saturday");
    }

    // 오늘 날짜 표시 (11일)
    if (day === 11) {
      dayElement.classList.add("today");
    }

    // 날짜 번호
    const dayNumber = document.createElement("div");
    dayNumber.className = "day-number";
    if (day === 1 || day === 8 || day === 15 || day === 22 || day === 29) {
      dayNumber.classList.add("sunday");
    }
    if (day === 7 || day === 14 || day === 21 || day === 28) {
      dayNumber.classList.add("saturday");
    }
    dayNumber.textContent = day;
    dayElement.appendChild(dayNumber);

    // 해당 날짜에 이벤트가 있으면 추가
    if (data.events[day]) {
      const eventElement = document.createElement("div");
      eventElement.className = `event ${type}-event`;
      eventElement.textContent = data.events[day];
      dayElement.appendChild(eventElement);
    }

    // 오늘 날짜에 "오늘" 표시
    if (day === 11) {
      const todayEvent = document.createElement("div");
      todayEvent.className = "event today-event";
      todayEvent.textContent = "오늘";
      dayElement.appendChild(todayEvent);
    }

    calendarBody.appendChild(dayElement);
  }

  // 빈 날짜들 추가 (31일 이후)
  for (let i = 0; i < 5; i++) {
    const emptyDay = document.createElement("div");
    emptyDay.className = "calendar-day empty";
    calendarBody.appendChild(emptyDay);
  }

  // 이벤트 클릭 이벤트 다시 추가
  const events = document.querySelectorAll(".event");
  events.forEach((event) => {
    event.addEventListener("click", function () {
      const eventText = this.textContent;
      if (eventText !== "오늘") {
        alert(`"${eventText}" 일정을 클릭했습니다.`);
      }
    });
  });
}

// 이전 달로 이동
function previousMonth() {
  console.log("이전 달로 이동");
  alert("이전 달로 이동합니다.");
}

// 다음 달로 이동
function nextMonth() {
  console.log("다음 달로 이동");
  alert("다음 달로 이동합니다.");
}

// 페이지 로드 시 기본 설정
function initScheduleManagementComponent() {
  console.log("스케줄 관리 컴포넌트 초기화");
  // 기본적으로 고객사 스케줄 표시
  showSchedule("customer");

  // 이벤트 클릭 이벤트 추가
  const events = document.querySelectorAll(".event");
  events.forEach((event) => {
    event.addEventListener("click", function () {
      const eventText = this.textContent;
      alert(`"${eventText}" 일정을 클릭했습니다.`);
    });
  });
}

// 전역 등록
window.showSchedule = showSchedule;
window.previousMonth = previousMonth;
window.nextMonth = nextMonth;
window.initScheduleManagementComponent = initScheduleManagementComponent;
