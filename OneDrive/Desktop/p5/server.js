const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 8080;

// 미들웨어
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 정적 파일 서빙
app.use(express.static(path.join(__dirname)));

// 메인 페이지
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 로그인 페이지
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'troy-login.html'));
});

// 광고주 대시보드
app.get('/advertiser-dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'admin-dashboard.html'));
});

// 파트너 대시보드  
app.get('/partner-dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'partner-dashboard.html'));
});

// 에이전시 대시보드
app.get('/agency-dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'agency-dashboard.html'));
});

// 고객 대시보드
app.get('/customer-dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'customer-dashboard.html'));
});

// 캠페인 생성
app.get('/campaign-create', (req, res) => {
    res.sendFile(path.join(__dirname, 'campaign-create.html'));
});

// 회원가입 선택
app.get('/register-select', (req, res) => {
    res.sendFile(path.join(__dirname, 'register-select.html'));
});

// 일반 회원가입
app.get('/register', (req, res) => {
    res.sendFile(path.join(__dirname, 'register.html'));
});

// 광고주 회원가입
app.get('/advertiser-signup', (req, res) => {
    res.sendFile(path.join(__dirname, 'advertiser-signup.html'));
});

// 파트너 등록
app.get('/partner-register', (req, res) => {
    res.sendFile(path.join(__dirname, 'partner-register.html'));
});

// 에이전시 등록
app.get('/agency-register', (req, res) => {
    res.sendFile(path.join(__dirname, 'agency-register.html'));
});

// 나의 정보
app.get('/my-info', (req, res) => {
    res.sendFile(path.join(__dirname, 'my-info.html'));
});

// 공지사항
app.get('/notice-board', (req, res) => {
    res.sendFile(path.join(__dirname, 'notice-board.html'));
});

// 서비스 소개
app.get('/service-info', (req, res) => {
    res.sendFile(path.join(__dirname, 'service-info.html'));
});

// SHIPGU 관련 라우트
app.get('/shipgu', (req, res) => {
    res.sendFile(path.join(__dirname, 'shipgu', 'index.html'));
});

app.get('/shipgu/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'shipgu', 'dashboard.html'));
});

// API 라우트 (추후 확장)
app.get('/api/status', (req, res) => {
    res.json({ 
        status: 'ok', 
        message: 'Troy Platform Server is running',
        timestamp: new Date().toISOString()
    });
});

// 404 처리
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, '404.html'));
});

// 서버 시작
app.listen(PORT, () => {
    console.log(`🚀 Troy Platform Server is running on http://localhost:${PORT}`);
    console.log(`📊 Admin Dashboard: http://localhost:${PORT}/advertiser-dashboard`);
    console.log(`🤝 Partner Dashboard: http://localhost:${PORT}/partner-dashboard`);
    console.log(`🏢 Agency Dashboard: http://localhost:${PORT}/agency-dashboard`);
    console.log(`👥 Customer Dashboard: http://localhost:${PORT}/customer-dashboard`);
    console.log(`🚢 SHIPGU Platform: http://localhost:${PORT}/shipgu`);
});