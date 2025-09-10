// Brightdata MCP 연동 설정
// 실제 사용시 환경변수로 관리하세요

const BRIGHTDATA_CONFIG = {
  // Brightdata 계정 정보
  username: process.env.BRIGHTDATA_USERNAME || 'your_username',
  password: process.env.BRIGHTDATA_PASSWORD || 'your_password',
  host: process.env.BRIGHTDATA_HOST || 'brd.superproxy.io',
  port: process.env.BRIGHTDATA_PORT || '22225',
  
  // 스크래핑 설정
  scraping: {
    timeout: 30000,
    retry: 3,
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    headers: {
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
      'Accept-Language': 'ko-KR,ko;q=0.9,en;q=0.8',
      'Accept-Encoding': 'gzip, deflate, br',
      'Connection': 'keep-alive',
      'Upgrade-Insecure-Requests': '1'
    }
  },
  
  // 쿠팡 특화 설정
  coupang: {
    // 차단 우회 설정
    bypass: {
      useProxy: true,
      rotateUserAgent: true,
      delayBetweenRequests: 2000,
      maxConcurrentRequests: 1
    },
    
    // 추출할 정보 타입
    extractData: {
      title: true,
      price: true,
      originalPrice: true,
      discountRate: true,
      brand: true,
      category: true,
      rating: true,
      reviewCount: true,
      keywords: true,
      shippingInfo: true,
      images: false, // 이미지는 필요시 활성화
      description: false
    }
  }
};

// 환경변수 설정 함수
function setupEnvironmentVariables() {
  if (typeof process !== 'undefined' && process.env) {
    // Node.js 환경
    return;
  }
  
  // 브라우저 환경에서는 localStorage 사용
  if (typeof localStorage !== 'undefined') {
    const storedConfig = localStorage.getItem('brightdata_config');
    if (storedConfig) {
      try {
        const parsed = JSON.parse(storedConfig);
        Object.assign(BRIGHTDATA_CONFIG, parsed);
      } catch (e) {
        console.warn('저장된 설정을 불러올 수 없습니다:', e);
      }
    }
  }
}

// 설정 저장 함수
function saveConfig(config) {
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem('brightdata_config', JSON.stringify(config));
      console.log('Brightdata 설정이 저장되었습니다.');
    } catch (e) {
      console.error('설정 저장에 실패했습니다:', e);
    }
  }
}

// 설정 업데이트 함수
function updateConfig(newConfig) {
  Object.assign(BRIGHTDATA_CONFIG, newConfig);
  saveConfig(BRIGHTDATA_CONFIG);
}

// 설정 초기화
setupEnvironmentVariables();

// 전역으로 내보내기
if (typeof window !== 'undefined') {
  window.BRIGHTDATA_CONFIG = BRIGHTDATA_CONFIG;
  window.updateBrightdataConfig = updateConfig;
  window.saveBrightdataConfig = saveConfig;
}

export { BRIGHTDATA_CONFIG, updateConfig, saveConfig };
