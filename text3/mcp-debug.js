// Brightdata MCP 연결 상태 디버깅 도구
console.log('🔧 MCP 디버깅 도구 시작');

class MCPDebugger {
  constructor() {
    this.apiToken = "7e69b9cb8031e4ae0e0c797047ae9e3d122f596bc098b06058cc9b69f41e1c89";
    this.checkMCPStatus();
  }

  async checkMCPStatus() {
    console.log('📊 === MCP 상태 분석 시작 ===');
    
    // 1. 전역 객체 확인
    console.log('1. 전역 MCP 객체 확인:');
    console.log('- window.mcpServers:', window.mcpServers);
    console.log('- window.mcp:', window.mcp);
    console.log('- window.brightdata:', window.brightdata);
    
    // 2. 전역 함수들 스캔
    console.log('2. 전역 함수 스캔:');
    const allKeys = Object.keys(window);
    const mcpFunctions = allKeys.filter(key => 
      typeof window[key] === 'function' && 
      (key.toLowerCase().includes('mcp') || key.toLowerCase().includes('brightdata'))
    );
    console.log('- MCP/Brightdata 관련 함수들:', mcpFunctions);
    
    // 3. 일반적인 MCP 함수명들 확인
    const commonMCPFunctions = [
      'mcp__brightdata__scrape_webpage',
      'mcp__brightdata__web_unlocker', 
      'mcp__brightdata__scraper',
      'brightdata_scrape_webpage',
      'brightdata_web_unlocker',
      'brightdata_scraper',
      'mcp_brightdata_scrape',
      'mcp_scrape_webpage'
    ];
    
    console.log('3. 일반적인 MCP 함수명 확인:');
    commonMCPFunctions.forEach(funcName => {
      const exists = typeof window[funcName] === 'function';
      console.log(`- ${funcName}: ${exists ? '✅ 존재' : '❌ 없음'}`);
    });
    
    // 4. 모든 함수들 중에서 'scrape' 또는 'web' 포함하는 것들 찾기
    console.log('4. scrape/web 관련 함수들:');
    const scrapeFunctions = allKeys.filter(key => 
      typeof window[key] === 'function' && 
      (key.toLowerCase().includes('scrape') || key.toLowerCase().includes('web'))
    );
    console.log('- scrape/web 관련 함수들:', scrapeFunctions);
    
    // 5. 패키지 확인
    console.log('5. 패키지/모듈 확인:');
    console.log('- window.require:', typeof window.require);
    console.log('- window.module:', typeof window.module);
    console.log('- window.exports:', typeof window.exports);
    
    // 6. API 토큰 유효성 확인 시도
    console.log('6. API 토큰 확인:');
    console.log('- API Token 길이:', this.apiToken.length);
    console.log('- API Token 첫 10자:', this.apiToken.substring(0, 10) + '...');
    
    // 7. 환경변수 확인
    console.log('7. 환경 확인:');
    console.log('- userAgent:', navigator.userAgent);
    console.log('- 현재 도메인:', window.location.hostname);
    console.log('- 프로토콜:', window.location.protocol);
    
    // 8. MCP 서버 직접 호출 테스트
    await this.testDirectMCPCall();
  }

