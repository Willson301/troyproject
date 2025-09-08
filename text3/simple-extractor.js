// 간단한 쿠팡 URL 파싱 기반 추출기
// CORS 우회 없이도 작동하는 기본 추출기

class SimpleProductExtractor {
  constructor() {
    this.status = {
      connected: true,
      method: 'URL Pattern Analysis',
      lastCheck: new Date()
    };
    
    console.log('✅ 간단 추출기 초기화 완료');
    this.updateStatusUI();
  }

  /**
   * 쿠팡 제품 정보 추출 (URL 패턴 분석)
   */
  async extractProductInfo(productUrl) {
    try {
      console.log('🔍 URL 패턴 분석 시작:', productUrl);
      
      if (!this.isValidCoupangUrl(productUrl)) {
        throw new Error('유효하지 않은 쿠팡 URL입니다.');
      }

      // URL에서 제품 ID 추출
      const productId = this.extractProductId(productUrl);
      if (!productId) {
        throw new Error('제품 ID를 추출할 수 없습니다.');
      }

      // URL 파라미터에서 정보 추출
      const urlInfo = this.parseUrlInfo(productUrl);
      
      // 제품명 추론 (일반적인 카테고리 기반)
      const productTitle = this.generateProductTitle(productId, urlInfo);
      
      // 카테고리 추론
      const category = this.inferCategory(productUrl, productTitle);
      
      // 키워드 생성
      const keywords = this.generateKeywords(productTitle, category);
      
      // 기본 가격 설정 (사용자가 수동 입력해야 함)
      const currentPrice = '';
      
      // 배송 조건 (기본적으로 로켓배송 가정)
      const hasRocketDelivery = true;
      const shippingInfo = this.validateShippingConditions(currentPrice, hasRocketDelivery);
      
      const result = {
        title: productTitle,
        currentPrice: currentPrice,
        originalPrice: '',
        discountRate: '',
        brand: this.inferBrand(productTitle),
        category: category,
        rating: 0,
        reviewCount: 0,
        keywords: keywords,
        hasRocketDelivery: hasRocketDelivery,
        shippingInfo: shippingInfo,
        extractedAt: new Date().toISOString(),
        url: productUrl,
        productId: productId,
        method: 'URL Pattern Analysis'
      };
      
      console.log('✅ 제품 정보 생성 완료:', result);
      return result;
      
    } catch (error) {
      console.error('❌ 제품 정보 추출 실패:', error);
      throw error;
    }
  }

  /**
   * 쿠팡 URL 유효성 검사
   */
  isValidCoupangUrl(url) {
    const coupangPattern = /^https?:\/\/(www\.)?coupang\.com\/vp\/products\/\d+/;
    return coupangPattern.test(url);
  }

  /**
   * URL에서 제품 ID 추출
   */
  extractProductId(url) {
    const match = url.match(/\/vp\/products\/(\d+)/);
    return match ? match[1] : null;
  }

  /**
   * URL 정보 파싱
   */
  parseUrlInfo(url) {
    const urlObj = new URL(url);
    const params = new URLSearchParams(urlObj.search);
    
    return {
      params: Object.fromEntries(params.entries()),
      pathname: urlObj.pathname,
      hash: urlObj.hash
    };
  }

  /**
   * 제품명 생성 (카테고리 추론 기반)
   */
  generateProductTitle(productId, urlInfo) {
    // 쿠팡 카테고리 패턴 분석
    const categoryPatterns = {
      'fashion': ['패션', '의류', '신발', '가방'],
      'beauty': ['뷰티', '화장품', '스킨케어'],
      'home': ['생활용품', '주방용품', '인테리어'],
      'electronics': ['전자제품', '가전제품', '컴퓨터'],
      'food': ['식품', '건강식품', '음료'],
      'sports': ['스포츠', '운동용품', '아웃도어']
    };
    
    // URL 경로에서 카테고리 힌트 찾기
    const path = urlInfo.pathname.toLowerCase();
    let categoryHint = '제품';
    
    for (const [key, terms] of Object.entries(categoryPatterns)) {
      if (path.includes(key)) {
        categoryHint = terms[0];
        break;
      }
    }
    
    return `쿠팡 ${categoryHint} (제품번호: ${productId})`;
  }

  /**
   * 카테고리 추론
   */
  inferCategory(url, title) {
    const categoryMap = {
      'fashion': '패션의류/잡화>기타',
      'beauty': '뷰티>기타',
      'home': '생활용품>기타',
      'electronics': '가전제품>기타',
      'food': '식품>기타',
      'sports': '스포츠/레저>기타'
    };
    
    const path = url.toLowerCase();
    for (const [key, category] of Object.entries(categoryMap)) {
      if (path.includes(key) || title.toLowerCase().includes(key)) {
        return category;
      }
    }
    
    return '기타>미분류';
  }

  /**
   * 브랜드명 추론
   */
  inferBrand(title) {
    // 제품명에서 브랜드명 추출 (첫 번째 단어)
    const words = title.split(/[\s,\-\(\)]+/);
    if (words.length > 1 && !words[0].includes('쿠팡')) {
      return words[0];
    }
    return '';
  }

