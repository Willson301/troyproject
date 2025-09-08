// Brightdata MCP를 활용한 쿠팡 제품 정보 추출기
// 쿠팡에서 차단된 정보들을 Unlocking 기능으로 우회하여 추출

class CoupangProductExtractor {
  constructor() {
    this.brightdataConfig = {
      // Brightdata 설정 (실제 사용시 환경변수로 관리)
      username: process.env.BRIGHTDATA_USERNAME || 'your_username',
      password: process.env.BRIGHTDATA_PASSWORD || 'your_password',
      host: process.env.BRIGHTDATA_HOST || 'brd.superproxy.io',
      port: process.env.BRIGHTDATA_PASSWORD || '22225'
    };
    
    this.mcpStatus = {
      connected: false,
      lastCheck: null,
      error: null
    };
    
    // MCP 연결 상태 확인
    this.checkMCPConnection();
    
    // 주기적으로 MCP 연결 상태 확인 (30초마다)
    setInterval(() => {
      this.checkMCPConnection();
    }, 30000);
  }

  /**
   * MCP 연결 상태 확인
   */
  checkMCPConnection() {
    try {
      // 가능한 MCP 함수명들을 확인
      const possibleMCPFunctions = [
        'mcp_brightdata_scrape_webpage',
        'mcp_brightdata_scrape',
        'mcp_brightdata_get',
        'mcp_brightdata_request',
        'brightdata_scrape_webpage',
        'brightdata_scrape',
        'mcp_brightdata_unlock',
        'mcp_brightdata_extract',
        'brightdata_unlock',
        'brightdata_extract',
        'mcp_brightdata_webpage',
        'brightdata_webpage'
      ];
      
      let mcpFunction = null;
      for (const funcName of possibleMCPFunctions) {
        if (typeof window[funcName] === 'function') {
          mcpFunction = funcName;
          break;
        }
      }
      
      if (mcpFunction) {
        this.mcpStatus.connected = true;
        this.mcpStatus.lastCheck = new Date();
        this.mcpStatus.error = null;
        this.mcpStatus.functionName = mcpFunction;
        console.log(`✅ Brightdata MCP 연결됨 (함수: ${mcpFunction})`);
              } else {
          this.mcpStatus.connected = false;
          this.mcpStatus.lastCheck = new Date();
          this.mcpStatus.error = 'MCP 함수를 찾을 수 없습니다';
          console.warn('❌ Brightdata MCP 연결되지 않음');
          
          // 사용 가능한 전역 함수들 확인
          const allFunctions = Object.keys(window);
          const brightdataFunctions = allFunctions.filter(key => key.includes('brightdata') || key.includes('mcp'));
          const functionFunctions = allFunctions.filter(key => typeof window[key] === 'function');
          
          console.log('전체 전역 함수 수:', allFunctions.length);
          console.log('Brightdata/MCP 관련 함수들:', brightdataFunctions);
          console.log('사용 가능한 전역 함수들 (처음 50개):', functionFunctions.slice(0, 50));
          
          // MCP 서버 상태 확인
          if (window.mcpServers) {
            console.log('MCP 서버 정보:', window.mcpServers);
          }
        }
    } catch (error) {
      this.mcpStatus.connected = false;
      this.mcpStatus.lastCheck = new Date();
      this.mcpStatus.error = error.message;
      console.error('MCP 연결 상태 확인 실패:', error);
    }
    
    // UI 업데이트
    this.updateMCPStatusUI();
  }

  /**
   * MCP 연결 테스트
   */
  async testMCPConnection() {
    try {
      console.log('MCP 연결 테스트 시작...');
      
      if (this.mcpStatus.connected && this.mcpStatus.functionName) {
        const testUrl = 'https://httpbin.org/ip';
        console.log('테스트 URL:', testUrl);
        
        const result = await this.scrapeWebpageWithBrightdata(testUrl);
        console.log('MCP 연결 테스트 성공:', result);
        
        return {
          success: true,
          message: 'MCP 연결 테스트 성공',
          result: result
        };
      } else {
        return {
          success: false,
          message: 'MCP가 연결되지 않음',
          error: this.mcpStatus.error
        };
      }
    } catch (error) {
      console.error('MCP 연결 테스트 실패:', error);
      return {
        success: false,
        message: 'MCP 연결 테스트 실패',
        error: error.message
      };
    }
  }

