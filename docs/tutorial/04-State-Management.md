# 第 4 章：狀態管理 (State Management) 完整指南

學完前三章之後，你已經知道：
- Server Component 不能用 `useState`，需要互動就加 `"use client"`。
- 資料可以直接在 Server Component 用 `async / await` 抓。

但實際開發時你一定會問：「**那狀態到底要放哪裡？要用 `useState`？Context？還是 Zustand？**」

這一章會告訴你：在 **Next.js 16 + React 19** 的世界裡，「狀態」其實有**四種**，每一種都有對應的處理方式。先弄懂分類，再決定要用什麼工具。

---

## 觀念一：先分清楚「四種狀態」

很多人卡在狀態管理，是因為把所有東西都當作同一種東西處理。實際上應該分成：

| 種類 | 例子 | 該放哪裡？ |
| --- | --- | --- |
| 1. **Server State**（伺服器狀態） | 資料庫的文章、使用者列表、商品庫存 | Server Component + `fetch`（用快取機制管理） |
| 2. **URL State**（網址狀態） | 篩選條件、分頁頁碼、搜尋關鍵字、目前打開的 Tab | `searchParams`（網址查詢字串） |
| 3. **Form State**（表單狀態） | 表單送出結果、驗證錯誤訊息、pending 中 | Server Actions + `useActionState` |
| 4. **Client State**（純前端互動狀態） | Modal 開關、Accordion 展開、滑鼠 hover、拖曳中 | `useState` / `useReducer` |

> 📌 **第一原則：盡量把狀態往上推，能用網址解決就不要用 `useState`，能放 Server 就不要放 Client。**
>
> 為什麼？因為 URL 可以被分享、可以被書籤、重新整理也不會消失；Server State 可以被快取共用，全部使用者都能受益。`useState` 是「最局部、最容易遺失」的狀態，留給真正不需要持久化的互動。

---

## 觀念二：Server State — 用快取，不要用 `useState`

很多人從 CRA / Vite 過來，習慣這樣寫：

```tsx
// ❌ 舊習慣：把伺服器資料塞進 useState
"use client";
import { useEffect, useState } from "react";

export default function NoteList() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    fetch("/api/notes").then((r) => r.json()).then(setNotes);
  }, []);

  return notes.map((n) => <p key={n.id}>{n.title}</p>);
}
```

**這在 Next.js 是反模式。** 你完全失去了 SSR、SEO、初始無白屏的好處，還多寫了 loading 狀態。

新時代的寫法：

```tsx
// ✅ Server Component 直接拿資料
export default async function NoteList() {
  const res = await fetch("https://api.example.com/notes");
  const notes = await res.json();

  return notes.map((n) => <p key={n.id}>{n.title}</p>);
}
```

那「狀態管理」去哪了？**Next.js 把它變成快取管理了。** 你不再「存」資料到狀態，而是告訴 Next.js「這個資料什麼時候該過期」：

```tsx
// 重新驗證：60 秒過期一次
await fetch(url, { next: { revalidate: 60 } });

// 改完資料後手動讓快取失效
import { revalidatePath, revalidateTag } from "next/cache";
revalidatePath("/notes");
```

> 💡 **重點：Server State 不用「同步」，它本來就在 Server。前端要做的只是「請 Next.js 重新抓一次」。**

---

## 觀念三：URL State — 你被低估的狀態管理大殺器

「目前打開哪個 Tab」、「搜尋關鍵字」、「分頁頁碼」、「排序方向」——**這些統統不要用 `useState`！**

### 為什麼用網址？

| 用 `useState` | 用 `searchParams` |
| --- | --- |
| 重新整理就消失 | 重新整理還在 |
| 沒辦法分享連結 | 可以把連結傳給同事 |
| 上一頁/下一頁壞掉 | 瀏覽器歷史紀錄正常運作 |
| Server Component 看不到 | Server Component 直接讀得到 |

### 怎麼讀？

**在 Server Component 裡**——從 `page.tsx` 的 props 拿（在 Next.js 16 是 Promise）：

```tsx
// app/notes/page.tsx
export default async function NotesPage({
  searchParams,
}: {
  searchParams: Promise<{ keyword?: string; page?: string }>;
}) {
  const { keyword = "", page = "1" } = await searchParams;
  const notes = await db.notes.find({ keyword, page: Number(page) });

  return <NoteList notes={notes} />;
}
```

**在 Client Component 裡**——用 `useSearchParams`：

```tsx
"use client";
import { useSearchParams, useRouter } from "next/navigation";

export function KeywordInput() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const keyword = searchParams.get("keyword") ?? "";

  return (
    <input
      value={keyword}
      onChange={(e) => {
        const params = new URLSearchParams(searchParams);
        params.set("keyword", e.target.value);
        router.replace(`?${params.toString()}`);
      }}
    />
  );
}
```

