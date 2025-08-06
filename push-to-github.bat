@echo off
echo ========================================
echo 推送项目到GitHub
echo ========================================
echo.
echo 请确保您已经在GitHub上创建了仓库！
echo.
set /p REPO_URL="请输入您的GitHub仓库地址 (例如: https://github.com/username/repo.git): "

echo.
echo 添加远程仓库...
git remote add origin %REPO_URL%

echo.
echo 推送代码到GitHub...
git branch -M main
git push -u origin main

echo.
echo ========================================
echo 推送完成！
echo 您现在可以访问GitHub查看您的仓库
echo 接下来可以在Vercel中导入这个仓库进行部署
echo ========================================
pause 