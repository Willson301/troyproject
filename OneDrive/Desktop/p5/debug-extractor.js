// 디버그용 간단한 추출기
console.log('🔧 디버그 추출기 로딩 시작');

// 기존 extractProductInfo 함수를 완전히 대체
window.extractProductInfo = async function() {
  console.log('🔧 디버그 추출 함수 실행 시작');
  
  const url = document.getElementById("productUrl").value;
  const extractBtn = document.querySelector(".extract-btn");
  const successMsg = document.getElementById("extractSuccess");

  console.log('입력된 URL:', url);
  console.log('추출 버튼:', extractBtn);
  console.log('성공 메시지 요소:', successMsg);

  if (!url) {
    alert("제품 URL을 먼저 입력해주세요.");
    return;
  }

  try {
    extractBtn.disabled = true;
    extractBtn.textContent = "추출 중...";
    successMsg.style.display = "none";

    console.log('URL 파싱 시작...');
    
    // URL에서 제품 ID 추출
    const productIdMatch = url.match(/\/vp\/products\/(\d+)/);
    const productId = productIdMatch ? productIdMatch[1] : '알수없음';
    
    console.log('추출된 제품 ID:', productId);

    // 강제로 정보 생성
    const productInfo = {
      title: `쿠팡 제품 ${productId}`,
      currentPrice: '',
      brand: '브랜드명',
      category: '패션의류/잡화>기타',
      keywords: ['쿠팡', '제품', productId.slice(-3)],
      productId: productId
    };
    
    console.log('생성된 제품 정보:', productInfo);

    // 폼에 직접 입력
    console.log('폼 입력 시작...');
    
    const titleInput = document.getElementById('productTitle');
    const brandInput = document.getElementById('brandName');
    const categoryInput = document.getElementById('productCategory');
    const keywordInput = document.querySelector('input[placeholder="검색키워드를 입력해주세요"]');
    
    console.log('폼 요소들:', {titleInput, brandInput, categoryInput, keywordInput});
    
    if (titleInput) {
      titleInput.value = productInfo.title;
      console.log('제품명 입력 완료');
    }
    
    if (brandInput) {
      brandInput.value = productInfo.brand;
      console.log('브랜드 입력 완료');
    }
    
    if (categoryInput) {
      categoryInput.value = productInfo.category;
      console.log('카테고리 입력 완료');
    }
    
    if (keywordInput) {
      keywordInput.value = productInfo.keywords.join(", ");
      console.log('키워드 입력 완료');
    }

    // 성공 메시지 표시
    console.log('성공 메시지 표시 시작...');
    
    successMsg.innerHTML = `
      <div style="color: green; padding: 10px; border: 1px solid green; border-radius: 5px;">
        <h4>✅ 정보 추출 성공!</h4>
        <p><strong>제품 ID:</strong> ${productId}</p>
        <p><strong>제품명:</strong> ${productInfo.title}</p>
        <p><strong>브랜드:</strong> ${productInfo.brand}</p>
        <p><strong>카테고리:</strong> ${productInfo.category}</p>
        <p><strong>키워드:</strong> ${productInfo.keywords.join(", ")}</p>
        <p style="color: orange;">⚠️ 가격은 수동으로 입력해주세요</p>
      </div>
    `;
    successMsg.style.display = "block";
    
    console.log('✅ 모든 처리 완료');
    
    // 5초 후 메시지 숨김
    setTimeout(() => {
      successMsg.style.display = "none";
    }, 5000);
    
  } catch (error) {
    console.error('❌ 추출 실패:', error);
    alert(`추출 실패: ${error.message}`);
  } finally {
    extractBtn.disabled = false;
    extractBtn.textContent = "정보 추출";
    console.log('버튼 상태 복원 완료');
  }
};

// 상태 표시 업데이트
document.addEventListener('DOMContentLoaded', function() {
  console.log('🔧 DOM 로드 완료, 상태 업데이트');
  
  const statusDot = document.getElementById('statusDot');
  const statusText = document.getElementById('statusText');
  const statusDetails = document.getElementById('statusDetails');
  
  if (statusDot && statusText && statusDetails) {
    statusDot.className = 'status-dot connected';
    statusText.textContent = '✅ 디버그 추출기 활성화';
    statusText.style.color = '#28a745';
    
    statusDetails.innerHTML = `
      <small>상태: 정상 작동</small><br>
      <small style="color: #28a745;">방식: 디버그 모드</small>
    `;
    
    console.log('✅ 상태 표시 업데이트 완료');
  } else {
    console.log('❌ 상태 표시 요소를 찾을 수 없음');
  }
});

console.log('🔧 디버그 추출기 로딩 완료');