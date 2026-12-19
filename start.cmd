@echo off
setlocal
cd /d "%~dp0"
where git >nul 2>nul || goto missing
where npm.cmd >nul 2>nul || goto missing
if not exist "telran-backend\package.json" (
  echo Downloading the course backend...
  git clone https://github.com/Ray3en/telran-backend.git telran-backend
  if errorlevel 1 goto failed
)
if not exist "node_modules\.bin\vite.cmd" (
  echo Installing shop dependencies...
  call npm.cmd install
  if errorlevel 1 goto failed
)
pushd telran-backend
if not exist "node_modules" (
  echo Installing backend dependencies...
  call npm.cmd install
  if errorlevel 1 goto failed
)
popd
echo Open the Local URL printed below. Keep this terminal open.
call npm.cmd run dev
if errorlevel 1 goto failed
exit /b 0

:missing
echo Install Git and Node.js with npm, then restart this script.
pause
exit /b 1

:failed
echo Setup failed. Check the message above and see README.md for manual setup.
pause
exit /b 1
