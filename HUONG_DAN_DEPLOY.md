# Hướng Dẫn Deploy Website Lên GitHub Pages

## Bước 1: Chuẩn Bị

### 1.1. Tạo Repository Trên GitHub
1. Truy cập [GitHub](https://github.com) và đăng nhập
2. Click nút **New** để tạo repository mới
3. Đặt tên repository (ví dụ: `ha-giang-travel`)
4. Chọn **Public** (bắt buộc để dùng GitHub Pages miễn phí)
5. **KHÔNG** chọn "Add a README file"
6. Click **Create repository**

### 1.2. Cài Đặt Git (Nếu Chưa Có)
- **Windows**: Tải từ [git-scm.com](https://git-scm.com/)
- **Mac**: Đã có sẵn hoặc cài qua Homebrew: `brew install git`
- **Linux**: `sudo apt install git`

## Bước 2: Cấu Hình Vite Cho GitHub Pages

### 2.1. Mở File `vite.config.js`
Thêm dòng `base` vào config:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/ha-giang-travel/',  // Thay 'ha-giang-travel' bằng tên repository của bạn
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

**LƯU Ý**: Thay `ha-giang-travel` bằng tên repository bạn đã tạo ở Bước 1.1

### 2.2. Build Lại Project
Mở Terminal/Command Prompt trong thư mục project và chạy:

```bash
pnpm run build
```

## Bước 3: Deploy Lên GitHub

### 3.1. Khởi Tạo Git Repository
Mở Terminal/Command Prompt trong thư mục project:

```bash
git init
git add -A
git commit -m "Initial commit - Ha Giang Travel Website"
```

### 3.2. Kết Nối Với GitHub Repository
Thay `YOUR_USERNAME` và `YOUR_REPO_NAME` bằng thông tin của bạn:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

**Ví dụ**: 
```bash
git remote add origin https://github.com/daitrang/ha-giang-travel.git
```

### 3.3. Cài Đặt gh-pages Package
```bash
pnpm install -D gh-pages
```

### 3.4. Thêm Scripts Vào package.json
Mở file `package.json` và thêm 2 dòng sau vào phần `"scripts"`:

```json
{
  "scripts": {
    "dev": "vite --host",
    "build": "vite build",
    "preview": "vite preview",
    "predeploy": "pnpm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### 3.5. Deploy
Chạy lệnh:

```bash
pnpm run deploy
```

## Bước 4: Kích Hoạt GitHub Pages

1. Truy cập repository trên GitHub
2. Click tab **Settings**
3. Ở menu bên trái, click **Pages**
4. Trong phần **Source**, chọn branch `gh-pages`
5. Click **Save**

## Bước 5: Truy Cập Website

Sau khoảng 1-2 phút, website sẽ có sẵn tại:

```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

**Ví dụ**: `https://daitrang.github.io/ha-giang-travel/`

## Cập Nhật Website Sau Này

Khi bạn muốn cập nhật nội dung website:

1. Chỉnh sửa code
2. Chạy lại lệnh deploy:
```bash
pnpm run deploy
```

## Xử Lý Lỗi Thường Gặp

### Lỗi 1: "Failed to load resource: 404"
- **Nguyên nhân**: Chưa cấu hình `base` trong `vite.config.js`
- **Giải pháp**: Xem lại Bước 2.1

### Lỗi 2: "Permission denied (publickey)"
- **Nguyên nhân**: Chưa cấu hình SSH key với GitHub
- **Giải pháp**: Sử dụng HTTPS thay vì SSH, hoặc cấu hình SSH key theo [hướng dẫn của GitHub](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)

### Lỗi 3: "gh-pages not found"
- **Nguyên nhân**: Chưa cài đặt package gh-pages
- **Giải pháp**: Chạy `pnpm install -D gh-pages`

## Tải File Excel

File Excel đã được đặt trong thư mục `public/` nên sẽ tự động được deploy cùng website. Người dùng có thể tải xuống bằng cách click nút "Khôi phục dữ liệu ban đầu" trên website.

## Lưu Ý Quan Trọng

1. **Repository phải là Public** để dùng GitHub Pages miễn phí
2. **Tên repository** trong `vite.config.js` phải khớp với tên repository trên GitHub
3. Mỗi lần cập nhật code, nhớ chạy `pnpm run deploy` để cập nhật website
4. Website có thể mất 1-2 phút để cập nhật sau khi deploy

## Hỗ Trợ

Nếu gặp vấn đề, bạn có thể:
- Kiểm tra [GitHub Pages Documentation](https://docs.github.com/en/pages)
- Kiểm tra [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)

