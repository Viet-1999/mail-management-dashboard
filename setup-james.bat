@echo off
echo Setting up Apache James Server...

REM Create james directory
if not exist "james-server" mkdir james-server
cd james-server

echo Downloading Apache James...
REM Download James (you'll need to manually download from https://james.apache.org/download.cgi)
echo Please download Apache James from: https://james.apache.org/download.cgi
echo Extract the downloaded file to this directory and rename the folder to 'james'

pause

REM Check if james directory exists
if not exist "james" (
    echo James directory not found. Please extract the downloaded James archive here.
    pause
    exit /b 1
)

cd james

echo Starting James Server...
echo This will start James with WebAdmin on port 8000
echo You can access the WebAdmin at: http://localhost:8000

REM Start James server
bin\james.bat start

echo.
echo James Server is starting...
echo Check logs\wrapper.log for startup status
echo.
echo Once started, you can:
echo 1. Access WebAdmin at http://localhost:8000
echo 2. Create domains: bin\james-cli.bat adddomain example.com
echo 3. Create users: bin\james-cli.bat adduser user@example.com password
echo.
echo Press any key to continue...
pause