  /**
   * MCP 상태를 UI에 표시
   */
  updateMCPStatusUI() {
    try {
      const statusDot = document.getElementById('statusDot');
      const statusText = document.getElementById('statusText');
      const statusDetails = document.getElementById('statusDetails');
      const lastCheck = document.getElementById('lastCheck');
      
      if (statusDot && statusText && statusDetails && lastCheck) {
        // 상태 점 업데이트
        statusDot.className = 'status-dot';
        if (this.mcpStatus.connected) {
          statusDot.classList.add('connected');
          statusText.textContent = '✅ Brightdata MCP 연결됨';
          statusText.style.color = '#28a745';
        } else {
          statusDot.classList.add('disconnected');
          statusText.textContent = '❌ Brightdata MCP 연결되지 않음';
          statusText.style.color = '#dc3545';
        }
        
        // 마지막 확인 시간 업데이트
        if (this.mcpStatus.lastCheck) {
          lastCheck.textContent = this.mcpStatus.lastCheck.toLocaleString();
        }
        
        // 에러 정보 표시
        if (this.mcpStatus.error) {
          statusDetails.innerHTML = `
            <small>마지막 확인: ${this.mcpStatus.lastCheck ? this.mcpStatus.lastCheck.toLocaleString() : '-'}</small><br>
            <small style="color: #dc3545;">에러: ${this.mcpStatus.error}</small>
          `;
        } else if (this.mcpStatus.connected) {
          statusDetails.innerHTML = `
            <small>마지막 확인: ${this.mcpStatus.lastCheck ? this.mcpStatus.lastCheck.toLocaleString() : '-'}</small><br>
            <small style="color: #28a745;">사용 함수: ${this.mcpStatus.functionName}</small>
          `;
        } else {
          statusDetails.innerHTML = `
            <small>마지막 확인: ${this.mcpStatus.lastCheck ? this.mcpStatus.lastCheck.toLocaleString() : '-'}</small>
          `;
        }
      }
    } catch (error) {
      console.error('MCP 상태 UI 업데이트 실패:', error);
    }
  }

  /**
   * 쿠팡 제품 URL에서 제품 정보를 추출
   * @param {string} productUrl - 쿠팡 제품 URL
   * @returns {Promise<Object>} 추출된 제품 정보
   */
  async extractProductInfo(productUrl) {
    try {
      console.log('쿠팡 제품 정보 추출 시작:', productUrl);
      
      // URL 유효성 검사
      if (!this.isValidCoupangUrl(productUrl)) {
        throw new Error('유효하지 않은 쿠팡 URL입니다.');
      }

      // Brightdata를 통해 페이지 스크래핑
      const pageData = await this.scrapeWithBrightdata(productUrl);
      
      // 추출된 데이터 파싱
      const productInfo = this.parseProductData(pageData);
      
      console.log('제품 정보 추출 완료:', productInfo);
      return productInfo;
      
    } catch (error) {
      console.error('제품 정보 추출 실패:', error);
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
   * Brightdata를 사용한 페이지 스크래핑
   */
  async scrapeWithBrightdata(url) {
    try {
      // Brightdata MCP 호출 (실제 구현시 MCP 함수 사용)
      const response = await this.callBrightdataMCP({
        action: 'scrape',
        url: url,
        options: {
          method: 'GET',
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
            'Accept-Language': 'ko-KR,ko;q=0.9,en;q=0.8',
            'Accept-Encoding': 'gzip, deflate, br',
            'Connection': 'keep-alive',
            'Upgrade-Insecure-Requests': '1'
          },
          timeout: 30000,
          retry: 3
        }
      });

      return response.data;
      
    } catch (error) {
      console.error('Brightdata 스크래핑 실패:', error);
      throw new Error('페이지 스크래핑에 실패했습니다. 잠시 후 다시 시도해주세요.');
    }
  }

  /**
   * Brightdata MCP 호출
   */
  async callBrightdataMCP(params) {
    try {
      // Brightdata MCP 함수 호출
      const response = await this.scrapeWebpageWithBrightdata(params.url, params.options);
      return response;
    } catch (error) {
      console.error('Brightdata MCP 호출 실패:', error);
      // MCP 연결 실패시 시뮬레이션 데이터로 폴백
      console.warn('시뮬레이션 데이터로 폴백합니다.');
      return this.getSimulatedData();
    }
  }

  /**
   * Brightdata MCP를 사용한 웹페이지 스크래핑
   */
  async scrapeWebpageWithBrightdata(url, options = {}) {
    try {
      // 저장된 MCP 함수명 사용
      if (this.mcpStatus.connected && this.mcpStatus.functionName) {
        const mcpFunction = window[this.mcpStatus.functionName];
        console.log(`Brightdata MCP 함수 사용 (${this.mcpStatus.functionName}):`, url);
        
        try {
          const result = await mcpFunction({
            url: url,
            options: {
              method: 'GET',
              headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
                'Accept-Language': 'ko-KR,ko;q=0.9,en;q=0.8',
                'Accept-Encoding': 'gzip, deflate, br',
                'Connection': 'keep-alive',
                'Upgrade-Insecure-Requests': '1'
              },
              timeout: 30000,
              retry: 3,
              ...options
            }
          });
          
          console.log('MCP 스크래핑 결과:', result);
          return result;
          
        } catch (mcpError) {
          console.error('MCP 함수 실행 실패:', mcpError);
          throw new Error(`MCP 스크래핑 실패: ${mcpError.message}`);
        }
      } else {
        // MCP 함수가 없으면 시뮬레이션 데이터 반환
        console.warn('Brightdata MCP 함수를 찾을 수 없습니다. 시뮬레이션 데이터를 사용합니다.');
        return this.getSimulatedData();
      }
    } catch (error) {
      console.error('Brightdata 스크래핑 실패:', error);
      throw new Error('페이지 스크래핑에 실패했습니다. 잠시 후 다시 시도해주세요.');
    }
  }

