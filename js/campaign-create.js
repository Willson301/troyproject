let selectedCampaignType = "";
let selectedPlatform = "";
let selectedMission = "";

// 드래그앤드롭 기능
const imageUpload = document.getElementById("imageUpload");
const imageInput = document.getElementById("imageInput");

imageUpload.addEventListener("dragover", (e) => {
  e.preventDefault();
  imageUpload.classList.add("dragover");
});

imageUpload.addEventListener("dragleave", () => {
  imageUpload.classList.remove("dragover");
});

imageUpload.addEventListener("drop", (e) => {
  e.preventDefault();
  imageUpload.classList.remove("dragover");
  const files = e.dataTransfer.files;
  if (files.length > 0) {
    imageInput.files = files;
    handleImageUpload(files[0]);
  }
});

function checkShippingConditions(price) {
  if (!price || price === "") {
    return {
      isValid: false,
      message: "가격 정보 없음 - 쿠팡와우 적용가 또는 로켓무료배송 조건 미충족",
    };
  }

  const priceNum = parseInt(price.replace(/,/g, ""));

  return {
    isValid: true,
    message: `로켓무료배송 조건 충족 (${price}원)`,
  };
}

function extractCategoryFromTitle(title) {
  // 제품 카테고리 추출 로직 (세분화된 분류 체계)
  const categoryKeywords = {
    "패션의류/잡화>남성패션>속옷/잠옷>팬티": [
      "남자팬티",
      "남성팬티",
      "사각팬티",
      "남성드로즈",
      "언더웨어",
      "팬티",
    ],
    "패션의류/잡화>남성패션>속옷/잠옷>상의": [
      "남성속옷",
      "남자속옷상의",
      "런닝",
      "나시",
    ],
    "패션의류/잡화>남성패션>상의>셔츠": [
      "셔츠",
      "남성셔츠",
      "와이셔츠",
      "캐주얼셔츠",
    ],
    "패션의류/잡화>남성패션>하의>바지": [
      "바지",
      "남성바지",
      "청바지",
      "슬랙스",
      "조거팬츠",
    ],
    "패션의류/잡화>여성패션>상의>블라우스": ["블라우스", "여성상의", "셔츠"],
    "패션의류/잡화>여성패션>하의>치마": ["치마", "스커트", "원피스"],
    "뷰티>스킨케어>기초화장품": [
      "화장품",
      "스킨케어",
      "로션",
      "크림",
      "에센스",
    ],
    "뷰티>메이크업>베이스메이크업": [
      "메이크업",
      "파운데이션",
      "컨실러",
      "베이스",
    ],
    "가전제품>주방가전>조리가전": ["전자레인지", "에어프라이어", "믹서기"],
    "가전제품>생활가전>청소기": ["청소기", "로봇청소기", "무선청소기"],
    "생활용품>세제/세정제>세탁세제": ["세제", "세탁세제", "섬유유연제"],
    "생활용품>욕실용품>샴푸/린스": ["샴푸", "바디워시", "린스", "트리트먼트"],
    "식품>과자/간식>스낵": ["과자", "스낵", "간식"],
    "식품>음료>커피/차": ["음료", "커피", "차", "음료수"],
    "건강식품>영양제>종합비타민": [
      "건강식품",
      "비타민",
      "영양제",
      "건강보조식품",
    ],
  };

  // 제목에서 카테고리 찾기
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    if (keywords.some((keyword) => title.includes(keyword))) {
      return category;
    }
  }

  return "기타>미분류"; // 기본값
}

function extractKeywordsFromTitle(title) {
  // 제품명에서 핵심 키워드 3개 추출
  const keywords = [];

  // 브랜드명 추출
  const brandMatch = title.match(/^[가-힣A-Za-z0-9]+/);
  if (brandMatch) {
    keywords.push(brandMatch[0]);
  }

  // 주요 제품 카테고리/특징 키워드들
  const categoryKeywords = [
    "남자팬티",
    "남성드로즈",
    "사각팬티",
    "기능성",
    "항균",
    "퀵드라이",
    "고탄력",
    "입체",
    "오달",
    "안감",
    "세트",
    "속옷",
    "언더웨어",
    "드라이",
    "쿨",
    "통기성",
    "흡습",
    "속건",
    "편안한",
    "신축성",
  ];

  // 제목에서 카테고리 키워드 찾기
  categoryKeywords.forEach((keyword) => {
    if (
      title.includes(keyword) &&
      !keywords.includes(keyword) &&
      keywords.length < 3
    ) {
      keywords.push(keyword);
    }
  });

  // 키워드가 부족하면 제목에서 의미있는 단어 추출
  if (keywords.length < 3) {
    const titleWords = title.split(/[\s,]+/).filter(
      (word) =>
        word.length >= 2 &&
        !keywords.includes(word) &&
        !word.match(/^\d+$/) && // 숫자만 있는 단어 제외
        !word.includes("종") // '10종' 같은 단어 제외
    );

    titleWords.slice(0, 3 - keywords.length).forEach((word) => {
      keywords.push(word);
    });
  }

  return keywords.slice(0, 3); // 최대 3개만 반환
}

