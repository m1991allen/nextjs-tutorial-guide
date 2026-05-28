import Link from 'next/link';

// 教學章節資訊
const chapters = [
  {
    id: '1',
    title: '第 1 章：Next.js 核心觀念',
    description: '了解 App Router、Server/Client Components、資料獲取等基礎架構概念。',
    emoji: '🧠',
    topics: ['為什麼要有 Next.js', 'App Router 架構', 'RSC vs Client Components', '資料獲取'],
  },
  {
    id: '2',
    title: '第 2 章：觀念測驗與實作練習',
    description: '透過選擇題與動手任務來驗證你的理解程度。',
    emoji: '📝',
    topics: ['觀念隨堂考', '建立 Server Component', '混搭 Client Component'],
  },
  {
    id: '3',
    title: '第 3 章：迷你專案實戰指南',
    description: '從零建立一個「簡易筆記系統」，運用所有學過的觀念。',
    emoji: '🚀',
    topics: ['Layout 版面配置', '筆記列表頁', 'NoteCard 元件', '動態路由詳情頁'],
  },
  {
    id: '4',
    title: '第 4 章：狀態管理完整指南',
    description: '釐清 Server / URL / Form / Client 四種狀態的分類與工具選擇。',
    emoji: '🗂️',
    topics: ['四種狀態分類', 'URL State', 'useActionState', 'useOptimistic', 'Activity 自動保留'],
  },
];

export default function TutorialIndexPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-100 mb-3">歡迎來到 Next.js 教學 👋</h1>
      <p className="text-lg text-gray-400 mb-10 leading-relaxed">
        這份教學將帶你從零開始，深入了解 Next.js App Router 架構。
        <br />
        請依序閱讀以下章節，或點擊任一章節開始學習。
      </p>

      <div className="flex flex-col gap-5">
        {chapters.map((ch) => (
          <Link key={ch.id} href={`/tutorial/${ch.id}`} className="no-underline group">
            <div className="border border-slate-700 rounded-2xl p-6 bg-slate-800 shadow-sm hover:shadow-lg hover:border-blue-500 transition-all">
              <div className="flex items-start gap-4">
                <span className="text-3xl shrink-0">{ch.emoji}</span>
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-gray-100 group-hover:text-blue-400 transition-colors mb-2">
                    {ch.title}
                  </h2>
                  <p className="text-gray-400 mb-3">{ch.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {ch.topics.map((topic) => (
                      <span
                        key={topic}
                        className="text-xs px-2.5 py-1 rounded-full bg-slate-700 text-gray-400"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="text-gray-600 group-hover:text-blue-400 transition-colors text-xl shrink-0">→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
