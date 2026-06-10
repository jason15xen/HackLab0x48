@echo off
cd /d "%~dp0"
set PATH=C:\nvm4w\nodejs;%PATH%
npm.cmd run dev