  async testDirectMCPCall() {
    console.log('8. 직접 MCP 호출 테스트:');
    
    try {
      // Claude Code의 mcp 도구 확인
      if (typeof window.mcp__brightdata__scrape_webpage === 'function') {
        console.log('✅ mcp__brightdata__scrape_webpage 함수 발견');
        
        // 테스트 호출
        const testUrl = 'https://www.coupang.com/vp/products/7744772477';
        console.log('🧪 테스트 URL로 호출:', testUrl);
        
        const result = await window.mcp__brightdata__scrape_webpage({
          url: testUrl
        });
        
        console.log('✅ MCP 호출 성공:', result);
        return { success: true, result: result };
        
      } else {
        console.log('❌ mcp__brightdata__scrape_webpage 함수 없음');
        
        // 다른 가능한 함수들 시도
        const possibleFunctions = [
          'mcp__brightdata__web_unlocker',
          'brightdata_scrape_webpage'
        ];
        
        for (const funcName of possibleFunctions) {
          if (typeof window[funcName] === 'function') {
            console.log(`✅ ${funcName} 함수 발견, 테스트 중...`);
            
            try {
              const result = await window[funcName]({
                url: 'https://httpbin.org/ip'
              });
              console.log(`✅ ${funcName} 호출 성공:`, result);
              return { success: true, result: result, function: funcName };
            } catch (error) {
              console.log(`❌ ${funcName} 호출 실패:`, error.message);
            }
          }
        }
        
        return { success: false, error: 'MCP 함수를 찾을 수 없음' };
      }
    } catch (error) {
      console.error('❌ MCP 호출 실패:', error);
      return { success: false, error: error.message };
    }
  }

  // UI 상태 업데이트
  updateUI(testResult) {
    const statusDot = document.getElementById('statusDot');
    const statusText = document.getElementById('statusText');
    const statusDetails = document.getElementById('statusDetails');
    
    if (statusDot && statusText && statusDetails) {
      if (testResult.success) {
        statusDot.className = 'status-dot connected';
        statusText.textContent = '✅ Brightdata MCP 테스트 성공';
        statusText.style.color = '#28a745';
        
        statusDetails.innerHTML = `
          <small>테스트: 성공</small><br>
          <small style="color: #28a745;">함수: ${testResult.function || 'mcp__brightdata__scrape_webpage'}</small>
        `;
      } else {
        statusDot.className = 'status-dot disconnected';
        statusText.textContent = '❌ Brightdata MCP 연결 실패';
        statusText.style.color = '#dc3545';
        
        statusDetails.innerHTML = `
          <small>테스트: 실패</small><br>
          <small style="color: #dc3545;">에러: ${testResult.error}</small>
        `;
      }
    }
  }
}

// 실제 쿠팡 추출 테스트 함수
window.testCoupangExtraction = async function(url) {
  console.log('🧪 쿠팡 추출 테스트 시작:', url);
  
  try {
    if (typeof window.mcp__brightdata__scrape_webpage === 'function') {
      console.log('📞 mcp__brightdata__scrape_webpage 호출');
      
      const result = await window.mcp__brightdata__scrape_webpage({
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
        const titleElement = doc.querySelector('h1.prod-buy-header__title, .prod-buy-header__title, h1');
        const title = titleElement ? titleElement.textContent.trim() : '';
        
        // 가격 추출
        const priceElement = doc.querySelector('.total-price, .price-value, .price');
        const price = priceElement ? priceElement.textContent.match(/[\d,]+/)?.[0] : '';
        
        console.log('✅ 추출 결과:');
        console.log('- 제품명:', title);
        console.log('- 가격:', price);
        
        return { success: true, title: title, price: price };
      } else {
        throw new Error('HTML 콘텐츠를 찾을 수 없음');
      }
    } else {
      throw new Error('MCP 함수가 없습니다');
    }
  } catch (error) {
    console.error('❌ 쿠팡 추출 실패:', error);
    return { success: false, error: error.message };
  }
};

// 페이지 로드시 디버거 실행
document.addEventListener('DOMContentLoaded', async function() {
  console.log('📄 페이지 로드 완료, 디버거 시작');
  
  const debugger = new MCPDebugger();
  
  // 3초 후 테스트 실행
  setTimeout(async () => {
    const testResult = await debugger.testDirectMCPCall();
    debugger.updateUI(testResult);
    
    console.log('📊 === MCP 디버깅 완료 ===');
    console.log('최종 결과:', testResult);
  }, 3000);
});

console.log('🔧 MCP 디버깅 도구 로드 완료');