@echo off
echo 챗봇 테스트 페이지를 여는 중...
start chrome "file://%~dp0chatbot-test.html"
if %errorlevel% neq 0 (
    start firefox "file://%~dp0chatbot-test.html"
)
if %errorlevel% neq 0 (
    start msedge "file://%~dp0chatbot-test.html"
)
if %errorlevel% neq 0 (
    start "" "file://%~dp0chatbot-test.html"
)
pause