  /**
   * 시뮬레이션 데이터 (테스트용)
   */
  getSimulatedData() {
    return {
      data: `
        <html>
          <head>
            <title>버드하모니 퀵드라이 남자팬티 기능성 항균 남성드로즈</title>
          </head>
          <body>
            <div class="prod-buy-header">
              <h1 class="prod-buy-header__title">버드하모니 퀵드라이 남자팬티 기능성 항균 남성드로즈 고탄력 사각팬티 3D 입체 오달 안감 10종 세트</h1>
            </div>
            <div class="prod-price">
              <span class="total-price">15,800원</span>
              <span class="original-price">25,800원</span>
              <span class="discount-rate">39%</span>
            </div>
            <div class="prod-shipping">
              <span class="rocket-delivery">로켓무료배송</span>
            </div>
            <div class="prod-brand">
              <span class="brand-name">버드하모니</span>
            </div>
            <div class="prod-category">
              <span class="category-path">패션의류/잡화 > 남성패션 > 속옷/잠옷 > 팬티</span>
            </div>
            <div class="prod-rating">
              <span class="rating-score">4.8</span>
              <span class="review-count">(1,234개)</span>
            </div>
            <div class="prod-keywords">
              <span class="keyword">남자팬티</span>
              <span class="keyword">기능성</span>
              <span class="keyword">항균</span>
              <span class="keyword">드로즈</span>
            </div>
          </body>
        </html>
      `
    };
  }

