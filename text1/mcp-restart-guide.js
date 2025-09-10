// MCP 재시작 및 연결 가이드
console.log('🔄 MCP 재시작 가이드');

class MCPRestartGuide {
  constructor() {
    this.newApiToken = "7e69b9cb8031e4ae0e0c797047ae9e3d122f596bc098b06058cc9b69f41e1c89";
    this.showRestartInstructions();
  }

  showRestartInstructions() {
    console.log('📋 === MCP 재시작 필요한 단계 ===');
    console.log('');
    console.log('1. 🔄 Claude Code 재시작:');
    console.log('   - Claude Code 완전 종료');
    console.log('   - 5초 대기');
    console.log('   - Claude Code 다시 실행');
    console.log('');
    console.log('2. 🔧 새 API 토큰 적용:');
    console.log('   - API Token:', this.newApiToken);
    console.log('   - .cursor/cursors.json 파일 업데이트 완료 ✅');
    console.log('');
    console.log('3. 📡 MCP 서버 상태 확인:');
    console.log('   - Claude Code 하단 상태바에서 MCP 연결 상태 확인');
    console.log('   - "Bright Data" 서버가 연결되어 있는지 확인');
    console.log('');
    console.log('4. 🧪 연결 테스트:');
    console.log('   - 페이지 새로고침 후 콘솔에서 MCP 함수 확인');
    console.log('   - mcp__brightdata__scrape_webpage 함수 존재 여부 확인');

    // UI에도 표시
    this.showUIInstructions();
  }

  showUIInstructions() {
    // 상태 메시지 업데이트
    setTimeout(() => {
      const statusText = document.getElementById('statusText');
      const statusDetails = document.getElementById('statusDetails');
      
      if (statusText && statusDetails) {
        statusText.textContent = '🔄 Claude Code 재시작 필요';
        statusText.style.color = '#ff9800';
        
        statusDetails.innerHTML = `
          <div style="background: #fff3cd; padding: 10px; border-radius: 5px; margin-top: 10px;">
            <h4 style="margin: 0 0 10px 0; color: #856404;">📋 MCP 재시작 단계</h4>
            <ol style="margin: 0; padding-left: 20px; color: #856404;">
              <li><strong>Claude Code 완전 종료</strong></li>
              <li><strong>5초 대기</strong></li>
              <li><strong>Claude Code 다시 실행</strong></li>
              <li><strong>페이지 새로고침</strong></li>
            </ol>
            <p style="margin: 10px 0 0 0; color: #856404;">
              <small>새 API 토큰: ${this.newApiToken.substring(0, 20)}...</small>
            </p>
          </div>
        `;
      }
    }, 1000);
  }

  // MCP 재시작 후 연결 테스트
  async testAfterRestart() {
    console.log('🧪 재시작 후 연결 테스트');
    
    const mcpFunctions = [
      'mcp__brightdata__scrape_webpage',
      'mcp__brightdata__web_unlocker',
      'brightdata_scrape_webpage'
    ];
    
    let foundFunction = null;
    
    for (const funcName of mcpFunctions) {
      if (typeof window[funcName] === 'function') {
        foundFunction = funcName;
        console.log(`✅ MCP 함수 발견: ${funcName}`);
        break;
      }
    }
    
    if (foundFunction) {
      console.log('🎉 MCP 연결 성공! 테스트 시작...');
      
      try {
        // 간단한 테스트 호출
        const testResult = await window[foundFunction]({
          url: 'https://httpbin.org/ip'
        });
        
        console.log('✅ 테스트 호출 성공:', testResult);
        
        // UI 업데이트
        const statusText = document.getElementById('statusText');
        const statusDetails = document.getElementById('statusDetails');
        
        if (statusText && statusDetails) {
          statusText.textContent = '✅ Brightdata MCP 연결 성공';
          statusText.style.color = '#28a745';
          
          statusDetails.innerHTML = `
            <small>연결 함수: ${foundFunction}</small><br>
            <small style="color: #28a745;">상태: 정상 작동</small><br>
            <small>API Token: ${this.newApiToken.substring(0, 10)}...</small>
          `;
        }
        
        return { success: true, function: foundFunction };
        
      } catch (error) {
        console.error('❌ 테스트 호출 실패:', error);
        return { success: false, error: error.message };
      }
    } else {
      console.log('❌ MCP 함수를 찾을 수 없음');
      return { success: false, error: 'MCP 함수가 없습니다' };
    }
  }
}

