// TROY 로고 클릭 시 홈으로 이동 (로그인 상태 유지)
function goToHome() {
    // 이미 로그인된 상태이므로 현재 대시보드 유지
    // 아무 동작 없음
}

// 공지사항 페이지로 이동
function showNoticeBoard() {
    window.location.href = 'notice-board.html';
}

// 서비스 소개 페이지로 이동
function showServiceInfo() {
    window.location.href = 'service-info.html';
}

// 캠페인 로드 함수
function loadCampaigns() {
    console.log('loadCampaigns 함수 시작');
    const campaigns = JSON.parse(localStorage.getItem('troyCampaigns') || '[]');
    console.log('저장된 캠페인 수:', campaigns.length);
    
    const campaignList = document.querySelector('.campaign-list');
    console.log('campaignList 요소:', campaignList);
    
    if (!campaignList) {
        console.error('캠페인 리스트 요소를 찾을 수 없습니다!');
        return;
    }
    
    // 기존 정적 캠페인 항목들 제거 (헤더는 유지)
    const existingItems = campaignList.querySelectorAll('.campaign-item');
    existingItems.forEach(item => item.remove());
    
    // 저장된 캠페인들을 동적으로 생성
    campaigns.forEach(campaign => {
        const campaignItem = createCampaignItem(campaign);
        campaignList.appendChild(campaignItem);
    });
    
    // 캠페인이 없으면 빈 상태 메시지 표시
    if (campaigns.length === 0) {
        const emptyMessage = document.createElement('div');
        emptyMessage.className = 'empty-campaign-message';
        emptyMessage.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #666;">
                <p>등록된 캠페인이 없습니다.</p>
                <p>새로운 캠페인을 등록해보세요!</p>
            </div>
        `;
        campaignList.appendChild(emptyMessage);
    }
    
    // 통계 업데이트
    updateDashboardStats(campaigns);
}

// 대시보드 통계 업데이트 함수
function updateDashboardStats(campaigns) {
    const stats = {
        total: campaigns.length,
        scheduled: 0,
        inProgress: 0,
        completed: 0
    };
    
    campaigns.forEach(campaign => {
        switch(campaign.status) {
            case 'payment_pending':
            case 'pending':
                stats.scheduled++;
                break;
            case 'approved':
            case 'in_progress':
                stats.inProgress++;
                break;
            case 'completed':
                stats.completed++;
                break;
        }
    });
    
    // 통계 카드 업데이트
    const totalCard = document.querySelector('.stat-number.total');
    const scheduledCard = document.querySelector('.stat-number.scheduled');
    const inProgressCard = document.querySelector('.stat-number.in-progress');
    const completedCard = document.querySelector('.stat-number.completed');
    
    if (totalCard) totalCard.textContent = stats.total;
    if (scheduledCard) scheduledCard.textContent = stats.scheduled;
    if (inProgressCard) inProgressCard.textContent = stats.inProgress;
    if (completedCard) completedCard.textContent = stats.completed;
}

function createCampaignItem(campaign) {
    const item = document.createElement('div');
    item.className = 'campaign-item';
    
    // 캠페인 타입별 한글 변환
    const getKoreanCampaignType = (type) => {
        const types = {
            'product': '제품형',
            'delivery': '유입형'
        };
        return types[type] || type;
    };
    
    // 플랫폼별 한글 변환
    const getKoreanPlatform = (platform) => {
        const platforms = {
            'coupang': '쿠팡',
            'naver': '네이버',
            'amazon': '아마존'
        };
        return platforms[platform] || platform;
    };
    
    // 미션별 플랫폼 + 서비스명 조합 변환
    const getServiceTag = (platform, mission) => {
        const platformKr = getKoreanPlatform(platform);
        let serviceTag = '';
        
        switch(mission) {
            case 'rocket-review':
                serviceTag = `${platformKr}구매평`;
                break;
            case 'rocket-premium-photo':
                serviceTag = `${platformKr}포토구매평`;
                break;
            case 'fake-purchase':
                serviceTag = `${platformKr}가구매평`;
                break;
            default:
                serviceTag = `${platformKr}구매평`;
        }
        
        return serviceTag;
    };
    
    // 상태별 한글 및 색상 변환
    const getStatusInfo = (status) => {
        const statuses = {
            'payment_pending': { text: '결제대기', color: '#e74c3c' },
            'pending': { text: '승인대기', color: '#f39c12' },
            'approved': { text: '승인완료', color: '#27ae60' },
            'in_progress': { text: '진행중', color: '#3498db' },
            'completed': { text: '완료', color: '#95a5a6' }
        };
        return statuses[status] || { text: status, color: '#666' };
    };
    
    const statusInfo = getStatusInfo(campaign.status);
    const platformKr = getKoreanPlatform(campaign.platform);
    const campaignTypeKr = getKoreanCampaignType(campaign.campaignType);
    const serviceTagKr = getServiceTag(campaign.platform, campaign.mission);
    
    item.innerHTML = `
        <div class="campaign-image">
            ${campaign.mainImage ? 
                `<img src="${campaign.mainImage.src}" alt="제품 이미지" style="width: 60px; height: 60px; object-fit: cover; border-radius: 4px;">` : 
                '<div style="width: 60px; height: 60px; background: #f5f5f5; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 12px; color: #999;">이미지</div>'
            }
        </div>
        <div class="campaign-info">
            <h3>${campaign.brandName} ${campaign.productTitle}</h3>
            <div class="campaign-id">CU${campaign.id}</div>
            <div class="campaign-tags">
                <span class="tag">${platformKr}</span>
                <span class="tag">${campaignTypeKr}</span>
                <span class="tag">${serviceTagKr}</span>
            </div>
        </div>
        <div class="campaign-status" style="color: ${statusInfo.color};">
            ${statusInfo.text}
        </div>
        <div class="campaign-status">0/${campaign.quantity}</div>
        <div class="campaign-status">${formatDateRange(campaign.startDate, campaign.endDate)}</div>
        <div class="campaign-actions">
            ${campaign.status === 'payment_pending' ? 
                `<button class="action-btn payment" onclick="processPayment('${campaign.id}')">결제하기</button>
                 <span class="payment-amount">${campaign.totalCost?.toLocaleString() || '0'}원</span>` :
                `<button class="action-btn" onclick="viewCampaignDetails('${campaign.id}')">상세보기</button>
                 <button class="action-btn secondary" onclick="manageCampaign('${campaign.id}')">관리</button>`
            }
        </div>
    `;
    
    return item;
}

function formatDateRange(startDate, endDate) {
    if (!startDate || !endDate) return '날짜 미설정';
    
    const start = new Date(startDate).toLocaleDateString('ko-KR', {
        year: 'numeric', month: 'numeric', day: 'numeric'
    });
    const end = new Date(endDate).toLocaleDateString('ko-KR', {
        year: 'numeric', month: 'numeric', day: 'numeric'
    });
    
    return `${start} ~ ${end}`;
}

function viewCampaignDetails(campaignId) {
    const campaigns = JSON.parse(localStorage.getItem('troyCampaigns') || '[]');
    const campaign = campaigns.find(c => c.id == campaignId);
    
    if (campaign) {
        alert(`캠페인 상세 정보:\n\n제품: ${campaign.productTitle}\n브랜드: ${campaign.brandName}\n수량: ${campaign.quantity}개\n견적: ₩${campaign.estimate?.totalAmount?.toLocaleString() || '0'}`);
    }
}

function manageCampaign(campaignId) {
    alert(`캠페인 ${campaignId} 관리 기능은 준비 중입니다.`);
}

// 결제 처리 함수
function processPayment(campaignId) {
    const campaigns = JSON.parse(localStorage.getItem('troyCampaigns') || '[]');
    const campaignIndex = campaigns.findIndex(c => c.id == campaignId);
    
    if (campaignIndex !== -1) {
        const campaign = campaigns[campaignIndex];
        const totalCost = campaign.totalCost || 0;
        
        if (confirm(`결제를 진행하시겠습니까?\n\n캠페인: ${campaign.productTitle}\n금액: ${totalCost.toLocaleString()}원`)) {
            // 결제 완료 후 상태 변경
            campaigns[campaignIndex].status = 'pending'; // 승인대기 상태로 변경
            campaigns[campaignIndex].paidAt = new Date().toISOString();
            
            localStorage.setItem('troyCampaigns', JSON.stringify(campaigns));
            
            alert('결제가 완료되었습니다!\n캠페인이 승인대기 상태로 변경되었습니다.');
            
            // 페이지 새로고침하여 상태 업데이트 반영
            location.reload();
        }
    } else {
        alert('캠페인을 찾을 수 없습니다.');
    }
}

// 테스트용 캠페인 데이터 생성 (비활성화)
function createTestCampaign() {
    // 테스트 데이터 생성 비활성화 - 실제 간편등록 데이터만 사용
    return;
    
    const testCampaign = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        productUrl: 'https://www.coupang.com/vp/products/test',
        productTitle: '퀵드라이 남자팬티 기능성 항균 남성드로즈 고탄력 사각팬티',
        productPrice: '15,800',
        brandName: '버드하모니',
        productCategory: '패션의류/잡화>남성패션>속옷/잠옷>팬티',
        mainImage: {
            src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSIjZjVmNWY1Ii8+Cjx0ZXh0IHg9IjMwIiB5PSIzNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEwIiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7snbTrr7jspIw8L3RleHQ+Cjwvc3ZnPgo=',
            name: 'test-image',
            type: 'image'
        },
        campaignType: 'product',
        platform: 'coupang',
        mission: 'rocket-review',
        quantity: '150',
        startDate: '2024-09-01',
        endDate: '2024-09-30',
        keywords: '남자팬티, 기능성, 항균',
        hashtagKeywords: '#남자팬티 #기능성 #항균',
        selectedOptions: {
            reviewScript: 'provide',
            slotAdded: true,
            taxInvoice: false
        },
        estimate: {
            totalAmount: 1880000,
            productCost: 1580000,
            campaignCost: 300000,
            photoCost: 0,
            slotCost: 0,
            taxIncluded: false
        },
        status: 'pending',
        requirements: '테스트 캠페인입니다.'
    };
    
    const campaigns = [testCampaign];
    localStorage.setItem('troyCampaigns', JSON.stringify(campaigns));
    console.log('테스트 캠페인 데이터 생성됨:', testCampaign);
}

// 이벤트 리스너
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM 로드 완료');
    
    try {
        // 테스트용 캠페인 데이터 생성 (개발 단계에서만)
        console.log('테스트 캠페인 생성 시작');
        createTestCampaign();
        
        // 저장된 캠페인 로드
        console.log('캠페인 로드 시작');
        loadCampaigns();
        console.log('캠페인 로드 완료');
    } catch (error) {
        console.error('에러 발생:', error);
    }
    
    // 로그아웃 기능
    const logoutBtn = document.querySelector('.logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('로그아웃하시겠습니까?')) {
                window.location.href = 'index.html';
            }
        });
    }

    // 메뉴 아이템 클릭 이벤트
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('click', function() {
            document.querySelectorAll('.menu-item').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // 액션 버튼 클릭 이벤트
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            alert('이 기능은 준비 중입니다.');
        });
    });

    // 채팅 상담 버튼
    document.querySelector('.chat-button').addEventListener('click', function() {
        alert('채팅 상담 기능은 준비 중입니다.');
    });
});

// 간편등록 모달 관련 함수들
function showQuickRegisterModal() {
    const modal = document.getElementById('quickRegisterModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function hideQuickRegisterModal() {
    const modal = document.getElementById('quickRegisterModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // 폼 초기화
    const form = modal.querySelector('.quick-register-form');
    form.reset();
    
    // 이미지 미리보기 초기화
    const imagePreview = document.getElementById('imagePreview');
    if (imagePreview) {
        imagePreview.innerHTML = `
            <div class="upload-placeholder">
                <span class="upload-icon">+</span>
                <span class="upload-text">이미지 추가하기</span>
            </div>
        `;
    }
    
    // 가격 계산 초기화
    document.getElementById('commissionCost').textContent = '0원';
    document.getElementById('productCost').textContent = '0원';
    document.getElementById('totalCost').textContent = '0원';
}

// 모달 외부 클릭 시 닫기
window.addEventListener('click', function(event) {
    const modal = document.getElementById('quickRegisterModal');
    if (event.target === modal) {
        hideQuickRegisterModal();
    }
});

// 가격 계산 함수
function calculatePrice() {
    const productPrice = parseFloat(document.getElementById('productPrice').value) || 0;
    const recruitCount = parseInt(document.getElementById('recruitCount').value) || 0;
    const campaignType = document.getElementById('campaignType').value;
    
    let commissionPerPerson = 0;
    
    // 캠페인 유형별 수수료 설정
    switch(campaignType) {
        case 'review':
            commissionPerPerson = 3000; // 구매평 1명당 3,000원
            break;
        case 'experience':
            commissionPerPerson = 5000; // 체험단 1명당 5,000원
            break;
        case 'content':
            commissionPerPerson = 10000; // 콘텐츠 제작 1명당 10,000원
            break;
        default:
            commissionPerPerson = 3000;
    }
    
    const commissionCost = commissionPerPerson * recruitCount;
    const productCost = productPrice * recruitCount;
    const totalCost = commissionCost + productCost;
    
    // 화면에 업데이트
    document.getElementById('commissionCost').textContent = commissionCost.toLocaleString() + '원';
    document.getElementById('productCost').textContent = productCost.toLocaleString() + '원';
    document.getElementById('totalCost').textContent = totalCost.toLocaleString() + '원';
}

// 이미지 업로드 처리 함수
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // 파일 크기 체크 (5MB 제한)
    if (file.size > 5 * 1024 * 1024) {
        alert('이미지 파일 크기는 5MB 이하여야 합니다.');
        return;
    }
    
    // 파일 타입 체크
    if (!file.type.startsWith('image/')) {
        alert('이미지 파일만 업로드 가능합니다.');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const imagePreview = document.getElementById('imagePreview');
        imagePreview.innerHTML = `<img src="${e.target.result}" alt="제품 이미지">`;
    };
    reader.readAsDataURL(file);
}

// 간편등록 폼 제출 처리
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.quick-register-form');
    if (form) {
        // 날짜 필드 기본값 설정 (오늘부터 30일 후)
        const today = new Date();
        const endDate = new Date(today);
        endDate.setDate(today.getDate() + 30);
        
        const startDateInput = document.getElementById('startDate');
        const endDateInput = document.getElementById('endDate');
        
        if (startDateInput && endDateInput) {
            startDateInput.value = today.toISOString().split('T')[0];
            endDateInput.value = endDate.toISOString().split('T')[0];
        }
        
        // 실시간 가격 계산 이벤트 리스너 추가
        const productPriceInput = document.getElementById('productPrice');
        const recruitCountInput = document.getElementById('recruitCount');
        const campaignTypeSelect = document.getElementById('campaignType');
        
        if (productPriceInput && recruitCountInput && campaignTypeSelect) {
            productPriceInput.addEventListener('input', calculatePrice);
            recruitCountInput.addEventListener('input', calculatePrice);
            campaignTypeSelect.addEventListener('change', calculatePrice);
        }
        
        // 이미지 업로드 이벤트 리스너
        const imageInput = document.getElementById('productImage');
        if (imageInput) {
            imageInput.addEventListener('change', handleImageUpload);
        }
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 폼 데이터 수집
            const formData = new FormData(form);
            
            // 총 비용 계산
            const productPrice = parseFloat(formData.get('productPrice')) || 0;
            const recruitCount = parseInt(formData.get('recruitCount')) || 0;
            const campaignType = formData.get('campaignType');
            
            let commissionPerPerson = 3000;
            if (campaignType === 'experience') commissionPerPerson = 5000;
            else if (campaignType === 'content') commissionPerPerson = 10000;
            
            const totalCost = (productPrice + commissionPerPerson) * recruitCount;
            
            // 업로드된 이미지 데이터 가져오기
            const imagePreview = document.getElementById('imagePreview');
            const uploadedImage = imagePreview.querySelector('img');
            let mainImage = null;
            
            if (uploadedImage) {
                mainImage = {
                    src: uploadedImage.src,
                    name: formData.get('productImage') ? formData.get('productImage').name : 'uploaded-image',
                    type: 'image'
                };
            }
            
            const campaignData = {
                id: Date.now(),
                productName: formData.get('productName'),
                productTitle: formData.get('productName'),
                brandName: '간편등록',
                platform: formData.get('platform'),
                campaignType: formData.get('campaignType'),
                mission: campaignType === 'review' ? 'rocket-review' : 'other',
                quantity: formData.get('recruitCount'),
                productPrice: formData.get('productPrice'),
                recruitCount: formData.get('recruitCount'),
                totalCost: totalCost,
                mainImage: mainImage, // 업로드된 이미지 데이터 포함
                createdAt: new Date().toISOString(),
                status: 'payment_pending', // 결제대기 상태
                startDate: formData.get('startDate'),
                endDate: formData.get('endDate')
            };
            
            // 로컬스토리지에 저장 (실제로는 서버로 전송)
            const existingCampaigns = JSON.parse(localStorage.getItem('troyCampaigns') || '[]');
            existingCampaigns.push(campaignData);
            localStorage.setItem('troyCampaigns', JSON.stringify(existingCampaigns));
            
            // 성공 메시지
            alert('간편 캠페인 등록이 완료되었습니다!');
            
            // 모달 닫기 및 페이지 새로고침
            hideQuickRegisterModal();
            location.reload();
        });
    }
});
