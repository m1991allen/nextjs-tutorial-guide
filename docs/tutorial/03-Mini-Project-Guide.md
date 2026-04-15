# 第 3 章：簡易筆記系統 (Mini-Project) 實戰全記錄

這份文件將帶你從零開始，在我們這個全新的 Next.js 專案中一步一步建立出一個「簡易筆記系統」。
在這裡我們會實際運用到前兩章學過的所有概念，並且完整記錄我們是如何建立這些檔案與功能的！

---

## 專案目標與流程

我們要建立三個主要部分：
1. **共用佈局 (Layout)**：讓筆記系統有自己專屬的標題列。
2. **筆記列表頁 (List Page)**：負責列出所有的筆記。這頁會是一個 Server Component，並且會模擬從資料庫抓取資料。
3. **單一筆記詳細頁 (Detail Page)**：示範動態路由（如果點擊筆記「1」，網址變成 `/tutorial-project/1`，並且抓取 id = 1 的內容）。
4. **筆記卡片元件 (Component)**：負責顯示單筆資料的卡片樣式。

---

## Step 1：建立專屬的 Layout (版面配置)
📝 **建立位置：** `app/tutorial-project/layout.tsx`

Next.js 的路由規則是：只要在資料夾裡放 `layout.tsx`，該資料夾下的所有頁面都會套用這個版面。

我們將在這裡面寫入簡單的 HTML 結構，然後預留一個 `{children}` 來放真正的頁面內容。
```tsx
export default function TutorialLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <header style={{ borderBottom: '1px solid #ccc', paddingBottom: '10px', marginBottom: '20px' }}>
        <h1 style={{ color: '#0070f3' }}>我的 Next.js 簡易筆記</h1>
        <p>一個示範 Server Components 與 Routing 的迷你專案！</p>
      </header>
      <main>
        {children} {/* 這裡就是底下頁面的內容 */}
      </main>
    </div>
  );
}
```

---

## Step 2：建立筆記列表首頁
📝 **建立位置：** `app/tutorial-project/page.tsx`

這頁就是我們訪問 `/tutorial-project` 的首頁。
我們要把它變成一個 **Async Component**，因為我們要讓它在 Server 端「模擬」撈取資料庫的資料。

```tsx
import NoteCard from './components/NoteCard';

// 模擬一個非同步的 fetch 撈取資料 API
async function fetchNotes() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: '1', title: '學習 Next.js App Router', summary: '這是最新且最強大的架構...' },
        { id: '2', title: 'React Server Components', summary: '預設所有元件都在 Server 渲染，可以更靈活調用資料...' },
        { id: '3', title: '打遊戲', summary: '週末放假要玩什麼遊戲比較好...' },
      ]);
    }, 1000); // 模擬等待 1 秒
  });
}

// 注意！我們直接把宣告變成 async
export default async function NoteListPage() {
  const notes = await fetchNotes() as any[];

  return (
    <div>
      <h2>筆記列表</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '15px' }}>
        {notes.map((note) => (
          <NoteCard key={note.id} id={note.id} title={note.title} summary={note.summary} />
        ))}
      </div>
    </div>
  );
}
```

---

## Step 3：建立可重用的卡片 Component
📝 **建立位置：** `app/tutorial-project/components/NoteCard.tsx`

我們需要一個可以被重複使用的卡片元件。這個元件裡面會使用到 Next.js 內建的 `<Link>` 元件，它可以用來做頁面間的跳轉（而不會重新戴入整頁，速度超級快！）。

```tsx
import Link from 'next.js/link';

export default function NoteCard({ id, title, summary }: { id: string; title: string; summary: string }) {
  return (
    <Link 
      href={`/tutorial-project/${id}`} 
      style={{ textDecoration: 'none', color: 'inherit' }}
    >
      <div style={{ 
        border: '1px solid #eaeaea', 
        borderRadius: '10px', 
        padding: '20px',
        transition: 'box-shadow 0.2s ease-in-out',
        cursor: 'pointer'
      }}
      >
        <h3 style={{ margin: '0 0 10px 0', fontSize: '1.25rem' }}>{title} ➡️</h3>
        <p style={{ margin: 0, color: '#666' }}>{summary}</p>
      </div>
    </Link>
  );
}
```

---

## Step 4：建立動態路由的內容詳細頁面
📝 **建立位置：** `app/tutorial-project/[id]/page.tsx`

這就是 Next.js 最厲害的**動態路由 (Dynamic Routes)**！
不管你點擊的是 `/tutorial-project/1` 還是 `/tutorial-project/2`，它都會將最後的數字或字串捕捉成為參數 `params.id`。

在最新版的 Next.js (Version 15+ 或是 App Router 最新規範) 中，**`params` 是一個 Promise**！所以在取得它的內容前，你必須先 `await` 它。

```tsx
import Link from 'next/link';

// 同樣，我們用 async 來撈資料
export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  // 核心！必須 await params
  const resolvedParams = await params;
  const id = resolvedParams.id;

  return (
    <div style={{ border: '2px dashed #0070f3', padding: '30px', borderRadius: '10px' }}>
      <Link href="/tutorial-project" style={{ color: '#0070f3', textDecoration: 'underline' }}>
        ⬅️ 返回列表
      </Link>
      <h2 style={{ marginTop: '20px' }}>您目前正在閱讀第 {id} 號筆記</h2>
      <p style={{ lineHeight: '1.6' }}>
        （這是一段自動生成的假資料詳細內容，因為我們知道您點擊的路由 id 為 {id}）...
        在實際的應用中，您會在這裡再次發送資料庫請求 <code>await db.query('SELECT * FROM notes WHERE id = ?', [id])</code> 來拿到這篇筆記完整的內文！
      </p>
    </div>
  );
}
```

---

## 結語 🎉
完成這些步驟後，您就可以在終端機內啟動專案：
```bash
npm run dev
```
打開瀏覽器拜訪 `http://localhost:3000/tutorial-project`。

您會看到筆記清單，以及能夠點擊清單項目並看到順暢的頁面切換。您成功運用了：
1. **Server Components**：`page.tsx` 中我們不用 `useEffect` 直接拿資料。
2. **Layouts**：這個資料夾下共用的佈局。
3. **Dynamic Routes**：用 `[id]` 來當作資料夾捕捉無數個子網址頁面。

現在，這所有的程式碼我都會幫您產出到您的專案 `app/tutorial-project/` 目錄下了！去看看吧！
