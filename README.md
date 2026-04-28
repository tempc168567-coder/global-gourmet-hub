# 🍽️ GlobalGourmetHub｜全球美食情報站

AI 驅動的全球美食新聞與食譜搜尋平台，結合 Gemini AI + Firebase。

## 功能特色

- 🌍 AI 生成全球美食新聞（美國、法國、英國、日本等）
- 🔍 智慧食譜搜尋與 AI 生成食譜
- 💬 留言與按讚互動功能（需 Firebase）
- 🔐 Google 帳號登入

## 本機開發

### 1. 安裝依賴
```bash
npm install
```

### 2. 設定環境變數
複製 `.env.example` 為 `.env.local` 並填入你的金鑰：
```bash
cp .env.example .env.local
```

### 3. 啟動開發伺服器
```bash
npm run dev
```

## 部署到 GitHub Pages

### 步驟一：設定 GitHub Secrets
前往 Repo → **Settings** → **Secrets and variables** → **Actions**，新增：

| 名稱 | 說明 |
|------|------|
| `VITE_GEMINI_API_KEY` | Gemini AI API Key |
| `VITE_FIREBASE_API_KEY` | Firebase API Key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Auth Domain |
| `VITE_FIREBASE_PROJECT_ID` | Firebase Project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase Storage Bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Messaging Sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase App ID |
| `VITE_FIREBASE_DATABASE_ID` | Firestore Database ID |

### 步驟二：啟用 GitHub Pages
前往 Repo → **Settings** → **Pages** → Source 選 **GitHub Actions**。

### 步驟三：設定 base 路徑（重要！）
編輯 `vite.config.ts`，將 `base` 改為你的 repo 名稱：
```ts
base: '/global-gourmet-hub/',
```

### 步驟四：推送即自動部署
```bash
git push origin main
```

## 技術架構
- **前端**：React 19 + TypeScript + Tailwind CSS v4
- **AI**：Google Gemini 2.0 Flash
- **後端**：Firebase Firestore + Firebase Auth
- **建置**：Vite 6
- **部署**：GitHub Pages + GitHub Actions
