// 결제내역 전용 스크립트 (컴포넌트용)
let paymentData = [
  {
    id: 1,
    date: "2025-09-08",
    time: "14:30",
    campaignName: "쿠팡 구매평 캠페인",
    campaignId: "AG202409081430A001",
    clientName: "ABC 쇼핑몰",
    clientContact: "김대표",
    service: "review",
    serviceLabel: "쿠팡구매평",
    quantity: 200,
    unitPrice: 2500,
    totalAmount: 500000,
    status: "progress",
    statusLabel: "진행중",
    paymentMethod: "deposit",
    tags: ["pick"],
  },
  {
    id: 2,
    date: "2025-09-07",
    time: "16:45",
    campaignName: "인스타그램 체험단",
    campaignId: "AG202409071645A002",
    clientName: "뷰티 브랜드",
    clientContact: "이매니저",
    service: "experience",
    serviceLabel: "체험단",
    quantity: 50,
    unitPrice: 3000,
    totalAmount: 150000,
    status: "completed",
    statusLabel: "완료",
    paymentMethod: "deposit",
    tags: ["feature"],
  },
  {
    id: 3,
    date: "2025-09-06",
    time: "11:20",
    campaignName: "네이버 블로그 리뷰",
    campaignId: "AG202409061120A003",
    clientName: "홈데코 브랜드",
    clientContact: "박팀장",
    service: "content",
    serviceLabel: "콘텐츠제작",
    quantity: 30,
    unitPrice: 4000,
    totalAmount: 120000,
    status: "completed",
    statusLabel: "완료",
    paymentMethod: "deposit",
    tags: [],
  },
  {
    id: 4,
    date: "2025-09-05",
    time: "09:15",
    campaignName: "대량 캠페인 등록",
    campaignId: "AG202409050915A004",
    clientName: "패션 브랜드",
    clientContact: "최대표",
    service: "review",
    serviceLabel: "쿠팡구매평",
    quantity: 500,
    unitPrice: 2500,
    totalAmount: 1250000,
    status: "progress",
    statusLabel: "진행중",
    paymentMethod: "deposit",
    tags: ["pick"],
  },
  {
    id: 5,
    date: "2025-09-04",
    time: "15:30",
    campaignName: "포토구매평 캠페인",
    campaignId: "AG202409041530A005",
    clientName: "전자제품 쇼핑몰",
    clientContact: "정사장",
    service: "photo",
    serviceLabel: "포토구매평",
    quantity: 100,
    unitPrice: 3500,
    totalAmount: 350000,
    status: "completed",
    statusLabel: "완료",
    paymentMethod: "deposit",
    tags: [],
  },
  {
    id: 6,
    date: "2025-09-03",
    time: "13:45",
    campaignName: "예치금 충전",
    campaignId: "DEPOSIT202409031345",
    clientName: "-",
    clientContact: "예치금 충전",
    service: "deposit",
    serviceLabel: "충전",
    quantity: 0,
    unitPrice: 0,
    totalAmount: 1000000,
    status: "completed",
    statusLabel: "완료",
    paymentMethod: "transfer",
    tags: ["feature"],
  },
];

function applyFilters() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();
  const serviceFilter = document.getElementById("serviceFilter").value;
  const statusFilter = document.getElementById("statusFilter").value;
  const filtered = paymentData.filter((p) => {
    if (
      searchTerm &&
      !p.campaignName.toLowerCase().includes(searchTerm) &&
      !p.clientName.toLowerCase().includes(searchTerm)
    )
      return false;
    if (serviceFilter !== "all" && p.service !== serviceFilter) return false;
    if (statusFilter !== "all" && p.status !== statusFilter) return false;
    return true;
  });
  updatePaymentTable(filtered);
}

function resetFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("serviceFilter").value = "all";
  document.getElementById("statusFilter").value = "all";
  updatePaymentTable(paymentData);
}

function updatePaymentTable(data) {
  const campaignList = document.querySelector(".campaign-list");
  const header = campaignList.querySelector(".campaign-header");
  campaignList.querySelectorAll(".campaign-item").forEach((n) => n.remove());
  data.forEach((p) => campaignList.appendChild(createPaymentItem(p)));
}

