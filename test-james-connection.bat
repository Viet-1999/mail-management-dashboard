@echo off
echo Testing James WebAdmin Connection...

REM Test if James WebAdmin is accessible
echo Checking http://localhost:8000/healthcheck...

powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost:8000/healthcheck' -TimeoutSec 10; Write-Host 'SUCCESS: James WebAdmin is running!' -ForegroundColor Green; Write-Host 'Response:' $response.Content } catch { Write-Host 'ERROR: Cannot connect to James WebAdmin' -ForegroundColor Red; Write-Host 'Make sure James server is running on port 8000' -ForegroundColor Yellow }"

echo.
echo If you see SUCCESS, your dashboard should work!
echo If you see ERROR, please start James server first.
echo.
pause
