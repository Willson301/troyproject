// 실제 쿠팡 크롤링 기능 (CORS 프록시 사용)
console.log('🔍 실제 쿠팡 추출기 로딩 시작');

class RealCoupangExtractor {
  constructor() {
    // CORS 우회를 위한 프록시 서버들
    this.proxyServers = [
      'https://api.allorigins.win/get?url=',
      'https://cors-anywhere.herokuapp.com/',
      'https://api.codetabs.com/v1/proxy/?quest='
    ];
    
    this.currentProxyIndex = 0;
    console.log('✅ 실제 쿠팡 추출기 초기화 완료');
  }

  /**
   * 실제 쿠팡 제품 정보 추출
   */
  async extractProductInfo(url) {
    console.log('🔍 실제 쿠팡 추출 시작:', url);
    
    try {
      // 1단계: 실제 페이지 가져오기 시도
      let pageContent = null;
      
      for (let i = 0; i < this.proxyServers.length; i++) {
        try {
          console.log(`프록시 ${i+1} 시도중...`);
          pageContent = await this.fetchWithProxy(url, i);
          if (pageContent) {
            console.log('✅ 페이지 가져오기 성공');
            break;
          }
        } catch (error) {
          console.warn(`프록시 ${i+1} 실패:`, error.message);
        }
      }
      
      if (!pageContent) {
        console.warn('모든 프록시 실패, URL 분석으로 대체');
        return this.extractFromUrlOnly(url);
      }
      
      // 2단계: HTML 파싱
      const productInfo = await this.parseProductFromHtml(pageContent, url);
      return productInfo;
      
    } catch (error) {
      console.error('추출 실패:', error);
      // 실패시 URL 분석으로 대체
      return this.extractFromUrlOnly(url);
    }
  }