> ⚠️ **Next.js 16 注意事項**：`page.tsx` 的 `params` 與 `searchParams` 都是 **Promise**，必須先 `await`。這是 Next.js 15+ 的破壞性改動，舊教學的同步 props 寫法已經不適用。

---

## 觀念四：Form State — `useActionState` 取代了多數場景

以前你大概會這樣寫一個表單：

```tsx
// ❌ 一堆 useState 跑來跑去
const [name, setName] = useState("");
const [pending, setPending] = useState(false);
const [error, setError] = useState("");

const handleSubmit = async (e) => {
  e.preventDefault();
  setPending(true);
  try {
    await fetch("/api/users", { method: "POST", body: JSON.stringify({ name }) });
  } catch (err) {
    setError(err.message);
  } finally {
    setPending(false);
  }
};
```

新時代的寫法：**Server Action + `useActionState`** 一次處理「送出 / pending / 錯誤訊息」三件事。

### Server Action（後端）

```tsx
// app/actions.ts
"use server";

export async function createUser(prevState: { message: string }, formData: FormData) {
  const name = formData.get("name");
  if (!name) {
    return { message: "名字不能空白" };
  }
  // 寫入資料庫...
  return { message: `已建立 ${name}` };
}
```

### 表單（前端）

```tsx
"use client";
import { useActionState } from "react";
import { createUser } from "./actions";

export function UserForm() {
  const [state, formAction, pending] = useActionState(createUser, { message: "" });

  return (
    <form action={formAction}>
      <input name="name" />
      <button disabled={pending}>{pending ? "送出中..." : "建立"}</button>
      <p>{state.message}</p>
    </form>
  );
}
```

> 📌 **三個重點**：
> 1. `action` 屬性直接吃 Server Action，不用自己寫 `fetch`。
> 2. `pending` 是 React 19 內建提供的，不用自己 `useState`。
> 3. Server Action 的「回傳值」就是表單狀態，會自動進到 `state`。

### 想要更即時的回饋？用 `useOptimistic`

留言、按讚這類「先顯示再說，伺服器有錯再回滾」的需求：

```tsx
"use client";
import { useOptimistic } from "react";

export function Comments({ comments }: { comments: Comment[] }) {
  const [optimistic, addOptimistic] = useOptimistic(
    comments,
    (state, newComment: string) => [...state, { id: "temp", text: newComment }]
  );

  return (
    <>
      {optimistic.map((c) => <p key={c.id}>{c.text}</p>)}
      <form action={async (fd) => {
        const text = fd.get("text") as string;
        addOptimistic(text);
        await postComment(text);
      }}>
        <input name="text" />
      </form>
    </>
  );
}
```

---

## 觀念五：Client State — `useState` 才是它的舞台

把上面三種狀態都先抽走之後，**真正需要 `useState` 的地方其實不多**：

- Modal / Drawer / Tooltip 的「開關」
- Accordion 的「展開狀態」
- Tab 的「當前選擇」（如果不需要分享連結的話；否則用 URL）
- 輸入框尚未送出前的「草稿值」
- 滑鼠 hover、拖曳中、動畫進行中

### 跨元件共享：先試 Context，不夠再上第三方

如果幾個元件需要共用狀態：

```tsx
// app/theme-context.tsx
"use client";
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext<{ dark: boolean; toggle: () => void } | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  return (
    <ThemeContext.Provider value={{ dark, toggle: () => setDark((d) => !d) }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be inside ThemeProvider");
  return ctx;
};
```

**何時要升級到 Zustand / Jotai？**
- 狀態真的很複雜（很多互相依賴的欄位）。
- Context 改一個值會讓太多元件重渲染，需要更細的訂閱粒度。
- 需要在元件樹外面（例如 utility 函式裡）也能讀寫狀態。

> 否則：**`useState` + Context 就夠了**。不要為了「以後可能用到」就先裝一包狀態庫。

---

## 觀念六：Next.js 16 的隱藏絕招 — `<Activity>` 自動保留狀態

> ⚙️ **這部分需要在 `next.config.ts` 啟用 `cacheComponents: true` 才會生效。**

在 Next.js 16 開啟 Cache Components 後，**頁面切換時 React 不再卸載（unmount）舊頁面**，而是用 `<Activity>` 把它隱藏起來。這意味著：

- 你在搜尋頁打了一半的關鍵字 → 切到別頁再回來 → **還在**
- Accordion 展開的狀態 → 切過去再回來 → **還在**
- 滾動位置、影片播放進度、`<details>` 的開關 → 全部 **自動保留**

這是「**狀態管理消失了**」——你連 `useState` 都不用特別處理，框架就幫你顧好。

### 但有時候你「不想」保留

比如下拉選單 (`<select>` 旁邊那種 popover)，使用者切到別頁再回來，你不想看到它還開著。可以在 `useLayoutEffect` 的 cleanup 裡清掉：

