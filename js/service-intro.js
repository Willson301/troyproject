// 서비스 소개 관련 JavaScript

// 서비스 상세 데이터
const serviceDetails = {
  product: {
    title: "제품형 서비스",
    description: "가구매 옵션으로 초기 입점부터 준비하는 서비스입니다.",
    features: [
      "샘플 사진만으로 간편한 상품 등록",
      "자동화된 상품 관리 시스템",
      "실시간 재고 관리",
      "다양한 판매 채널 연동"
    ],
    benefits: [
      "초기 비용 절약",
      "빠른 시장 진입",
      "리스크 최소화",
      "확장성 있는 비즈니스 모델"
    ]
  },
  traffic: {
    title: "유입형 서비스",
    description: "외부 트래픽을 통해 고객 유입을 극대화하는 마케팅 솔루션입니다.",
    features: [
      "SNS 마케팅 자동화",
      "검색광고 최적화",
      "쿠팡 내 유입 관리",
      "통합 분석 대시보드"
    ],
    benefits: [
      "다양한 채널을 통한 고객 확보",
      "마케팅 ROI 최적화",
      "실시간 성과 분석",
      "자동화된 캠페인 관리"
    ]
  },
  content: {
    title: "콘텐츠형 서비스",
    description: "인플루언서 협업을 통한 리뷰와 공동구매까지 확장하는 서비스입니다.",
    features: [
      "인플루언서 매칭 시스템",
      "콘텐츠 제작 지원",
      "공동구매 진행 관리",
      "성과 분석 및 리포팅"
    ],
    benefits: [
      "신뢰도 높은 마케팅",
      "고객 참여도 증대",
      "브랜드 인지도 향상",
      "지속적인 성장 동력"
    ]
  }
};

// 서비스 상세 모달 표시
function showServiceDetail(serviceType) {
  const modal = document.getElementById('serviceDetailModal');
  const modalTitle = document.getElementById('modalServiceTitle');
  const modalBody = document.getElementById('serviceModalBody');
  
  const service = serviceDetails[serviceType];
  
  modalTitle.textContent = service.title;
  
  modalBody.innerHTML = `
    <div class="service-detail">
      <div class="service-detail-header">
        <h4>${service.description}</h4>
      </div>
      
      <div class="service-detail-content">
        <div class="features-section">
          <h5>주요 기능</h5>
          <ul class="features-list">
            ${service.features.map(feature => `<li>${feature}</li>`).join('')}
          </ul>
        </div>
        
        <div class="benefits-section">
          <h5>기대 효과</h5>
          <ul class="benefits-list">
            ${service.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
          </ul>
        </div>
      </div>
      
      <div class="service-detail-footer">
        <button class="btn-primary" onclick="closeServiceModal(); openCampaignModal();">
          지금 시작하기
        </button>
        <button class="btn-secondary" onclick="closeServiceModal()">
          닫기
        </button>
      </div>
    </div>
  `;
  
  modal.style.display = 'flex';
}

// 서비스 상세 모달 닫기
function closeServiceModal() {
  const modal = document.getElementById('serviceDetailModal');
  modal.style.display = 'none';
}

// 서비스 섹션으로 스크롤
function scrollToServices() {
  const servicesSection = document.querySelector('.services-overview');
  if (servicesSection) {
    servicesSection.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  }
}

// 서비스 카드 애니메이션
function initServiceCardAnimations() {
  const serviceCards = document.querySelectorAll('.service-card');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 200);
      }
    });
  }, {
    threshold: 0.1
  });
  
  serviceCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
  });
}

// 프로세스 단계 애니메이션
function initProcessAnimations() {
  const processSteps = document.querySelectorAll('.process-step');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'scale(1)';
        }, index * 300);
      }
    });
  }, {
    threshold: 0.3
  });
  
  processSteps.forEach(step => {
    step.style.opacity = '0';
    step.style.transform = 'scale(0.8)';
    step.style.transition = 'all 0.6s ease';
    observer.observe(step);
  });
}

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
  initServiceCardAnimations();
  initProcessAnimations();
});

// 모달 외부 클릭 시 닫기
document.addEventListener('click', function(event) {
  const modal = document.getElementById('serviceDetailModal');
  if (event.target === modal) {
    closeServiceModal();
  }
});

// ESC 키로 모달 닫기
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeServiceModal();
  }
});
