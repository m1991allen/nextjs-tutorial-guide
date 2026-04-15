import NoteCard from './components/NoteCard';

// 模擬一個非同步的 fetch 撈取資料庫或 API
async function fetchNotes() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: '1', title: '學習 Next.js App Router 🚀', summary: '這是最新且最強大的路由與架構，所有元件預設在 Server 端渲染！' },
        { id: '2', title: 'React Server Components 深入淺出 💡', summary: '了解為何要區分 Server 與 Client 元件，以及它們如何完美混搭。' },
        { id: '3', title: '週末休閒遊戲清單 🎮', summary: '放假要玩什麼好？來看看幾款即將發售的 3A 大作介紹。' },
        { id: '4', title: '動態路由的魅力 🔗', summary: '點擊筆記卡片會跳轉至 /id，並看看 Next.js 如何處理網址參數。' },
      ]);
    }, 800); // 模擬連線等待 0.8 秒
  });
}

export default async function NoteListPage() {
  // 這是一個 Server Component，所以我們可以直接 await 拿資料
  const notes = await fetchNotes() as any[];

  return (
    <div>
      <h2 className="text-2xl mb-5 text-gray-900">全部筆記列表 ({notes.length} 篇)</h2>
      <div className="flex flex-col gap-4">
        {notes.map((note) => (
          <NoteCard key={note.id} id={note.id} title={note.title} summary={note.summary} />
        ))}
      </div>
    </div>
  );
}
