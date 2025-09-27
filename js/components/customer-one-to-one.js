let selectedFiles = [];
let currentInquiryType = "general";

function selectInquiryType(type) {
  currentInquiryType = type;
  document
    .querySelectorAll(".inquiry-type-btn")
    .forEach((btn) => btn.classList.remove("active"));
  document.querySelector(`[data-type="${type}"]`)?.classList.add("active");
  const sel = document.getElementById("inquiryType");
  if (sel) sel.value = type;
}

function updateFileList() {
  const fileList = document.getElementById("fileList");
  if (!fileList) return;
  fileList.innerHTML = "";
  selectedFiles.forEach((file, index) => {
    const item = document.createElement("div");
    item.className = "file-item";
    item.innerHTML = `<div class="file-info"><span class="file-name">${
      file.name
    }</span><span class="file-size">${(file.size / 1024 / 1024).toFixed(
      2
    )}MB</span></div><button type="button" class="remove-file-btn" onclick="removeFile(${index})">×</button>`;
    fileList.appendChild(item);
  });
}

function removeFile(index) {
  selectedFiles.splice(index, 1);
  updateFileList();
}

function submitInquiry(event) {
  event.preventDefault();

  const formData = {
    inquiryType: document.getElementById("inquiryType").value,
    priority: document.getElementById("priority").value,
    clientName: document.getElementById("clientName").value,
    contactName: document.getElementById("contactName").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    subject: document.getElementById("subject").value,
    message: document.getElementById("message").value,
    files: selectedFiles,
  };

  // 실제로는 서버에 전송
  console.log("문의 데이터:", formData);
  alert("문의가 성공적으로 접수되었습니다. 빠른 시일 내에 답변드리겠습니다.");

  resetForm();
}

function resetForm() {
  document.getElementById("inquiryForm").reset();
  selectedFiles = [];
  updateFileList();
  selectInquiryType("general");
}

function viewInquiryDetail(id) {
  // 실제로는 서버에서 상세 정보를 가져와야 함
  const inquiries = {
    1: {
      title: "캠페인 진행률이 업데이트되지 않습니다",
      type: "기술 문의",
      date: "2025-01-15 14:30",
      status: "답변완료",
      content:
        "쿠팡 구매평 캠페인이 진행 중인데 진행률이 3일째 업데이트되지 않고 있습니다. 확인 부탁드립니다.",
      answer:
        "안녕하세요. 캠페인 진행률 업데이트 지연 문제를 확인했습니다. 현재 시스템 점검 중이며, 내일 오전 중에 정상화될 예정입니다. 불편을 드려 죄송합니다.",
    },
    2: {
      title: "예치금 충전 문의",
      type: "결제 문의",
      date: "2025-01-14 16:45",
      status: "답변대기",
      content:
        "예치금을 충전했는데 아직 반영되지 않았습니다. 언제쯤 반영될까요?",
      answer: null,
    },
    3: {
      title: "새로운 캠페인 유형 추가 요청",
      type: "일반 문의",
      date: "2025-01-13 11:20",
      status: "답변완료",
      content: "네이버 쇼핑 리뷰 캠페인도 추가해주실 수 있나요?",
      answer:
        "네이버 쇼핑 리뷰 캠페인 추가 요청을 검토 중입니다. 2월 중에 새로운 캠페인 유형으로 추가될 예정입니다. 공지사항을 통해 안내드리겠습니다.",
    },
  };

  const inquiry = inquiries[id];
  if (!inquiry) return;

  // 모달이나 상세 페이지로 표시
  alert(
    `문의 상세 정보\n\n제목: ${inquiry.title}\n유형: ${inquiry.type}\n등록일: ${
      inquiry.date
    }\n상태: ${inquiry.status}\n\n내용: ${inquiry.content}\n\n${
      inquiry.answer
        ? `답변: ${inquiry.answer}`
        : "아직 답변이 등록되지 않았습니다."
    }`
  );
}

function initCustomerOneToOne() {
  // 파일 업로드 이벤트 리스너
  const fileInput = document.getElementById("fileInput");
  if (fileInput) {
    fileInput.addEventListener("change", function (e) {
      const files = Array.from(e.target.files);
      selectedFiles = [...selectedFiles, ...files];
      updateFileList();
    });
  }

  // 드래그 앤 드롭 이벤트
  const uploadArea = document.querySelector(".file-upload-area");
  if (uploadArea) {
    uploadArea.addEventListener("dragover", function (e) {
      e.preventDefault();
      uploadArea.style.borderColor = "#3b82f6";
      uploadArea.style.background = "#f0f9ff";
    });

    uploadArea.addEventListener("dragleave", function (e) {
      e.preventDefault();
      uploadArea.style.borderColor = "#d1d5db";
      uploadArea.style.background = "#f9fafb";
    });

    uploadArea.addEventListener("drop", function (e) {
      e.preventDefault();
      uploadArea.style.borderColor = "#d1d5db";
      uploadArea.style.background = "#f9fafb";

      const files = Array.from(e.dataTransfer.files);
      selectedFiles = [...selectedFiles, ...files];
      updateFileList();
    });
  }
}

// 전역 노출
window.selectInquiryType = selectInquiryType;
window.removeFile = removeFile;
window.submitInquiry = submitInquiry;
window.resetForm = resetForm;
window.viewInquiryDetail = viewInquiryDetail;
window.initCustomerOneToOne = initCustomerOneToOne;
