@echo off
git init
git add .
git commit -m "Initial commit - Netflix Clone"
git branch -M main
git remote add origin https://github.com/sagarhiremath-max/movies-.git
git push -u origin main
pause
