import Link from 'next/link';

// 這是處理 /tutorial-project/1, /tutorial-project/2 等網址的頁面
export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  // 由於在較新的 Next.js 版本中 params 行為改為非同步 Promise，我們必須先 await 才能取得裡面的值
  const resolvedParams = await params;
  const id = resolvedParams.id;

  return (
    <div className="p-5 bg-gray-50 rounded-xl border border-gray-300">
      <Link href="/tutorial-project" className="text-blue-500 no-underline font-bold hover:underline">
        ⬅️ 返回筆記列表
      </Link>
      
      <h2 className="mt-5 text-3xl text-gray-900">第 {id} 號筆記的詳細內容</h2>
      
      <div className="mt-5 leading-loose text-lg text-gray-600">
        <p>
          這是一段虛擬的筆記內文... 您成功透過 Next.js 的動態路由捕捉到了網址上的 <code className="bg-gray-200 px-1.5 py-0.5 rounded text-sm">{id}</code>。
        </p>
        <p>
          在實際開發場景中，當您拿到這個 <code className="bg-gray-200 px-1.5 py-0.5 rounded text-sm">id: {id}</code> 之後，
          您會立刻在 Server Component 裡面發送請求給資料庫：
        </p>
        <pre className="bg-gray-800 text-gray-300 p-4 rounded-lg overflow-x-auto">
          <code>
{`// 實際的資料庫查詢情境：
const data = await db.query(
  "SELECT * FROM notes WHERE id = ?", 
  [${id}]
);

console.log(data); // 一樣只會在終端機印出，不會洩漏給前端
`}
          </code>
        </pre>
        <p>這讓您的應用程式不但安全，而且首次載入速度飛快！</p>
      </div>
    </div>
  );
}
