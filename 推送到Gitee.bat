@echo off
chcp 936 >nul
title 推送到 Gitee
cd /d "%~dp0"
echo.
echo   ============================================
echo    推送到 Gitee：gitee.com/lmc-wmm/portfolio
echo   ============================================
echo.
echo   第一次会让你输账号密码：
echo     用户名 = Gitee 的登录名（不是邮箱）
echo     密码   = Gitee 的登录密码
echo.
echo   输完会存下来，以后不用再输。
echo.
echo   文件 105 MB，上传要几分钟，别关窗口。
echo.
pause

git -c http.proxy= -c https.proxy= push -u gitee main

echo.
if errorlevel 1 (
    echo   [失败] 看看上面的报错
) else (
    echo   [成功] 代码上去了！去 Gitee 页面刷新看看
)
echo.
pause