// 전역 인스턴스
window.mcpGuide = new MCPRestartGuide();

// 재시작 후 테스트 함수
window.testMCPAfterRestart = async function() {
  console.log('🔄 재시작 후 테스트 실행');
  const result = await window.mcpGuide.testAfterRestart();
  console.log('테스트 결과:', result);
  return result;
};

// 실제 쿠팡 추출 함수 (MCP 연결 후 사용)
window.extractProductInfo = async function() {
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

  // MCP 함수 확인
  const mcpFunction = window.mcp__brightdata__scrape_webpage;
  if (typeof mcpFunction !== 'function') {
    alert('MCP가 연결되지 않았습니다.\n\n1. Claude Code를 재시작하세요\n2. 페이지를 새로고침하세요');
    return;
  }

  try {
    extractBtn.disabled = true;
    extractBtn.textContent = "Brightdata 추출 중...";

    console.log('🚀 Brightdata MCP로 쿠팡 추출:', url);
    
    const result = await mcpFunction({
      url: url,
      options: {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      }
    });

    console.log('📄 스크래핑 결과:', result);

    // HTML 파싱
    let htmlContent = '';
    if (typeof result === 'string') {
      htmlContent = result;
    } else if (result.content) {
      htmlContent = result.content;
    } else if (result.html) {
      htmlContent = result.html;
    }

    if (htmlContent) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlContent, 'text/html');
      
      // 제품명 추출
      const titleSelectors = [
        'h1.prod-buy-header__title',
        '.prod-buy-header__title',
        'h1[data-testid="product-title"]',
        'h1'
      ];
      
      let title = '';
      for (const selector of titleSelectors) {
        const element = doc.querySelector(selector);
        if (element && element.textContent.trim()) {
          title = element.textContent.trim();
          break;
        }
      }
      
      // 가격 추출
      const priceSelectors = [
        '.total-price',
        '.price-value',
        '.prod-sale-price',
        '.price'
      ];
      
      let price = '';
      for (const selector of priceSelectors) {
        const element = doc.querySelector(selector);
        if (element && element.textContent.trim()) {
          const priceText = element.textContent.trim();
          const priceMatch = priceText.match(/[\d,]+/);
          if (priceMatch) {
            price = priceMatch[0];
            break;
          }
        }
      }

      // 폼에 입력
      if (title) {
        const titleInput = document.getElementById('productTitle');
        if (titleInput) titleInput.value = title;
      }

      if (price) {
        const priceInput = document.getElementById('productPrice');
        if (priceInput) priceInput.value = price;
      }

      // 성공 메시지
      const successMsg = document.getElementById('extractSuccess');
      if (successMsg) {
        successMsg.innerHTML = `
          <div style="background: #d4edda; color: #155724; padding: 15px; border-radius: 8px;">
            <h4>✅ Brightdata MCP 추출 성공!</h4>
            <p><strong>제품명:</strong> ${title || '추출 실패'}</p>
            <p><strong>가격:</strong> ${price ? price + '원' : '추출 실패'}</p>
            <p><small>추출 시간: ${new Date().toLocaleString()}</small></p>
          </div>
        `;
        successMsg.style.display = 'block';
        
        setTimeout(() => {
          successMsg.style.display = 'none';
        }, 10000);
      }

      console.log('✅ 추출 완료 - 제품명:', title, '가격:', price);
      
    } else {
      throw new Error('HTML 콘텐츠를 받을 수 없습니다');
    }

  } catch (error) {
    console.error('❌ 추출 실패:', error);
    alert(`추출 실패: ${error.message}\n\nMCP 연결을 다시 확인해주세요.`);
  } finally {
    extractBtn.disabled = false;
    extractBtn.textContent = "정보 추출";
  }
};

console.log('🔄 MCP 재시작 가이드 로드 완료');