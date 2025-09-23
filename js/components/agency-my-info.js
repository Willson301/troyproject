function saveTaxInfo() {
  alert("세금계산서 정보 저장 기능은 준비 중입니다.");
}

function showUserInfoModal() {
  document.getElementById("userInfoModal").style.display = "flex";
}

function closeUserInfoModal() {
  document.getElementById("userInfoModal").style.display = "none";
}

function initAgencyMyInfo() {
  // 모달 외부 클릭 시 닫기
  document.addEventListener("click", function (e) {
    const modal = document.getElementById("userInfoModal");
    if (e.target === modal) {
      closeUserInfoModal();
    }
  });

  // 체크박스 토글 기능
  const checkbox = document.getElementById("doNotDisturb");
  if (checkbox) {
    checkbox.addEventListener("change", function () {
      if (this.checked) {
        console.log("방해금지모드 활성화");
      } else {
        console.log("방해금지모드 비활성화");
      }
    });
  }

  // 폼 입력 필드 이벤트 리스너
  const formInputs = document.querySelectorAll(".form-input, .tax-input");
  formInputs.forEach((input) => {
    input.addEventListener("focus", function () {
      this.style.borderColor = "#255ffe";
      this.style.boxShadow = "0 0 0 3px rgba(37, 95, 254, 0.1)";
    });

    input.addEventListener("blur", function () {
      this.style.borderColor = "#e2e8f0";
      this.style.boxShadow = "none";
    });
  });

  // 저장 버튼 이벤트
  const saveBtn = document.querySelector(".save-btn");
  if (saveBtn) {
    saveBtn.addEventListener("click", function () {
      alert("담당자 정보가 저장되었습니다.");
    });
  }
}

window.initAgencyMyInfo = initAgencyMyInfo;
