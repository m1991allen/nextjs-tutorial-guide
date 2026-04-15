# 第 2 章：觀念測驗與實作練習

閱讀完 `01-Nextjs-Core-Concepts.md` 之後，讓我們透過簡單的測驗來檢視你對 Next.js App Router 的理解程度。
測驗結束後，會有一連串的小任務需要你動手實作。

---

## 第一部分：觀念隨堂考 📝

### 選擇題

**Q1. 在 Next.js App Router 架構中，如果你希望建立一個網址為 `/shop/cart` 的頁面，你應該建立哪一個檔案？**
- A) `app/shop/cart.tsx`
- B) `app/shop/cart/index.tsx`
- C) `app/shop/cart/page.tsx`
- D) `pages/shop/cart.tsx`
<details>
<summary>💡 點擊我看答案</summary>
<strong>答案是 C。</strong>
在 App Router 中，永遠是資料夾決定路徑網址，而實際產生畫面的檔案名稱必須叫做 <code>page.tsx</code>。
</details>

<br/>

**Q2. 下列關於 Server Components 與 Client Components 的敘述，何者正確？**
- A) Client Components 可以直接連線存取資料庫。
- B) Next.js 在 App Router 預設所有的元件都是 Client Components。
- C) 如果你想在元件中使用 `onClick` 或 `useState`，那就必須在最頂部加入 `"use client";`。
- D) Server Components 的 JavaScript 還是會全部打包下載到使用者的瀏覽器上。
<details>
<summary>💡 點擊我看答案</summary>
<strong>答案是 C。</strong>
預設是 Server Components。Server Components 不能使用掛載互動與 Hooks，也不會增加瀏覽器的 JS 負擔。如果想要互動，就必須加入 <code>"use client";</code>。
</details>

<br/>

**Q3. 如果你想要取得動態網址的參數，例如 `/users/123` 中的 `123`，檔案與參數拿法應該是？**
- A) 資料夾叫做 `users/:id`，然後使用 `useRouter`
- B) 資料夾叫做 `users/[id]`，元件可以透過 `props.params.id` 取得
- C) 資料夾叫做 `users/{id}`，從 `window.location` 取得
- D) 以上皆非
<details>
<summary>💡 點擊我看答案</summary>
<strong>答案是 B。</strong>
Next.js 的動態路由使用 <code>[名稱]</code> 來定義資料夾，並且預設會將這些參數透過 `params` props 傳給你的 <code>page.tsx</code>。
</details>

---

## 第二部分：實戰動手做 💻

現在輪到你親身感受這些差異了。你可以隨意在我們專案的 `app` 裡面創建一個小資料夾（例如 `app/sandbox`）來測試以下任務。

### 任務一：建立你的第一個 Server Component
1. 在 `app` 底下建立一個資料夾 `test-server`。
2. 在裡面新增 `page.tsx`。
3. 把它寫成 `async` 函式，並在裡面 `await` 一個 `Promise`（可以使用 `setTimeout` 模擬讀取資料兩秒鐘）。
4. **觀察**：當你使用瀏覽器進入 `/test-server` 時，你會發現終端機 (Terminal) 裡面印出了你的 `console.log`，但是瀏覽器的開發者工具 (F12) 的 Console 卻是一片空白。這代表這個元件完完全全就是在 Server 執行！

### 任務二：為它包上一層 Client Component
1. 現在，我們希望能點擊這頁上面的一個按鈕跳出 Alert。
2. 嘗試直接在剛才的 Server Component 加一個 `<button onClick={() => alert('hi')}>點我</button>`。
3. **觀察錯誤**：你會發現 Next.js 噴紅字報錯了：「Event handlers cannot be passed to Client Component props...」
4. **解決**：不要把整頁變成 Client，而是去新增一個小檔案叫做 `MyButton.tsx`：
   ```tsx
   "use client"; // 告訴 Next.js 這個小積木是給瀏覽器跑的
   
   export default function MyButton() {
     return <button onClick={() => alert("哈囉！")}>我是按鈕</button>;
   }
   ```
5. 把 `<MyButton />` 匯入到你剛才的 Server Component 裡面。
6. **成功**：這樣你同時擁有了 Server Component 「光速取得資料」的好處，以及 Client Component 「支援點擊互動」的優勢！在 Next.js 中，這種「混搭」是最完美的設計模式。

---

如果以上的觀念都清晰無誤，我們就可以準備進入 `03-Mini-Project-Guide.md`，打造一個具有多個頁面與功能的小型筆記專案了！