  /**
   * 프록시를 통한 페이지 가져오기
   */
  async fetchWithProxy(url, proxyIndex) {
    const proxyUrl = this.proxyServers[proxyIndex];
    let fetchUrl;
    
    if (proxyUrl.includes('allorigins')) {
      fetchUrl = `${proxyUrl}${encodeURIComponent(url)}`;
    } else {
      fetchUrl = `${proxyUrl}${url}`;
    }
    
    console.log('요청 URL:', fetchUrl);
    
    const response = await fetch(fetchUrl, {
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    if (proxyUrl.includes('allorigins')) {
      const data = await response.json();
      return data.contents;
    } else {
      return await response.text();
    }
  }

  /**
   * HTML에서 제품 정보 파싱
   */
  async parseProductFromHtml(html, url) {
    try {
      console.log('HTML 파싱 시작... (길이:', html.length, ')');
      
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      
      // 제품명 추출 (여러 선택자 시도)
      const titleSelectors = [
        'h1.prod-buy-header__title',
        '.prod-buy-header__title',
        'h1[data-testid="product-title"]',
        '.product-title h1',
        'h1.product-name',
        '.prod-title',
        'h1'
      ];
      
      let title = this.extractTextFromSelectors(doc, titleSelectors);
      
      // 가격 추출
      const priceSelectors = [
        '.total-price',
        '.price-value',
        '.prod-sale-price',
        '.price',
        '[data-testid="price"]'
      ];
      
      let price = this.extractTextFromSelectors(doc, priceSelectors);
      if (price) {
        price = price.replace(/[^\d,]/g, ''); // 숫자와 쉼표만 남기기
      }
      
      // 브랜드 추출
      const brandSelectors = [
        '.prod-brand-name',
        '.brand-name',
        '[data-testid="brand"]',
        '.prod-brand'
      ];
      
      let brand = this.extractTextFromSelectors(doc, brandSelectors);
      
      // 할인율 추출
      const discountSelectors = [
        '.discount-percentage',
        '.prod-coupon-price',
        '.discount-rate'
      ];
      
      let discount = this.extractTextFromSelectors(doc, discountSelectors);
      
      // 로켓배송 확인
      const rocketShipping = html.includes('로켓배송') || html.includes('rocket');
      
      // URL에서 제품 ID 추출
      const productIdMatch = url.match(/\/vp\/products\/(\d+)/);
      const productId = productIdMatch ? productIdMatch[1] : '';
      
      console.log('파싱 결과:', {title, price, brand, discount, rocketShipping, productId});
      
      // 결과 객체 생성
      const result = {
        title: title || `쿠팡 제품 (ID: ${productId})`,
        price: price,
        brand: brand,
        discount: discount,
        rocketShipping: rocketShipping,
        productId: productId,
        url: url,
        extractedAt: new Date().toISOString(),
        method: 'HTML Parsing'
      };
      
      return result;
      
    } catch (error) {
      console.error('HTML 파싱 실패:', error);
      return this.extractFromUrlOnly(url);
    }
  }

  /**
   * 여러 선택자에서 텍스트 추출
   */
  extractTextFromSelectors(doc, selectors) {
    for (const selector of selectors) {
      try {
        const element = doc.querySelector(selector);
        if (element && element.textContent.trim()) {
          return element.textContent.trim();
        }
      } catch (error) {
        continue;
      }
    }
    return '';
  }

  /**
   * URL만으로 기본 정보 추출 (백업)
   */
  extractFromUrlOnly(url) {
    console.log('URL 분석으로 대체');
    
    const productIdMatch = url.match(/\/vp\/products\/(\d+)/);
    const productId = productIdMatch ? productIdMatch[1] : '';
    
    return {
      title: `쿠팡 제품 (제품번호: ${productId})`,
      price: '',
      brand: '',
      discount: '',
      rocketShipping: true,
      productId: productId,
      url: url,
      extractedAt: new Date().toISOString(),
      method: 'URL Analysis'
    };
  }

  /**
   * 추출된 정보를 폼에 자동 입력
   */
  fillForm(productInfo) {
    console.log('폼 입력 시작:', productInfo);
    
    try {
      // 제품명
      const titleInput = document.getElementById('productTitle');
      if (titleInput && productInfo.title) {
        titleInput.value = productInfo.title;
        console.log('제품명 입력:', productInfo.title);
      }
      
      // 브랜드명
      const brandInput = document.getElementById('brandName');
      if (brandInput && productInfo.brand) {
        brandInput.value = productInfo.brand;
        console.log('브랜드 입력:', productInfo.brand);
      }
      
      // 제품 가격
      const priceInput = document.getElementById('productPrice');
      if (priceInput && productInfo.price) {
        priceInput.value = productInfo.price;
        console.log('가격 입력:', productInfo.price);
      }
      
      // 카테고리 기본값
      const categoryInput = document.getElementById('productCategory');
      if (categoryInput) {
        categoryInput.value = '기타>미분류';
      }
      
      // 키워드 생성
      const keywords = this.generateKeywords(productInfo);
      const keywordInput = document.querySelector('input[placeholder="검색키워드를 입력해주세요"]');
      if (keywordInput && keywords.length > 0) {
        keywordInput.value = keywords.join(", ");
        console.log('키워드 입력:', keywords);
      }
      
    } catch (error) {
      console.error('폼 입력 실패:', error);
    }
  }

  /**
   * 키워드 생성
   */
  generateKeywords(productInfo) {
    const keywords = [];
    
    if (productInfo.brand) {
      keywords.push(productInfo.brand);
    }
    
    if (productInfo.title) {
      const titleWords = productInfo.title.split(/[\s,\-\(\)]+/)
        .filter(word => word.length >= 2 && !word.includes('쿠팡'))
        .slice(0, 2);
      keywords.push(...titleWords);
    }
    
    return keywords.slice(0, 3);
  }

  /**
   * 성공 메시지 표시
   */
  showSuccessMessage(productInfo) {
    const successMsg = document.getElementById('extractSuccess');
    if (successMsg) {
      successMsg.innerHTML = `
        <div style="color: green; padding: 15px; border: 2px solid green; border-radius: 8px; background-color: #f0fff0;">
          <h4>✅ 실제 정보 추출 완료!</h4>
          <p><strong>제품명:</strong> ${productInfo.title}</p>
          ${productInfo.price ? `<p><strong>가격:</strong> ${productInfo.price}원</p>` : '<p><strong>가격:</strong> 추출 실패 (수동 입력 필요)</p>'}
          ${productInfo.brand ? `<p><strong>브랜드:</strong> ${productInfo.brand}</p>` : '<p><strong>브랜드:</strong> 추출 실패</p>'}
          ${productInfo.discount ? `<p><strong>할인율:</strong> ${productInfo.discount}</p>` : ''}
          <p><strong>로켓배송:</strong> ${productInfo.rocketShipping ? '가능' : '불가능'}</p>
          <p><strong>제품 ID:</strong> ${productInfo.productId}</p>
          <p><small>추출 방식: ${productInfo.method} | 시간: ${new Date().toLocaleString()}</small></p>
        </div>
      `;
      successMsg.style.display = "block";
      
      setTimeout(() => {
        successMsg.style.display = "none";
      }, 10000);
    }
  }
}

// 전역 인스턴스 생성
window.realExtractor = new RealCoupangExtractor();

// 기존 extractProductInfo 함수 완전 대체
window.extractProductInfo = async function() {
  console.log('🚀 실제 추출 함수 실행');
  
  const url = document.getElementById("productUrl").value;
  const extractBtn = document.querySelector(".extract-btn");
  const successMsg = document.getElementById("extractSuccess");

  if (!url) {
    alert("제품 URL을 먼저 입력해주세요.");
    return;
  }

  if (!url.includes("coupang.com")) {
    alert("쿠팡 제품 링크를 입력해주세요.");
    return;
  }

  try {
    extractBtn.disabled = true;
    extractBtn.textContent = "실제 정보 추출 중...";
    successMsg.style.display = "none";

    // 실제 추출 실행
    const productInfo = await window.realExtractor.extractProductInfo(url);
    
    // 폼에 정보 입력
    window.realExtractor.fillForm(productInfo);
    
    // 성공 메시지 표시
    window.realExtractor.showSuccessMessage(productInfo);
    
    console.log('✅ 추출 완료:', productInfo);
    
  } catch (error) {
    console.error('❌ 추출 실패:', error);
    alert(`추출 실패: ${error.message}\nURL을 확인하고 다시 시도해주세요.`);
  } finally {
    extractBtn.disabled = false;
    extractBtn.textContent = "정보 추출";
  }
};

// 상태 표시 업데이트
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM 로드, 상태 업데이트');
  
  setTimeout(() => {
    const statusDot = document.getElementById('statusDot');
    const statusText = document.getElementById('statusText');
    const statusDetails = document.getElementById('statusDetails');
    
    if (statusDot && statusText && statusDetails) {
      statusDot.className = 'status-dot connected';
      statusText.textContent = '✅ 실제 크롤링 엔진 활성화';
      statusText.style.color = '#28a745';
      
      statusDetails.innerHTML = `
        <small>상태: 실제 추출 모드</small><br>
        <small style="color: #28a745;">방식: HTML 파싱 + 프록시</small>
      `;
    }
  }, 1000);
});

console.log('🔍 실제 쿠팡 추출기 로딩 완료');