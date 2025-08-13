@echo off
setlocal ENABLEDELAYEDEXPANSION
pushd "%~dp0"

:: ===== Settings =====
set "PORT=3000"
set "NODE=.\node\node.exe"
set "NEXT=node_modules\next\dist\bin\next"

echo.
echo Tailor App — http://localhost:%PORT%
echo Starting server in this window...
echo.

:: Basic checks
if not exist "%NODE%" (
  echo ERROR: Node not found at %NODE%
  pause
  exit /b 1
)

if not exist "%NEXT%" (
  echo ERROR: Next not found at %NEXT%
  pause
  exit /b 1
)

if not exist ".next\BUILD_ID" (
  echo ERROR: No production build found
  pause
  exit /b 1
)

echo All checks passed. Starting server...
echo.

:: Start the server in background and open browser
echo Starting Next.js server...
start /B "next-server" "%NODE%" "%NEXT%" start -p %PORT%

:: Wait a moment for server to start, then open browser
echo Waiting for server to start...
timeout /t 4 /nobreak >nul

echo Opening browser...
start "" "http://localhost:%PORT%"

echo.
echo Server is running at http://localhost:%PORT%
echo Press Ctrl+C to stop the server, or just close this window.
echo.

:: Keep the window open so user can see server logs and stop it
pause

popd
endlocal