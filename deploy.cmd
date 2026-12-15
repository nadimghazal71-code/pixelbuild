@echo off
rem Copies the public files into deploy\public and uploads them to pixelbuild.ch (Cloudflare).
rem brand\ and preview\ are kept out of the website on purpose.
rem The Swiss page is the site root; the Lebanese page is lb\ (not linked from the Swiss page).
cd /d "%~dp0"
if exist deploy rmdir /s /q deploy
mkdir deploy\public
for %%f in (index.html legal.html 404.html content.js script.js dashboard.js wizard.js style.css home.css robots.txt sitemap.xml _headers) do copy /y %%f deploy\public\ >nul
xcopy /e /i /q assets deploy\public\assets >nul
xcopy /e /i /q projekte deploy\public\projekte >nul
for %%d in (lb sera demo mishmish) do xcopy /e /i /q %%d deploy\public\%%d >nul
copy /y wrangler.jsonc deploy\ >nul
cd deploy
call "%USERPROFILE%\Desktop\talabiyeh\node_modules\.bin\wrangler.cmd" deploy