```tsx
"use client";
import { useState, useLayoutEffect } from "react";

function Dropdown() {
  const [open, setOpen] = useState(false);

  // 切離這頁時，自動把下拉收起來
  useLayoutEffect(() => {
    return () => setOpen(false);
  }, []);

  return <button onClick={() => setOpen(!open)}>...</button>;
}
```

> 💡 **判斷準則**：
> - **持久性的 UI 狀態**（篩選、草稿、展開的章節）→ 保留（什麼都不用做）
> - **暫時性的交互狀態**（dropdown、tooltip、剛跳出的 toast）→ 用 cleanup 重置

---

## 速查表：我這個狀態該放哪？

| 你的情境 | 建議方案 |
| --- | --- |
| 從資料庫抓文章列表 | Server Component + `fetch` |
| 搜尋關鍵字、分頁、排序、Tab | `searchParams`（URL） |
| 表單送出後顯示訊息、loading | `useActionState` + Server Action |
| 留言/按讚的即時樂觀更新 | `useOptimistic` |
| Modal / Drawer 的開關 | `useState` |
| 全站主題（深色/淺色） | Context + `useState` |
| 多元件共用、結構複雜 | Zustand / Jotai（最後手段） |
| 切頁不想遺失輸入內容 | 啟用 Cache Components，框架自動保留 |

---

## 隨堂測驗 📝

**Q1. 使用者想用網址把「目前的搜尋條件」分享給同事，你應該把搜尋關鍵字放在？**
- A) `useState`
- B) Context
- C) `searchParams`（URL）
- D) Zustand
<details>
<summary>💡 點擊看答案</summary>
<strong>答案是 C。</strong>只有放在網址裡，連結才能被分享、收藏、重新整理保留。
</details>

<br/>

**Q2. 一個 Server Component 想讀網址的 `?page=2`，下列何者正確？**
- A) `const params = useSearchParams();`
- B) `const { page } = await searchParams;`（從 props 拿，記得 `await`）
- C) `const page = window.location.search;`
- D) `const page = useRouter().query.page;`
<details>
<summary>💡 點擊看答案</summary>
<strong>答案是 B。</strong>Server Component 不能用 Hooks。在 Next.js 16，<code>searchParams</code> 是 Promise，必須先 <code>await</code>。
</details>

<br/>

**Q3. 用 `useActionState` 處理表單時，「pending（送出中）」這個狀態要如何取得？**
- A) 自己另外開一個 `const [pending, setPending] = useState(false)`
- B) 從 `useActionState` 回傳的第三個值直接拿
- C) 用 `useEffect` 監聽 action
- D) 不可能取得
<details>
<summary>💡 點擊看答案</summary>
<strong>答案是 B。</strong><code>const [state, formAction, pending] = useActionState(...)</code>——React 19 直接給你。
</details>

---

## 動手做 💻

### 任務一：把 `useState` 換成 URL

回到第 3 章建立的筆記專案（`app/tutorial-project/`），新增一個搜尋框：
1. 在筆記列表上方加一個 `<input>`，輸入關鍵字時更新 `?keyword=...`。
2. 列表頁的 Server Component 從 `searchParams` 讀關鍵字，過濾筆記。
3. **驗證**：在搜尋框打字 → 重新整理頁面 → 搜尋條件還在。

### 任務二：用 `useActionState` 寫一個留言表單

1. 建立 `app/actions.ts`，匯出一個 `addComment(prevState, formData)` Server Action（先用 `console.log` 模擬，不用真的存資料庫）。
2. 建立 `"use client"` 元件，用 `useActionState` 串接這個 action。
3. 在表單送出後，顯示 action 回傳的訊息；送出途中按鈕顯示「送出中...」。

### 任務三：辨別狀態類別

打開你最近寫的任何 React 專案，把每一個 `useState` 列出來，問自己：
- 它需要被分享 / 重新整理保留嗎？→ 應該變 URL State
- 它是表單送出結果嗎？→ 應該變 `useActionState`
- 它是 Server 撈回來的資料嗎？→ 應該改成 Server Component
- 都不是？→ **這時候才該繼續用 `useState`**

---

## 章節總結

1. **狀態分四種**：Server / URL / Form / Client，每種有自己的歸宿。
2. **能往上推就往上推**：URL > Server > Context > `useState`。
3. **`useActionState` + Server Actions** 是 React 19 處理表單的標準方式。
4. **Next.js 16 的 Cache Components + `<Activity>`** 會自動幫你保留切頁前的 UI 狀態。
5. **第三方狀態庫不是預設選項**：當 Context 真的撐不住，再考慮 Zustand / Jotai。

恭喜你完成第 4 章！現在你不只會寫 Next.js，更知道「狀態」這件事在新架構下到底發生了什麼變化。
