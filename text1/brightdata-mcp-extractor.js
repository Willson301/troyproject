// Brightdata MCP를 활용한 실제 쿠팡 정보 추출기
console.log('🚀 Brightdata MCP 추출기 로딩 시작');

class BrightdataMCPExtractor {
  constructor() {
    this.apiToken = "91194aeb7561bbec98ff1fb182e7809a18f996c13c77fcc5c9d21b365ae31099";
    this.mcpStatus = {
      connected: false,
      lastCheck: null,
      error: null,
      functionName: null
    };
    
    console.log('✅ Brightdata MCP 추출기 초기화');
    this.checkMCPConnection();
  }

  /**
   * MCP 연결 상태 확인
   */
  async checkMCPConnection() {
    console.log('🔍 MCP 연결 상태 확인 중...');
    
    try {
      // MCP 함수들을 확인
      const mcpFunctions = [
        'mcp__brightdata__scrape_webpage',
        'mcp__brightdata__web_unlocker',
        'mcp__brightdata__scraper',
        'brightdata_scrape_webpage',
        'brightdata_web_unlocker'
      ];
      
      let foundFunction = null;
      
      // window 객체에서 MCP 함수 찾기
      for (const funcName of mcpFunctions) {
        if (typeof window[funcName] === 'function') {
          foundFunction = funcName;
          console.log(`✅ MCP 함수 발견: ${funcName}`);
          break;
        }
      }
      
      // 전역 함수들 확인
      if (!foundFunction) {
        const allFunctions = Object.keys(window).filter(key => 
          typeof window[key] === 'function' && 
          (key.toLowerCase().includes('mcp') || key.toLowerCase().includes('brightdata'))
        );
        
        console.log('🔍 MCP/Brightdata 관련 전역 함수들:', allFunctions);
        
        if (allFunctions.length > 0) {
          foundFunction = allFunctions[0];
          console.log(`📝 첫 번째 함수 사용: ${foundFunction}`);
        }
      }
      
      if (foundFunction) {
        this.mcpStatus.connected = true;
        this.mcpStatus.functionName = foundFunction;
        this.mcpStatus.error = null;
      } else {
        this.mcpStatus.connected = false;
        this.mcpStatus.error = 'MCP 함수를 찾을 수 없습니다';
        
        // 전체 window 객체 확인
        const allKeys = Object.keys(window);
        console.log(`전체 window 객체 키 수: ${allKeys.length}`);
        console.log('함수인 키들 (처음 20개):', allKeys.filter(key => typeof window[key] === 'function').slice(0, 20));
      }
      
      this.mcpStatus.lastCheck = new Date();
      this.updateStatusUI();
      
    } catch (error) {
      console.error('❌ MCP 연결 확인 실패:', error);
      this.mcpStatus.connected = false;
      this.mcpStatus.error = error.message;
      this.mcpStatus.lastCheck = new Date();
      this.updateStatusUI();
    }
  }

