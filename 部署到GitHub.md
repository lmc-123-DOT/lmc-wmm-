# 部署到 GitHub Pages

本地仓库已经建好并提交完毕，只差推上去 + 开 Pages。

---

## 第 1 步：建仓库

1. 打开 https://github.com/new
2. **Repository name** 填一个名字，建议：
   - `portfolio` → 网址是 `https://你的用户名.github.io/portfolio/`
   - 或者 `你的用户名.github.io` → 网址直接是 `https://你的用户名.github.io/`
3. **Public**（必须公开，免费版才能用 Pages）
4. **不要**勾 "Add a README"（本地已经有文件了）
5. 点 **Create repository**

---

## 第 2 步：推上去

在 `D:\大肥鱼\个人作品集-2026\个人作品集` 里打开终端（右键 → Git Bash Here，或者在 VS Code 里开终端），执行：

```bash
git remote add origin https://github.com/你的用户名/仓库名.git
git branch -M main
git push -u origin main
```

第一次推送会弹登录窗口：

- 选 **Sign in with your browser**（浏览器登录）最省事
- 或者用 **Personal Access Token**（Settings → Developer settings → Tokens → 生成一个带 `repo` 权限的）

⚠️ 105 MB 上传，网络慢的话要等几分钟，别断。

---

## 第 3 步：开 Pages

1. 进仓库 → **Settings** → 左边 **Pages**
2. **Source** 选 `Deploy from a branch`
3. **Branch** 选 `main`，目录选 `/ (root)`
4. 点 **Save**
5. 等 1~2 分钟，页面上方会出现网址

---

## 第 4 步：验证

访问：

```
https://你的用户名.github.io/仓库名/
```

能看到作品集首页就成功了。

---

## 常见问题

| 现象 | 原因 |
|---|---|
| 404 | Pages 没开，或者选了错的分支/目录 |
| 样式全丢 | 路径大小写不对（Linux 服务器区分大小写，Windows 不区分） |
| 中文文件名变乱码 | 正常，浏览器会自动编码，能打开就行 |
| 打开很慢 | 国内访问 github.io 不稳定，挂代理或者换 Cloudflare Pages |
| 图片不显示 | 检查是不是用了绝对路径 `/assets/...`，应该用相对路径 |

---

## 部署成功之后

拿到网址，我们就可以往 NFC 标签里写 NDEF 了：

```
卡里存：https://你的用户名.github.io/portfolio/
手机贴一下 → 自动打开作品集
```

需要 **NTAG213/215 标签**（几块钱一张），MIFARE Classic 卡不行。