function handleImageUpload(file) {
  if (file && file.type.startsWith("image/")) {
    const reader = new FileReader();
    reader.onload = function (e) {
      imageUpload.innerHTML = `<img src="${e.target.result}" class="uploaded-image" alt="업로드된 이미지"><div class="image-upload-hint">이미지가 성공적으로 업로드되었습니다</div>`;
    };
    reader.readAsDataURL(file);
  }
}

imageInput.addEventListener("change", function (e) {
  const file = e.target.files[0];
  if (file) {
    handleImageUpload(file);
  }
});

function selectCampaignType(card, type) {
  document
    .querySelectorAll(".campaign-type-card")
    .forEach((c) => c.classList.remove("selected"));
  card.classList.add("selected");
  selectedCampaignType = type;
}

function selectPlatform(card, platform) {
  // 모든 플랫폼 카드의 선택 해제
  document
    .querySelectorAll(".platform-grid .platform-card")
    .forEach((c) => c.classList.remove("selected"));

  // 클릭한 카드만 선택
  card.classList.add("selected");
  selectedPlatform = platform;
}

function selectMission(card, mission) {
  // 모든 미션 카드의 선택 해제
  document
    .querySelectorAll(".campaign-type-grid .campaign-type-card")
    .forEach((c) => c.classList.remove("selected"));

  // 클릭한 카드만 선택
  card.classList.add("selected");
  selectedMission = mission;

  // 모든 안내문 숨김
  const rocketReviewNotice = document.getElementById("rocketReviewNotice");
  const rocketPremiumPhotoNotice = document.getElementById(
    "rocketPremiumPhotoNotice"
  );
  const fakePurchaseNotice = document.getElementById("fakePurchaseNotice");

  if (rocketReviewNotice) rocketReviewNotice.style.display = "none";
  if (rocketPremiumPhotoNotice) rocketPremiumPhotoNotice.style.display = "none";
  if (fakePurchaseNotice) fakePurchaseNotice.style.display = "none";

  // 선택한 미션에 해당하는 안내문만 표시
  if (mission === "rocket-review" && rocketReviewNotice) {
    rocketReviewNotice.style.display = "block";
  } else if (mission === "rocket-premium-photo" && rocketPremiumPhotoNotice) {
    rocketPremiumPhotoNotice.style.display = "block";
  } else if (mission === "fake-purchase" && fakePurchaseNotice) {
    fakePurchaseNotice.style.display = "block";
  }
}

function saveDraft() {
  alert("임시저장되었습니다.");
}

document
  .getElementById("campaignForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    if (!selectedCampaignType) {
      alert("캠페인 방식을 선택해주세요.");
      return;
    }
    if (!selectedPlatform) {
      alert("리뷰플랫폼을 선택해주세요.");
      return;
    }
    if (!selectedMission) {
      alert("체험단미션을 선택해주세요.");
      return;
    }

    // 캠페인 데이터 수집 및 저장
    saveCampaignData();
  });

function saveCampaignData() {
  // 폼 데이터 수집
  const campaignData = {
    id: Date.now(), // 임시 ID
    timestamp: new Date().toISOString(),

    // 기본 정보
    productUrl: document.getElementById("productUrl")?.value || "",
    productTitle: document.getElementById("productTitle")?.value || "",
    productPrice: document.getElementById("productPrice")?.value || "",
    brandName: document.getElementById("brandName")?.value || "",
    productCategory: document.getElementById("productCategory")?.value || "",

    // 이미지 정보
    mainImage: getUploadedImageData(),

    // 캠페인 설정
    campaignType: selectedCampaignType,
    platform: selectedPlatform,
    mission: selectedMission,

    // 수량 및 기간
    quantity: document.getElementById("inflowQuantity")?.value || "100",
    startDate: document.getElementById("startDate")?.value || "",
    endDate: document.getElementById("endDate")?.value || "",

    // 키워드
    keywords:
      document.querySelector('input[placeholder="검색키워드를 입력해주세요"]')
        ?.value || "",
    hashtagKeywords: document.getElementById("keywordHashtags")?.value || "",

    // 옵션 설정
    selectedOptions: getSelectedOptions(),

    // 견적 정보
    estimate: getCurrentEstimate(),

    // 상태
    status: "pending", // 승인대기

    // 요청사항
    requirements: document.querySelector(".form-textarea")?.value || "",
  };

  // 로컬스토리지에 저장
  saveCampaignToStorage(campaignData);

  alert("캠페인이 성공적으로 등록되었습니다!");
  window.location.href = "admin-dashboard.html";
}