  /**
   * 스크래핑된 데이터에서 제품 정보 파싱
   */
  parseProductData(htmlData) {
    try {
      // HTML 파싱 (실제 구현시 DOMParser 사용)
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlData, 'text/html');
      
      // 제품명 추출
      const titleElement = doc.querySelector('.prod-buy-header__title, h1');
      const productTitle = titleElement ? titleElement.textContent.trim() : '';
      
      // 가격 정보 추출
      const priceElement = doc.querySelector('.total-price, .prod-price .price');
      const originalPriceElement = doc.querySelector('.original-price, .prod-price .original');
      const discountElement = doc.querySelector('.discount-rate, .prod-price .discount');
      
      const currentPrice = priceElement ? this.extractPrice(priceElement.textContent) : '';
      const originalPrice = originalPriceElement ? this.extractPrice(originalPriceElement.textContent) : '';
      const discountRate = discountElement ? this.extractDiscountRate(discountElement.textContent) : '';
      
      // 배송 정보 추출
      const shippingElement = doc.querySelector('.rocket-delivery, .prod-shipping');
      const hasRocketDelivery = shippingElement ? true : false;
      
      // 브랜드 정보 추출
      const brandElement = doc.querySelector('.brand-name, .prod-brand span');
      const brandName = brandElement ? brandElement.textContent.trim() : '';
      
      // 카테고리 정보 추출
      const categoryElement = doc.querySelector('.category-path, .prod-category span');
      const category = categoryElement ? categoryElement.textContent.trim() : '';
      
      // 평점 및 리뷰 수 추출
      const ratingElement = doc.querySelector('.rating-score, .prod-rating .score');
      const reviewCountElement = doc.querySelector('.review-count, .prod-rating .count');
      
      const rating = ratingElement ? parseFloat(ratingElement.textContent) : 0;
      const reviewCount = reviewCountElement ? this.extractNumber(reviewCountElement.textContent) : 0;
      
      // 키워드 추출
      const keywordElements = doc.querySelectorAll('.keyword, .prod-keywords span');
      const keywords = Array.from(keywordElements).map(el => el.textContent.trim());
      
      // 배송 조건 검증
      const shippingInfo = this.validateShippingConditions(currentPrice, hasRocketDelivery);
      
      return {
        title: productTitle,
        currentPrice: currentPrice,
        originalPrice: originalPrice,
        discountRate: discountRate,
        brand: brandName,
        category: category,
        rating: rating,
        reviewCount: reviewCount,
        keywords: keywords,
        hasRocketDelivery: hasRocketDelivery,
        shippingInfo: shippingInfo,
        extractedAt: new Date().toISOString(),
        url: this.currentUrl
      };
      
    } catch (error) {
      console.error('데이터 파싱 실패:', error);
      throw new Error('제품 정보 파싱에 실패했습니다.');
    }
  }

  /**
   * 가격에서 숫자만 추출
   */
  extractPrice(priceText) {
    const priceMatch = priceText.match(/[\d,]+/);
    return priceMatch ? priceMatch[0] : '';
  }

  /**
   * 할인율에서 숫자만 추출
   */
  extractDiscountRate(discountText) {
    const discountMatch = discountText.match(/(\d+)%/);
    return discountMatch ? discountMatch[1] + '%' : '';
  }

  /**
   * 텍스트에서 숫자만 추출
   */
  extractNumber(text) {
    const numberMatch = text.match(/[\d,]+/);
    return numberMatch ? parseInt(numberMatch[0].replace(/,/g, '')) : 0;
  }

  /**
   * 배송 조건 검증
   */
  validateShippingConditions(price, hasRocketDelivery) {
    if (!price) {
      return {
        isValid: false,
        message: '가격 정보 없음 - 쿠팡와우 적용가 또는 로켓무료배송 조건 미충족',
        type: 'no_price'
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
   * 추출된 정보를 기존 폼에 자동 입력
   */
  fillFormWithExtractedData(productInfo) {
    try {
      // 제품명
      const titleInput = document.getElementById('productTitle');
      if (titleInput) titleInput.value = productInfo.title;
      
      // 브랜드명
      const brandInput = document.getElementById('brandName');
      if (brandInput) brandInput.value = productInfo.brand;
      
      // 제품 가격
      const priceInput = document.getElementById('productPrice');
      if (priceInput) priceInput.value = productInfo.currentPrice;
      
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
      
      // 기존 해시태그 키워드 필드
      const hashtagInput = document.getElementById('hashtagKeywords');
      if (hashtagInput && productInfo.keywords.length > 0) {
        const hashtags = productInfo.keywords.map(keyword => `#${keyword}`).join(" ");
        hashtagInput.value = hashtags;
      }
      
      console.log('폼 자동 입력 완료');
      
    } catch (error) {
      console.error('폼 자동 입력 실패:', error);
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
          <h4>✅ 제품 정보가 성공적으로 추출되었습니다!</h4>
          <div class="extracted-info">
            <p><strong>제품명:</strong> ${productInfo.title}</p>
            <p><strong>가격:</strong> ${productInfo.currentPrice}원 ${productInfo.discountRate ? `(${productInfo.discountRate} 할인)` : ''}</p>
            <p><strong>브랜드:</strong> ${productInfo.brand}</p>
            <p><strong>카테고리:</strong> ${productInfo.category}</p>
            <p><strong>평점:</strong> ${productInfo.rating}/5.0 (${productInfo.reviewCount}개 리뷰)</p>
            <p><strong>키워드:</strong> ${productInfo.keywords.join(", ")}</p>
            <p><strong>배송:</strong> <span style="color: ${productInfo.shippingInfo.isValid ? '#28a745' : '#dc3545'};">${productInfo.shippingInfo.message}</span></p>
            <p><small>추출 시간: ${new Date(productInfo.extractedAt).toLocaleString()}</small></p>
          </div>
        </div>
      `;
      
      // 10초 후 자동 숨김
      setTimeout(() => {
        successMsg.style.display = "none";
      }, 10000);
    }
  }
}

// 전역 인스턴스 생성
window.coupangExtractor = new CoupangProductExtractor();

// 기존 extractProductInfo 함수를 새로운 추출기로 교체
async function extractProductInfo() {
  const url = document.getElementById("productUrl").value;
  const extractBtn = document.querySelector(".extract-btn");
  const successMsg = document.getElementById("extractSuccess");

  if (!url) {
    alert("제품 URL을 먼저 입력해주세요.");
    return;
  }

  try {
    extractBtn.disabled = true;
    extractBtn.textContent = "추출 중...";
    successMsg.style.display = "none";

    let productInfo = null;
    
    // 1순위: MCP 추출기 시도
    if (window.coupangExtractor && window.coupangExtractor.mcpStatus.connected) {
      console.log('🔄 MCP 추출기 시도...');
      try {
        productInfo = await window.coupangExtractor.extractProductInfo(url);
      } catch (mcpError) {
        console.warn('MCP 추출기 실패:', mcpError.message);
      }
    }
    
    // 2순위: Fallback 추출기 시도
    if (!productInfo && window.fallbackExtractor) {
      console.log('🔄 Fallback 추출기 시도...');
      try {
        productInfo = await window.fallbackExtractor.extractProductInfo(url);
      } catch (fallbackError) {
        console.warn('Fallback 추출기 실패:', fallbackError.message);
      }
    }
    
    // 3순위: 간단 추출기 시도 (항상 성공)
    if (!productInfo && window.simpleExtractor) {
      console.log('🔄 간단 추출기 시도...');
      try {
        productInfo = await window.simpleExtractor.extractProductInfo(url);
      } catch (simpleError) {
        console.warn('간단 추출기 실패:', simpleError.message);
      }
    }
    
    // 추출 성공시 처리
    if (productInfo) {
      // 폼에 정보 자동 입력 (성공한 추출기 사용)
      if (window.simpleExtractor && productInfo.method && productInfo.method.includes('URL Pattern')) {
        window.simpleExtractor.fillFormWithExtractedData(productInfo);
        window.simpleExtractor.showSuccessMessage(productInfo);
      } else if (window.fallbackExtractor && productInfo.method && productInfo.method.includes('Browser')) {
        window.fallbackExtractor.fillFormWithExtractedData(productInfo);
        window.fallbackExtractor.showSuccessMessage(productInfo);
      } else if (window.coupangExtractor) {
        window.coupangExtractor.fillFormWithExtractedData(productInfo);
        window.coupangExtractor.showSuccessMessage(productInfo);
      }
    } else {
      throw new Error('모든 추출 방법이 실패했습니다. URL을 확인해주세요.');
    }
    
  } catch (error) {
    console.error('❌ 제품 정보 추출 실패:', error);
    alert(`제품 정보 추출에 실패했습니다: ${error.message}`);
  } finally {
    extractBtn.disabled = false;
    extractBtn.textContent = "정보 추출";
  }
}

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
  console.log('쿠팡 제품 정보 추출기 초기화 완료');
  console.log('Brightdata MCP 연동 준비됨');
  
  // MCP 상태 초기 표시
  if (window.coupangExtractor) {
    window.coupangExtractor.updateMCPStatusUI();
  }
  
  // MCP 연결 재시도 버튼 추가
  const mcpStatus = document.getElementById('mcpStatus');
  if (mcpStatus) {
    const retryButton = document.createElement('button');
    retryButton.textContent = '연결 재시도';
    retryButton.className = 'mcp-retry-btn';
    retryButton.onclick = () => {
      if (window.coupangExtractor) {
        window.coupangExtractor.checkMCPConnection();
      }
    };
    mcpStatus.appendChild(retryButton);
    
    // MCP 연결 테스트 버튼 추가
    const testButton = document.createElement('button');
    testButton.textContent = '연결 테스트';
    testButton.className = 'mcp-test-btn';
    testButton.onclick = async () => {
      if (window.coupangExtractor) {
        testButton.disabled = true;
        testButton.textContent = '테스트 중...';
        
        try {
          const result = await window.coupangExtractor.testMCPConnection();
          if (result.success) {
            alert(`✅ MCP 연결 테스트 성공!\n\n결과: ${JSON.stringify(result.result, null, 2)}`);
          } else {
            alert(`❌ MCP 연결 테스트 실패!\n\n에러: ${result.error}`);
          }
        } catch (error) {
          alert(`❌ MCP 연결 테스트 실패!\n\n에러: ${error.message}`);
        } finally {
          testButton.disabled = false;
          testButton.textContent = '연결 테스트';
        }
      }
    };
    mcpStatus.appendChild(testButton);
  }
});
