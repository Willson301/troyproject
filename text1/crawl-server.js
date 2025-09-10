// 쿠팡 크롤링을 위한 Node.js 서버
const express = require('express');
const cors = require('cors');
const puppeteer = require('puppeteer');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// 크롤링 엔드포인트
app.post('/crawl', async (req, res) => {
  const { url } = req.body;
  
  console.log('크롤링 요청:', url);
  
  if (!url || !url.includes('coupang.com')) {
    return res.status(400).json({ error: '유효하지 않은 쿠팡 URL입니다' });
  }

  let browser;
  try {
    // Puppeteer로 크롤링
    browser = await puppeteer.launch({ 
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    
    // User-Agent 설정
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
    
    // 페이지 로딩
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 10000 });
    
    // 제품 정보 추출
    const productInfo = await page.evaluate(() => {
      // 제품명 추출
      const titleSelectors = [
        'h1.prod-buy-header__title',
        '.prod-buy-header__title',
        'h1[data-testid="product-title"]',
        '.product-title h1',
        'h1'
      ];
      
      let title = '';
      for (const selector of titleSelectors) {
        const element = document.querySelector(selector);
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
        const element = document.querySelector(selector);
        if (element && element.textContent.trim()) {
          const priceText = element.textContent.trim();
          const priceMatch = priceText.match(/[\d,]+/);
          if (priceMatch) {
            price = priceMatch[0];
            break;
          }
        }
      }
      
      // 브랜드 추출
      const brandSelectors = [
        '.prod-brand-name',
        '.brand-name',
        '[data-testid="brand"]'
      ];
      
      let brand = '';
      for (const selector of brandSelectors) {
        const element = document.querySelector(selector);
        if (element && element.textContent.trim()) {
          brand = element.textContent.trim();
          break;
        }
      }
      
      return { title, price, brand };
    });
    
    console.log('추출 완료:', productInfo);
    
    res.json({
      success: true,
      ...productInfo
    });
    
  } catch (error) {
    console.error('크롤링 실패:', error);
    res.status(500).json({ 
      error: '크롤링 실패', 
      message: error.message 
    });
  } finally {
    if (browser) {
      await browser.close();
    }
  }
});

app.listen(PORT, () => {
  console.log(`🚀 크롤링 서버가 포트 ${PORT}에서 실행 중입니다`);
});