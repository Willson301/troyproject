// 파트너 1:1 문의 전용 스크립트
let selectedFiles = [];
let currentInquiryType = "general";

function selectInquiryType(type) {
  currentInquiryType = type;
  document.querySelectorAll(".inquiry-type-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  const target = document.querySelector(`[data-type="${type}"]`);
  if (target) target.classList.add("active");
  const select = document.getElementById("inquiryType");
  if (select) select.value = type;
}

function setupFileInputListener() {
  const input = document.getElementById("fileInput");
  if (!input) return;
  input.addEventListener("change", function (e) {
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      if (file.size > 10 * 1024 * 1024) {
        alert("파일 크기는 10MB를 초과할 수 없습니다.");
        return;
      }
      selectedFiles.push(file);
    });
    updateFileList();
  });
}

function updateFileList() {
  const fileList = document.getElementById("fileList");
  if (!fileList) return;
  fileList.innerHTML = "";
  selectedFiles.forEach((file, index) => {
    const fileItem = document.createElement("div");
    fileItem.className = "file-item";
    fileItem.innerHTML = `
      <div class="file-info">
        <span class="file-name">${file.name}</span>
        <span class="file-size">${(file.size / 1024 / 1024).toFixed(2)}MB</span>
      </div>
      <button type="button" class="remove-file-btn" onclick="removeFile(${index})">×</button>
    `;
    fileList.appendChild(fileItem);
  });
}

function removeFile(index) {
  selectedFiles.splice(index, 1);
  updateFileList();
}

function submitInquiry(event) {
  event.preventDefault();
  const formData = new FormData();
  formData.append("type", document.getElementById("inquiryType").value);
  formData.append("priority", document.getElementById("priority").value);
  formData.append("clientName", document.getElementById("clientName").value);
  formData.append("contactName", document.getElementById("contactName").value);
  formData.append("email", document.getElementById("email").value);
  formData.append("phone", document.getElementById("phone").value);
  formData.append("subject", document.getElementById("subject").value);
  formData.append("message", document.getElementById("message").value);
  selectedFiles.forEach((file) => formData.append("attachments", file));
  console.log("파트너 문의 제출:", Object.fromEntries(formData));
  alert("문의가 성공적으로 제출되었습니다. 빠른 시일 내에 답변드리겠습니다.");
  resetForm();
}

function resetForm() {
  const form = document.getElementById("inquiryForm");
  if (form) form.reset();
  selectedFiles = [];
  updateFileList();
  selectInquiryType("general");
}

function viewInquiryDetail(id) {
  alert(`문의 상세보기 (ID: ${id})`);
}

function initPartnerSupport() {
  // 초기 상태 세팅
  selectInquiryType("general");
  setupFileInputListener();
}

// 전역 노출
window.initPartnerSupport = initPartnerSupport;