function getUploadedImageData() {
  const uploadedImg = document.querySelector(".uploaded-image");
  if (uploadedImg) {
    return {
      src: uploadedImg.src,
      name: "uploaded-image",
      type: "image",
    };
  }
  return null;
}

function getSelectedOptions() {
  const options = {};

  // 구매평 원고 옵션
  const reviewOption =
    document.querySelector('input[name="reviewScript"]:checked') ||
    document.querySelector('input[name="reviewScriptPremium"]:checked') ||
    document.querySelector('input[name="reviewScriptFake"]:checked');
  if (reviewOption) {
    options.reviewScript = reviewOption.value;
  }

  // 사진 제공 옵션 (포토구매평용)
  const photoOption = document.querySelector(
    'input[name="photoProvide"]:checked'
  );
  if (photoOption) {
    options.photoProvide = photoOption.value;
  }

  // 트로이 슬롯 추가
  options.slotAdded = isSlotAdded;

  // 세금계산서 발행
  const taxInvoice = document.getElementById("taxInvoiceCheck");
  options.taxInvoice = taxInvoice ? taxInvoice.checked : false;

  return options;
}

function getCurrentEstimate() {
  const totalElement = document.getElementById("totalEstimate");
  const totalAmount = totalElement
    ? totalElement.textContent.replace(/[^\d]/g, "")
    : "0";

  return {
    totalAmount: parseInt(totalAmount) || 0,
    productCost: window.lastProductCost || 0,
    campaignCost: window.lastCampaignCost || 0,
    photoCost: window.currentPhotoCost || 0,
    slotCost: isSlotAdded ? 80000 : 0,
    taxIncluded: document.getElementById("taxInvoiceCheck")?.checked || false,
  };
}

function saveCampaignToStorage(campaignData) {
  // 기존 캠페인 목록 가져오기
  let campaigns = JSON.parse(localStorage.getItem("troyCampaigns") || "[]");

  // 새 캠페인 추가
  campaigns.push(campaignData);

  // 저장
  localStorage.setItem("troyCampaigns", JSON.stringify(campaigns));

  console.log("Campaign saved:", campaignData);
}

function adjustQuantity(inputId, change) {
  const input = document.getElementById(inputId);
  const currentValue = parseInt(input.value) || 0;
  const min = parseInt(input.min) || 100;
  const max = parseInt(input.max) || 1000;
  const step = parseInt(input.step) || 50;

  let newValue = currentValue + change;

  // 50 단위로 반올림
  newValue = Math.round(newValue / step) * step;

  // 최소값과 최대값 범위 내로 제한
  newValue = Math.min(max, Math.max(min, newValue));

  input.value = newValue;

  // 가구매평 가격 업데이트
  if (inputId === "inflowQuantity") {
    updateFakeReviewPriceOnQuantityChange();
  }

  // 견적 업데이트
  calculateEstimate();
}

function adjustProductPrice(change) {
  const input = document.getElementById("productPrice");
  const currentValue = parseInt(input.value.replace(/,/g, "")) || 0;
  const min = 0;
  const max = 1000000;
  const step = 1000;

  let newValue = currentValue + change;

  // 1000원 단위로 반올림
  newValue = Math.round(newValue / step) * step;

  // 최소값과 최대값 범위 내로 제한
  newValue = Math.min(max, Math.max(min, newValue));

  // 콤마 추가하여 표시
  input.value = newValue.toLocaleString();

  // 견적 업데이트
  calculateEstimate();
}

