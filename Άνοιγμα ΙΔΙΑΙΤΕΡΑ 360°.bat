@echo off
chcp 65001 >nul
title ΙΔΙΑΙΤΕΡΑ 360°
rem Ξεκινά τον τοπικό server (PWA/offline) και ανοίγει τον browser.
start "ΙΔΙΑΙΤΕΡΑ 360° server" /min powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
rem Μικρή αναμονή να σηκωθεί ο server
timeout /t 2 /nobreak >nul
start "" "http://localhost:8151/index.html"
exit
