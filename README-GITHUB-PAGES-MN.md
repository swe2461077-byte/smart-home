# Smart Home Shop — GitHub Pages тохиргоо

## 1. Build хийх

PowerShell дээр төслийн үндсэн хавтас руу орж дараах командыг ажиллуул:

```powershell
npm install
npm run build:pages
```

Энэ команд `docs` хавтсыг шинэчилнэ. `docs/index.html`, `docs/assets` заавал үүссэн эсэхийг шалга.

## 2. GitHub Pages тохируулах

Repository: `swe2461077-byte/smart-home`

GitHub дээр `Settings` → `Pages` → `Build and deployment` хэсэгт:
- Source: `Deploy from a branch`
- Branch: `master`
- Folder: `/docs`
- `Save` дар.

Нийтлэх хаяг: `https://swe2461077-byte.github.io/smart-home/`

## 3. Өөрчлөлтөө push хийх

```powershell
git add .
git commit -m "Fix GitHub Pages deployment"
git push origin master
```

`src/App.jsx` дотор `HashRouter` ашигласан. Ингэснээр GitHub Pages дээр `/products` зэрэг замуудыг шууд нээхэд серверээс 404 авахгүй; URL нь `/#/products` хэлбэртэй болно.