// 가구매평 가격 변경 함수
function updateFakeReviewPrice() {
  const reviewScriptRadios = document.querySelectorAll(
    'input[name="reviewScriptFake"]'
  );
  const priceElement = document.getElementById("fakeReviewPrice");
  const inflowQuantityInput = document.getElementById("inflowQuantity");

  if (priceElement && inflowQuantityInput) {
    const quantity = parseInt(inflowQuantityInput.value) || 0;
    const isDiscountApplied = quantity >= 200;

    reviewScriptRadios.forEach((radio) => {
      if (radio.checked) {
        if (radio.value === "provide") {
          priceElement.textContent = isDiscountApplied
            ? "1건당 ₩3,000"
            : "1건당 ₩3,500";
        } else if (radio.value === "notProvide") {
          priceElement.textContent = isDiscountApplied
            ? "1건당 ₩3,500"
            : "1건당 ₩4,000";
        }
      }
    });

    // 옵션이 선택되지 않은 경우 기본값 표시
    if (!document.querySelector('input[name="reviewScriptFake"]:checked')) {
      priceElement.textContent = isDiscountApplied
        ? "1건당 ₩3,000"
        : "1건당 ₩3,500";
    }
  }
}

// 수량 변경 시 가구매평 가격 업데이트
function updateFakeReviewPriceOnQuantityChange() {
  const inflowQuantityInput = document.getElementById("inflowQuantity");
  const quantity = parseInt(inflowQuantityInput.value) || 0;
  const isDiscountApplied = quantity >= 200;

  // 옵션 가격 표시 업데이트
  const fakeReviewOptions = document.querySelectorAll(
    'input[name="reviewScriptFake"]'
  );
  fakeReviewOptions.forEach((radio) => {
    const label = radio.closest("label");
    const priceSpan = label.querySelector("span");
    if (radio.value === "provide") {
      priceSpan.textContent = isDiscountApplied ? "(₩3,000)" : "(₩3,500)";
    } else if (radio.value === "notProvide") {
      priceSpan.textContent = isDiscountApplied ? "(₩3,500)" : "(₩4,000)";
    }
  });

  // 가격 안내 박스 업데이트
  updateFakeReviewPrice();
}

// 날짜 범위 유효성 검사
document.addEventListener("DOMContentLoaded", function () {
  const startDate = document.getElementById("startDate");
  const endDate = document.getElementById("endDate");

  if (startDate && endDate) {
    startDate.addEventListener("change", function () {
      if (startDate.value) {
        endDate.min = startDate.value;
        if (endDate.value && endDate.value < startDate.value) {
          endDate.value = startDate.value;
        }
      }
    });

    endDate.addEventListener("change", function () {
      if (startDate.value && endDate.value && endDate.value < startDate.value) {
        alert("마감일은 시작일 이후로 선택해주세요.");
        endDate.value = startDate.value;
      }
    });
  }

  // 가구매평 가격 변경 이벤트 리스너 추가
  const reviewScriptFakeRadios = document.querySelectorAll(
    'input[name="reviewScriptFake"]'
  );
  reviewScriptFakeRadios.forEach((radio) => {
    radio.addEventListener("change", updateFakeReviewPrice);
  });

  // 유입 수량 변경 시 가구매평 가격 업데이트
  const inflowQuantityInput = document.getElementById("inflowQuantity");
  if (inflowQuantityInput) {
    inflowQuantityInput.addEventListener(
      "input",
      updateFakeReviewPriceOnQuantityChange
    );
    inflowQuantityInput.addEventListener(
      "change",
      updateFakeReviewPriceOnQuantityChange
    );
    // 페이지 로드 시 초기 가격 설정
    updateFakeReviewPriceOnQuantityChange();
  }

  // 견적 계산 관련 이벤트 리스너
  setupEstimateCalculation();
});

function setupEstimateCalculation() {
  // 제품 가격 변경 시
  const productPriceInput = document.getElementById("productPrice");
  if (productPriceInput) {
    productPriceInput.addEventListener("input", calculateEstimate);
  }

  // 유입 수량 변경 시
  const inflowQuantityInput = document.getElementById("inflowQuantity");
  if (inflowQuantityInput) {
    inflowQuantityInput.addEventListener("input", calculateEstimate);
  }

  // 캠페인 방식 선택 시
  const campaignCards = document.querySelectorAll(".campaign-type-card");
  campaignCards.forEach((card) => {
    card.addEventListener("click", () => {
      setTimeout(calculateEstimate, 100); // 선택 완료 후 계산
    });
  });

  // 옵션 변경 시
  const optionRadios = document.querySelectorAll('input[type="radio"]');
  optionRadios.forEach((radio) => {
    radio.addEventListener("change", calculateEstimate);
  });
}

let isSlotAdded = false;

