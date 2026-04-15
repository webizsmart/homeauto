@echo off
chcp 65001 >nul
echo ============================================================
echo   GitHub 계정(webizsmart) 연동 및 일괄 업로드를 시작합니다!
echo ============================================================
echo.
echo [1단계] GitHub 계정 로그인이 필요합니다.
echo 프롬프트가 나타나면 아래와 같이 선택해 주세요:
echo - What account do you want to log into? =^> GitHub.com
echo - Preferred protocol? =^> HTTPS
echo - Authenticate Git with your GitHub credentials? =^> Y
echo - How would you like to authenticate? =^> Login with a web browser
echo.

"C:\Program Files\GitHub CLI\gh.exe" auth login

echo.
echo ============================================================
echo [2단계] 인증이 완료되었습니다. 
echo 깃허브에 'homeauto' 저장소를 자동으로 생성하고 코드를 업로드합니다...
echo ============================================================
echo.

"C:\Program Files\GitHub CLI\gh.exe" repo create homeauto --public --push --source=.

echo.
echo ============================================================
echo 업로드가 모두 완료되었습니다! 
echo 깃허브 사이트(github.com/webizsmart/homeauto)에서 확인해 주세요.
echo ============================================================
pause
