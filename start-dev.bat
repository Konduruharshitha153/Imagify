@echo off
echo ========================================================
echo   Launching Imagify - Full Stack AI Image Studio
echo ========================================================
echo.
echo [1/2] Launching Express.js API Server on port 5000...
start "Imagify Backend (Port 5000)" cmd /k "cd server && npm run dev"

echo [2/2] Launching React.js Frontend on port 5173...
start "Imagify Frontend (Port 5173)" cmd /k "cd client && npm run dev"

echo.
echo ========================================================
echo   Servers are spinning up!
echo   Frontend: http://localhost:5173
echo   Backend:  http://localhost:5000/api/health
echo ========================================================