function toggleSlot() {
  const btn = document.getElementById("addSlotBtn");
  const slotCostElement = document.getElementById("slotCost");

  isSlotAdded = !isSlotAdded;

  if (isSlotAdded) {
    btn.textContent = "슬롯 제거하기";
    btn.style.background = "#dc3545";
    slotCostElement.textContent = "월 ₩80,000";
  } else {
    btn.textContent = "슬롯 추가하기";
    btn.style.background = "#007bff";
    slotCostElement.textContent = "₩0";
  }

  calculateEstimate();
}

function calculateEstimate() {
  const productPrice =
    parseInt(
      (document.getElementById("productPrice")?.value || "0").replace(/,/g, "")
    ) || 0;
  const quantity =
    parseInt(document.getElementById("inflowQuantity")?.value || "0") || 0;

  // 제품 비용 계산
  const productCost = productPrice * quantity;

  // 캠페인 비용 계산
  let campaignCost = 0;
  let campaignDetails = "";
  let serviceName = "캠페인 비용";

  if (selectedMission === "rocket-review") {
    // 로켓배송 구매평
    serviceName = "로켓배송 캠페인";
    const reviewOption = document.querySelector(
      'input[name="reviewScript"]:checked'
    );
    if (reviewOption) {
      campaignCost =
        reviewOption.value === "provide" ? 3000 * quantity : 3500 * quantity;
      campaignDetails = `로켓배송 구매평: ${
        reviewOption.value === "provide" ? "원고제공" : "원고미제공"
      } (${quantity}건)`;
    }
  } else if (selectedMission === "rocket-premium-photo") {
    // 로켓배송 포토구매평
    serviceName = "구매평 원고";
    const reviewOption = document.querySelector(
      'input[name="reviewScriptPremium"]:checked'
    );
    const photoOption = document.querySelector(
      'input[name="photoProvide"]:checked'
    );

    let reviewCost = 0;
    let photoCost = 0;

    if (reviewOption) {
      reviewCost =
        reviewOption.value === "provide" ? 3000 * quantity : 3500 * quantity;
    }
    if (photoOption) {
      photoCost =
        photoOption.value === "provide" ? 1000 * quantity : 3000 * quantity;
    }

    campaignCost = reviewCost; // 구매평 원고 비용만
    campaignDetails = `구매평 원고: ${
      reviewOption?.value === "provide" ? "제공" : "미제공"
    } (${quantity}건)`;

    // 사진 비용 정보 저장 (별도 표시용)
    window.currentPhotoCost = photoCost;
    window.currentPhotoDetails = `사진 ${
      photoOption?.value === "provide" ? "제공" : "미제공"
    } (${quantity}건)`;
  } else if (selectedMission === "fake-purchase") {
    // 가구매평
    serviceName = "가구매 캠페인";
    const fakeReviewOption = document.querySelector(
      'input[name="reviewScriptFake"]:checked'
    );
    if (fakeReviewOption) {
      const isDiscounted = quantity >= 200;
      const unitPrice =
        fakeReviewOption.value === "provide"
          ? isDiscounted
            ? 3000
            : 3500
          : isDiscounted
          ? 3500
          : 4000;

      campaignCost = unitPrice * quantity;
      campaignDetails = `가구매평: ${
        fakeReviewOption.value === "provide" ? "원고제공" : "원고미제공"
      } ${isDiscounted ? "(할인적용)" : ""} (${quantity}건)`;
    }
  }

  // 슬롯 비용 추가
  const slotCost = isSlotAdded ? 80000 : 0;

  // 포토구매평인 경우 사진 비용 별도 계산
  const photoCost = window.currentPhotoCost || 0;
  let totalEstimate = productCost + campaignCost + photoCost + slotCost;

  // 세금계산서 발행 시 10% 추가
  const taxInvoiceCheck = document.getElementById("taxInvoiceCheck");
  const isTaxInvoice = taxInvoiceCheck ? taxInvoiceCheck.checked : false;
  if (isTaxInvoice) {
    totalEstimate = Math.round(totalEstimate * 1.1);
  }

  // UI 업데이트
  updateEstimateDisplay(
    productCost,
    campaignCost,
    photoCost,
    slotCost,
    totalEstimate,
    campaignDetails,
    serviceName,
    isTaxInvoice
  );
}

