@echo off
cd /d "%~dp0"
if exist "backend\.venv\Scripts\python.exe" (
  "backend\.venv\Scripts\python.exe" tools\dev.py
) else (
  python --version >nul 2>&1
  if errorlevel 1 (
    py -3 tools\dev.py
  ) else (
    python tools\dev.py
  )
)
if errorlevel 1 pause