  /**
   * 키워드 생성
   */
  generateKeywords(title, category) {
    const keywords = ['쿠팡'];
    
    // 카테고리에서 키워드 추출
    const categoryParts = category.split('>');
    if (categoryParts.length > 0) {
      const mainCategory = categoryParts[0].split('/')[0];
      if (mainCategory !== '기타') {
        keywords.push(mainCategory);
      }
    }
    
    // 제품명에서 키워드 추출
    const titleWords = title.split(/[\s,\-\(\)]+/).filter(word => 
      word.length >= 2 && 
      !word.includes('쿠팡') &&
      !word.includes('제품') &&
      !word.match(/^\d+$/)
    );
    
    if (titleWords.length > 0) {
      keywords.push(titleWords[0]);
    }
    
    return keywords.slice(0, 3);
  }

  /**
   * 배송 조건 검증
   */
  validateShippingConditions(price, hasRocketDelivery) {
    if (!price) {
      return {
        isValid: true,
        message: '가격 입력 후 배송 조건 확인 (로켓배송 추정)',
        type: 'estimated_rocket'
      };
    }
    
    const priceNum = parseInt(price.replace(/,/g, ''));
    
    if (hasRocketDelivery) {
      return {
        isValid: true,
        message: `로켓무료배송 조건 충족 (${price}원)`,
        type: 'rocket_free'
      };
    } else if (priceNum >= 15000) {
      return {
        isValid: true,
        message: `일반 무료배송 조건 충족 (${price}원)`,
        type: 'general_free'
      };
    } else {
      return {
        isValid: false,
        message: `배송비 추가 (${price}원) - 무료배송 조건 미충족`,
        type: 'shipping_fee'
      };
    }
  }

  /**
   * 상태 UI 업데이트
   */
  updateStatusUI() {
    try {
      const statusDot = document.getElementById('statusDot');
      const statusText = document.getElementById('statusText');
      const statusDetails = document.getElementById('statusDetails');
      
      if (statusDot && statusText && statusDetails) {
        statusDot.className = 'status-dot connected';
        statusText.textContent = '✅ URL 패턴 분석기 연결됨';
        statusText.style.color = '#28a745';
        
        statusDetails.innerHTML = `
          <small>마지막 확인: ${this.status.lastCheck.toLocaleString()}</small><br>
          <small style="color: #28a745;">방식: ${this.status.method}</small>
        `;
      }
    } catch (error) {
      console.error('상태 UI 업데이트 실패:', error);
    }
  }

  /**
   * 추출된 정보를 폼에 자동 입력
   */
  fillFormWithExtractedData(productInfo) {
    try {
      // 제품명
      const titleInput = document.getElementById('productTitle');
      if (titleInput) titleInput.value = productInfo.title;
      
      // 브랜드명
      const brandInput = document.getElementById('brandName');
      if (brandInput && productInfo.brand) brandInput.value = productInfo.brand;
      
      // 카테고리
      const categoryInput = document.getElementById('productCategory');
      if (categoryInput) categoryInput.value = productInfo.category;
      
      // 키워드
      const keywordInput = document.querySelector('input[placeholder="검색키워드를 입력해주세요"]');
      if (keywordInput && productInfo.keywords.length > 0) {
        keywordInput.value = productInfo.keywords.join(", ");
      }
      
      // 해시태그 키워드
      const keywordHashtagsInput = document.getElementById('keywordHashtags');
      if (keywordHashtagsInput && productInfo.keywords.length > 0) {
        const hashtags = productInfo.keywords.map(keyword => `#${keyword}`).join(" ");
        keywordHashtagsInput.value = hashtags;
      }
      
      console.log('✅ 폼 자동 입력 완료');
      
    } catch (error) {
      console.error('❌ 폼 자동 입력 실패:', error);
    }
  }

  /**
   * 성공 메시지 표시
   */
  showSuccessMessage(productInfo) {
    const successMsg = document.getElementById('extractSuccess');
    if (successMsg) {
      successMsg.style.display = "block";
      successMsg.innerHTML = `
        <div class="extract-success-content">
          <h4>✅ URL에서 기본 정보를 생성했습니다!</h4>
          <div class="extracted-info">
            <p><strong>제품명:</strong> ${productInfo.title}</p>
            ${productInfo.brand ? `<p><strong>브랜드:</strong> ${productInfo.brand}</p>` : ''}
            <p><strong>카테고리:</strong> ${productInfo.category}</p>
            <p><strong>키워드:</strong> ${productInfo.keywords.join(", ")}</p>
            <p><strong>제품 ID:</strong> ${productInfo.productId}</p>
            <p><strong>배송:</strong> <span style="color: ${productInfo.shippingInfo.isValid ? '#28a745' : '#dc3545'};">${productInfo.shippingInfo.message}</span></p>
            <p><small>분석 방식: ${productInfo.method} | 시간: ${new Date(productInfo.extractedAt).toLocaleString()}</small></p>
            <p><small style="color: #ffc107;">⚠️ 제품 가격은 수동으로 입력해주세요</small></p>
          </div>
        </div>
      `;
      
      // 15초 후 자동 숨김
      setTimeout(() => {
        successMsg.style.display = "none";
      }, 15000);
    }
  }
}

// 전역 인스턴스 생성
window.simpleExtractor = new SimpleProductExtractor();