@echo off
start "Brain" ollama serve
timeout /t 5
cd /d %~dp0
node worker.js
pause