  /**
   * 실제 제품 정보 추출 (제목과 가격만)
   */
  async extractProductInfo(url) {
    console.log('🔍 Brightdata MCP로 제품 정보 추출:', url);
    
    try {
      if (!this.mcpStatus.connected || !this.mcpStatus.functionName) {
        throw new Error('MCP가 연결되지 않았습니다');
      }

      // Brightdata MCP 함수 호출
      const mcpFunction = window[this.mcpStatus.functionName];
      console.log(`📞 MCP 함수 호출: ${this.mcpStatus.functionName}`);
      
      const scrapeResult = await mcpFunction({
        url: url,
        options: {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
          },
          timeout: 30000
        }
      });
      
      console.log('📄 MCP 스크래핑 결과:', scrapeResult);
      
      // HTML 파싱
      const productInfo = this.parseHTMLContent(scrapeResult, url);
      
      console.log('✅ 추출 완료:', productInfo);
      return productInfo;
      
    } catch (error) {
      console.error('❌ MCP 추출 실패:', error);
      throw new Error(`Brightdata MCP 추출 실패: ${error.message}`);
    }
  }

  /**
   * HTML 내용에서 제품 정보 파싱 (제목과 가격 중심)
   */
  parseHTMLContent(htmlContent, url) {
    try {
      let htmlString = '';
      
      // 결과 형태에 따른 처리
      if (typeof htmlContent === 'string') {
        htmlString = htmlContent;
      } else if (htmlContent.data) {
        htmlString = htmlContent.data;
      } else if (htmlContent.content) {
        htmlString = htmlContent.content;
      } else if (htmlContent.html) {
        htmlString = htmlContent.html;
      } else {
        htmlString = JSON.stringify(htmlContent);
      }
      
      console.log('📝 HTML 길이:', htmlString.length);
      
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlString, 'text/html');
      
      // 제품명 추출 (우선순위 순서)
      const titleSelectors = [
        'h1.prod-buy-header__title',
        '.prod-buy-header__title',
        'h1[data-testid="product-title"]',
        '.product-title',
        'h1.title',
        'h1'
      ];
      
      let title = '';
      for (const selector of titleSelectors) {
        const element = doc.querySelector(selector);
        if (element && element.textContent.trim()) {
          title = element.textContent.trim();
          console.log(`📝 제품명 추출 (${selector}):`, title);
          break;
        }
      }
      
      // 가격 추출 (우선순위 순서)
      const priceSelectors = [
        '.total-price',
        '.price-value', 
        '.prod-sale-price',
        '.sale-price',
        '.price',
        '[data-testid="price"]'
      ];
      
      let price = '';
      for (const selector of priceSelectors) {
        const element = doc.querySelector(selector);
        if (element && element.textContent.trim()) {
          const priceText = element.textContent.trim();
          const priceMatch = priceText.match(/[\d,]+/);
          if (priceMatch) {
            price = priceMatch[0];
            console.log(`💰 가격 추출 (${selector}):`, price);
            break;
          }
        }
      }
      
      // URL에서 제품 ID 추출
      const productIdMatch = url.match(/\/vp\/products\/(\d+)/);
      const productId = productIdMatch ? productIdMatch[1] : '';
      
      // 결과 반환
      const result = {
        title: title || `쿠팡 제품 (ID: ${productId})`,
        price: price,
        productId: productId,
        url: url,
        method: 'Brightdata MCP',
        extractedAt: new Date().toISOString()
      };
      
      return result;
      
    } catch (error) {
      console.error('❌ HTML 파싱 실패:', error);
      throw new Error('HTML 파싱에 실패했습니다');
    }
  }

  /**
   * 폼에 정보 입력 (제목과 가격만)
   */
  fillForm(productInfo) {
    console.log('📝 폼 입력:', productInfo);
    
    try {
      // 제품명 입력
      const titleInput = document.getElementById('productTitle');
      if (titleInput && productInfo.title) {
        titleInput.value = productInfo.title;
        console.log('✅ 제품명 입력 완료');
      }
      
      // 가격 입력
      const priceInput = document.getElementById('productPrice');
      if (priceInput && productInfo.price) {
        priceInput.value = productInfo.price;
        console.log('✅ 가격 입력 완료');
      }
      
      // 기본 카테고리 설정
      const categoryInput = document.getElementById('productCategory');
      if (categoryInput) {
        categoryInput.value = '기타>미분류';
      }
      
    } catch (error) {
      console.error('❌ 폼 입력 실패:', error);
    }
  }

  /**
   * 결과 표시
   */
  showResult(productInfo) {
    const successMsg = document.getElementById('extractSuccess');
    if (successMsg) {
      successMsg.innerHTML = `
        <div style="background: #e8f5e8; color: #155724; padding: 15px; border-radius: 8px; border: 1px solid #155724;">
          <h4>✅ Brightdata MCP 추출 완료!</h4>
          <p><strong>제품명:</strong> ${productInfo.title}</p>
          ${productInfo.price ? `<p><strong>가격:</strong> ${productInfo.price}원</p>` : '<p><strong>가격:</strong> 추출 실패</p>'}
          <p><strong>제품 ID:</strong> ${productInfo.productId}</p>
          <p><strong>추출 방식:</strong> ${productInfo.method}</p>
          <p><small>추출 시간: ${new Date(productInfo.extractedAt).toLocaleString()}</small></p>
        </div>
      `;
      
      successMsg.style.display = 'block';
      
      setTimeout(() => {
        successMsg.style.display = 'none';
      }, 10000);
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
        if (this.mcpStatus.connected) {
          statusDot.className = 'status-dot connected';
          statusText.textContent = '✅ Brightdata MCP 연결됨';
          statusText.style.color = '#28a745';
          
          statusDetails.innerHTML = `
            <small>마지막 확인: ${this.mcpStatus.lastCheck.toLocaleString()}</small><br>
            <small style="color: #28a745;">함수: ${this.mcpStatus.functionName}</small>
          `;
        } else {
          statusDot.className = 'status-dot disconnected';
          statusText.textContent = '❌ Brightdata MCP 연결 실패';
          statusText.style.color = '#dc3545';
          
          statusDetails.innerHTML = `
            <small>마지막 확인: ${this.mcpStatus.lastCheck ? this.mcpStatus.lastCheck.toLocaleString() : '-'}</small><br>
            <small style="color: #dc3545;">에러: ${this.mcpStatus.error}</small>
          `;
        }
      }
    } catch (error) {
      console.error('❌ 상태 UI 업데이트 실패:', error);
    }
  }
}

// 전역 인스턴스 생성
window.brightdataMCPExtractor = new BrightdataMCPExtractor();

// extractProductInfo 함수 정의
window.extractProductInfo = async function() {
  console.log('🚀 제품 정보 추출 시작');
  
  const url = document.getElementById("productUrl").value;
  const extractBtn = document.querySelector(".extract-btn");

  if (!url) {
    alert("제품 URL을 먼저 입력해주세요.");
    return;
  }

  if (!url.includes('coupang.com')) {
    alert("쿠팡 제품 링크를 입력해주세요.");
    return;
  }

  try {
    extractBtn.disabled = true;
    extractBtn.textContent = "Brightdata 추출 중...";

    const productInfo = await window.brightdataMCPExtractor.extractProductInfo(url);
    
    window.brightdataMCPExtractor.fillForm(productInfo);
    window.brightdataMCPExtractor.showResult(productInfo);
    
  } catch (error) {
    console.error('❌ 추출 실패:', error);
    alert(`추출 실패: ${error.message}\n\nMCP 연결 상태를 확인해주세요.`);
  } finally {
    extractBtn.disabled = false;
    extractBtn.textContent = "정보 추출";
  }
};

// DOM 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
  console.log('📄 DOM 로드 완료');
  
  // 1초 후 MCP 상태 재확인
  setTimeout(() => {
    if (window.brightdataMCPExtractor) {
      window.brightdataMCPExtractor.checkMCPConnection();
    }
  }, 1000);
});

console.log('🚀 Brightdata MCP 추출기 로딩 완료');