function createPaymentItem(payment) {
  const item = document.createElement("div");
  item.className = "campaign-item";
  const isDeposit = payment.service === "deposit";
  const amountColor = isDeposit ? "#10b981" : "#1e293b";
  const amountPrefix = isDeposit ? "+" : "";
  item.innerHTML = `
    <div class="campaign-status"><div style="font-weight:600;color:#1e293b;">${
      payment.date
    }</div><div style="font-size:12px;color:#64748b;">${
    payment.time
  }</div></div>
    <div class="campaign-info"><h3>${
      payment.campaignName
    }</h3><div class="campaign-id">${payment.campaignId}</div>
      ${
        payment.tags.length
          ? `<div class="campaign-tags">${payment.tags
              .map((t) => `<span class="tag ${t}">${getTagLabel(t)}</span>`)
              .join("")}</div>`
          : ""
      }
    </div>
    <div class="campaign-status"><div>${
      payment.clientName
    }</div><div style="font-size:12px;color:#64748b;">${
    payment.clientContact
  }</div></div>
    <div class="campaign-status"><span class="status-badge ${getServiceColor(
      payment.service
    )}">${payment.serviceLabel}</span></div>
    <div class="campaign-status">${
      isDeposit
        ? `<div style=\"font-weight:600;color:#1e293b;\">-</div><div style=\"font-size:12px;color:#64748b;\">-</div>`
        : `<div style=\"font-weight:600;color:#1e293b;\">${payment.quantity}개</div><div style=\"font-size:12px;color:#64748b;\">목표 유입</div>`
    }</div>
    <div class="campaign-status">${
      isDeposit
        ? `<div style=\"font-weight:600;color:#1e293b;\">-</div><div style=\"font-size:12px;color:#64748b;\">-</div>`
        : `<div style=\"font-weight:600;color:#1e293b;\">₩${payment.unitPrice.toLocaleString()}</div><div style=\"font-size:12px;color:#64748b;\">개당 단가</div>`
    }</div>
    <div class="campaign-status"><div style="font-weight:700;color:${amountColor};font-size:16px;">${amountPrefix}₩${payment.totalAmount.toLocaleString()}</div><div style="font-size:12px;color:#64748b;">${getPaymentMethodLabel(
    payment.paymentMethod
  )}</div></div>
    <div class="campaign-status"><span class="status-badge ${getStatusColor(
      payment.status
    )}">${payment.statusLabel}</span></div>`;
  return item;
}

function getTagLabel(tag) {
  return (
    { pick: "대행사 추천", feature: "고수익", bulk: "대량등록" }[tag] || tag
  );
}
function getServiceColor(s) {
  return (
    {
      review: "blue",
      photo: "blue",
      experience: "orange",
      content: "green",
      deposit: "green",
    }[s] || "blue"
  );
}
function getStatusColor(s) {
  return (
    { completed: "green", progress: "orange", cancelled: "red" }[s] || "blue"
  );
}
function getPaymentMethodLabel(m) {
  return (
    { deposit: "예치금 결제", transfer: "계좌이체", card: "카드결제" }[m] || m
  );
}

function exportPayments() {
  const csv = generatePaymentCSV(paymentData);
  downloadCSV(csv, "payment_history.csv");
  showNotification("결제내역이 내보내기되었습니다.", "success");
}
function generatePaymentCSV(data) {
  const headers = [
    "결제일",
    "캠페인명",
    "클라이언트",
    "서비스",
    "수량",
    "단가",
    "결제금액",
    "상태",
  ];
  const rows = [headers.join(",")];
  data.forEach((p) => {
    rows.push(
      [
        p.date + " " + p.time,
        p.campaignName,
        p.clientName,
        p.serviceLabel,
        p.quantity || "-",
        p.unitPrice || "-",
        p.totalAmount,
        p.statusLabel,
      ].join(",")
    );
  });
  return rows.join("\n");
}
function downloadCSV(content, filename) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
function showNotification(message, type = "info") {
  const n = document.createElement("div");
  n.className = `notification notification-${type}`;
  n.textContent = message;
  Object.assign(n.style, {
    position: "fixed",
    top: "20px",
    right: "20px",
    padding: "12px 20px",
    borderRadius: "8px",
    color: "#fff",
    fontWeight: "500",
    zIndex: "10000",
    animation: "slideIn 0.3s ease-out",
    backgroundColor:
      {
        success: "#10b981",
        error: "#ef4444",
        warning: "#f59e0b",
        info: "#3b82f6",
      }[type] || "#3b82f6",
  });
  document.body.appendChild(n);
  setTimeout(() => {
    n.style.animation = "slideOut 0.3s ease-out";
    setTimeout(() => n.parentNode && document.body.removeChild(n), 300);
  }, 3000);
}

function wireEvents() {
  const si = document.getElementById("searchInput");
  if (si) {
    si.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        applyFilters();
      }
    });
  }
  const sf = document.getElementById("serviceFilter");
  if (sf) {
    sf.addEventListener("change", applyFilters);
  }
  const st = document.getElementById("statusFilter");
  if (st) {
    st.addEventListener("change", applyFilters);
  }
}

function initPartnerPaymentHistory() {
  updatePaymentTable(paymentData);
  wireEvents();
}

window.initPartnerPaymentHistory = initPartnerPaymentHistory;