function updateEstimateDisplay(
  productCost,
  campaignCost,
  photoCost,
  slotCost,
  totalEstimate,
  details,
  serviceName,
  isTaxInvoice
) {
  const productCostElement = document.getElementById("productCost");
  const campaignCostElement = document.getElementById("campaignCost");
  const campaignServiceNameElement = document.getElementById(
    "campaignServiceName"
  );
  const photoCostElement = document.getElementById("photoCost");
  const photoCostSection = document.getElementById("photoCostSection");
  const totalEstimateElement = document.getElementById("totalEstimate");
  const estimateDetailsElement = document.getElementById("estimateDetails");

  const productPrice =
    parseInt(
      (document.getElementById("productPrice")?.value || "0").replace(/,/g, "")
    ) || 0;
  const quantity =
    parseInt(document.getElementById("inflowQuantity")?.value || "0") || 0;

  // 서비스명 업데이트
  if (campaignServiceNameElement) {
    campaignServiceNameElement.textContent = serviceName || "캠페인 비용";
  }

  if (productCostElement) {
    if (productPrice > 0 && quantity > 0) {
      productCostElement.textContent = `₩${productPrice.toLocaleString()} × ${quantity}건 = ₩${productCost.toLocaleString()}`;
    } else {
      productCostElement.textContent = `₩${productCost.toLocaleString()}`;
    }
  }

  if (campaignCostElement) {
    if (quantity > 0 && campaignCost > 0) {
      const unitPrice = Math.round(campaignCost / quantity);
      campaignCostElement.textContent = `₩${unitPrice.toLocaleString()} × ${quantity}건 = ₩${campaignCost.toLocaleString()}`;
    } else {
      campaignCostElement.textContent = `₩${campaignCost.toLocaleString()}`;
    }
  }

  // 사진 비용 섹션 표시/숨김
  if (photoCostSection) {
    if (photoCost > 0) {
      photoCostSection.style.display = "flex";
      if (photoCostElement && quantity > 0) {
        const photoUnitPrice = Math.round(photoCost / quantity);
        photoCostElement.textContent = `₩${photoUnitPrice.toLocaleString()} × ${quantity}건 = ₩${photoCost.toLocaleString()}`;
      }
    } else {
      photoCostSection.style.display = "none";
    }
  }

  if (totalEstimateElement) {
    totalEstimateElement.textContent = `₩${totalEstimate.toLocaleString()}`;
  }

  if (estimateDetailsElement) {
    if (totalEstimate > 0) {
      let detailsText = details || "견적이 계산되었습니다.";
      if (window.currentPhotoDetails && photoCost > 0) {
        detailsText += `<br>${window.currentPhotoDetails}`;
      }
      if (slotCost > 0) {
        detailsText += `<br>트로이 슬롯: 월 ₩${slotCost.toLocaleString()} 추가`;
      }
      if (isTaxInvoice) {
        const baseAmount = productCost + campaignCost + photoCost + slotCost;
        const vatAmount = Math.round(baseAmount * 0.1);
        detailsText += `<br>부가세(VAT 10%): ₩${vatAmount.toLocaleString()}`;
      }
      estimateDetailsElement.innerHTML = detailsText;
      estimateDetailsElement.style.background = "#e8f5e8";
      estimateDetailsElement.style.color = "#2e7d32";
    } else {
      estimateDetailsElement.innerHTML =
        "견적을 확인하려면 제품가격, 수량, 캠페인 방식을 선택해주세요.";
      estimateDetailsElement.style.background = "#e3f2fd";
      estimateDetailsElement.style.color = "#1976d2";
    }
  }
}

function payWithBankTransfer() {
  alert("계좌이체 결제가 선택되었습니다.");
  // 여기에 계좌이체 결제 로직 추가
}

function payWithDeposit() {
  alert("예치금 결제가 선택되었습니다.");
  // 여기에 예치금 결제 로직 추가
}

// 대시보드로 돌아가기 함수
function goBackToDashboard() {
  // URL 파라미터를 통해 어디서 왔는지 확인
  const urlParams = new URLSearchParams(window.location.search);
  const from = urlParams.get("from");

  console.log("From parameter:", from); // 디버깅용

  if (from === "partner") {
    // 파트너 대시보드에서 온 경우
    console.log("Going to partner dashboard");
    window.location.href = "partner-dashboard.html";
  } else if (from === "agency") {
    // 대행사 대시보드에서 온 경우
    console.log("Going to agency dashboard");
    window.location.href = "agency-dashboard.html";
  } else {
    // 파라미터가 없으면 history.back() 시도, 실패하면 기본 대시보드로
    try {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = "agency-dashboard.html";
      }
    } catch (e) {
      window.location.href = "agency-dashboard.html";
    }
  }
}
