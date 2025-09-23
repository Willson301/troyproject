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
  console.log("문의 제출:", Object.fromEntries(formData));
  showNotification(
    "문의가 성공적으로 제출되었습니다. 빠른 시일 내에 답변드리겠습니다.",
    "success"
  );
  resetForm();
}

function resetForm() {
  document.getElementById("inquiryForm").reset();
  selectedFiles = [];
  updateFileList();
  selectInquiryType("general");
}

function viewInquiryDetail(id) {
  alert(`문의 상세보기 (ID: ${id})`);
}

function showNotification(message, type = "info") {
  const div = document.createElement("div");
  div.textContent = message;
  div.style.cssText =
    "position:fixed;top:20px;right:20px;padding:12px 20px;border-radius:8px;color:#fff;font-weight:500;z-index:10000";
  const colors = {
    success: "#10b981",
    error: "#ef4444",
    warning: "#f59e0b",
    info: "#3b82f6",
  };
  div.style.backgroundColor = colors[type] || colors.info;
  document.body.appendChild(div);
  setTimeout(() => {
    document.body.removeChild(div);
  }, 3000);
}

function initAgencyOneToOne() {
  document
    .getElementById("fileInput")
    ?.addEventListener("change", function (e) {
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
  selectInquiryType("general");
}

window.initAgencyOneToOne = initAgencyOneToOne;
