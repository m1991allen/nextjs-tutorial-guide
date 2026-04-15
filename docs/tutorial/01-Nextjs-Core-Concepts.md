# 第 1 章：Next.js (App Router) 核心觀念 深入淺出

歡迎來到 Next.js 首部曲！這份文件將帶你用最簡單的方式理解目前最新的 Next.js 架構。
Next.js 是一個建立在 React 之上的框架，它幫我們解決了很多原先在 React 裡需要自己花時間配置的問題（例如路由、SEO 最佳化、資料夾結構等）。

---

## 觀念一：為什麼要有 Next.js？
如果你只學過 React，你可能會記得：
1. **你需要自己裝 `react-router-dom` 來做頁面切換。**
2. **你需要自己想辦法處理 SEO。** 因為傳統 React 產生的網頁往往是一張白紙（空殼 HTML），然後才用 JavaScript 去畫出畫面 (CSR - Client Side Rendering)。這對搜尋引擎非常不友好。
3. **你需要自己配置 Webpack / Babel。**

**Next.js 的出現就是為了「開箱即用」！**
它讓你可以**「直接放檔案，就自動變網頁」**，並且自帶強大的**渲染機制**。

---

## 觀念二：App Router (全新架構)

Next.js 在第 13 版之後，推出了一個殺手級功能叫做 **App Router**。這是目前全網推薦的最新架構。

### 1. 什麼是目錄即路由？(File-based Routing)
以前在 React，你要自己寫一份很大包的路由設定檔。
在 Next.js 的 App Router 裡，**資料夾就是你的網址，`page.tsx` 就是這頁的畫面。**

例如你的專案結構長這樣：
```text
app/
 ├── page.tsx               <-- 網址： / (首頁)
 ├── about/
 │    └── page.tsx          <-- 網址： /about (關於我們)
 └── blog/
      └── [id]/             <-- 使用中括號 [] 代表它是「動態網址」
           └── page.tsx     <-- 網址： /blog/123 或 /blog/hello
```

### 2. Layout (共用版面)
如果你希望這網站的每一頁都有著共同的 NavBar (導覽列) 與 Footer (頁尾)，你不需要在每個 `page.tsx` 裡面一直重複匯入元件。
你只需要建立一個 `layout.tsx`：
- 被包含在同一個資料夾底下的所有頁面，都會自動被包進這個 `layout.tsx` 裡面。

---

## 觀念三：RSC (React Server Components) vs Client Components

這非常重要，請把這個觀念銘記在心！

在最新的 Next.js 中，**所有的元件「預設」都是在伺服器端執行的 (Server Components)。**

### 1. Server Components (伺服器元件) - **（預設）**
- **在哪裡執行？** 在 Server（後端）。
- **好處是什麼？** 
  - 第一手就可以連線資料庫撈資料，速度超快！
  - 打出來的已經是帶有完整內容的 HTML，SEO 滿分。
  - 你的 JavaScript bundle 會變小，因為客戶端不需要下載這包 JS。
- **限制是什麼？**
  - **不能**使用 React 的 Hooks（如 `useState`, `useEffect`）。
  - **不能**監聽使用者的瀏覽器事件（像是 onClick, onChange）。

### 2. Client Components (客戶端元件)
- **在哪裡執行？** 主要在 Client（使用者的瀏覽器）。
- **何時該用？** 當你需要「互動」的時候。
  - 需要點擊按鈕 (`onClick`)
  - 需要儲存狀態 (`useState`)
  - 需要用到瀏覽器的 API (`window`, `document`)
- **怎麼使用？** 
  非常簡單，只要在檔案的**最上方第一行**寫上：`"use client";` 即可。

### 📌 簡單的口訣：
**「只要不用發起互動，就讓它保持預設 (Server Component)；需要按鈕、狀態、輸入框時，再加上 `"use client";` 把它變成 Client Component。」**

---

## 觀念四：資料獲取 (Data Fetching)
以前 React 都是用 `useEffect` 發送 Request 來抓資料：
```tsx
// 舊時代的做法 (會先看到白畫面，再看到資料)
useEffect(() => {
  fetch('/api/data').then(res => res.json()).then(setData)
}, [])
```

在 Next.js Server Components 中，你可以**直接使用 `async / await`！**
沒聽錯，你可以直接把元件寫成 async function！

```tsx
// 新時代的做法：直接在元件裡面 async / await
export default async function Page() {
  // 直接發請求！這是在 Server 端立刻發生的。
  const res = await fetch('https://api.example.com/data');
  const data = await res.json();

  return (
    <div>
      <h1>從後端直接拿到的資料</h1>
      <p>{data.title}</p>
    </div>
  );
}
```

---

### 下一個步驟...
現在你已經掌握了最重要的三個精神：
1. **目錄就是路由**
2. **預設是 Server Component，互動要加 `"use client"`**
3. **在 Server Component 裡直接 `async / await` 拿資料**

接下來，請前往 `02-Quizzes-and-Exercises.md` 進行觀念測驗與小練習！
