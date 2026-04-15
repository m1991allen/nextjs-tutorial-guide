import Link from 'next/link';

// 教學章節資訊
const chapters = [
  { id: '1', title: '第 1 章：Next.js 核心觀念', file: '01-Nextjs-Core-Concepts.md', emoji: '🧠' },
  { id: '2', title: '第 2 章：觀念測驗與實作練習', file: '02-Quizzes-and-Exercises.md', emoji: '📝' },
  { id: '3', title: '第 3 章：迷你專案實戰指南', file: '03-Mini-Project-Guide.md', emoji: '🚀' },
];

export default function TutorialLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-900 text-gray-200">
      {/* 側邊導覽列 */}
      <aside className="w-72 bg-slate-800 border-r border-slate-700 p-6 shrink-0">
        <Link href="/tutorial" className="no-underline">
          <h2 className="text-xl font-bold text-gray-100 mb-1">📚 Next.js 教學</h2>
          <p className="text-sm text-gray-500 mb-6">從入門到實戰的完整教程</p>
        </Link>
        <nav className="flex flex-col gap-2">
          {chapters.map((ch) => (
            <Link
              key={ch.id}
              href={`/tutorial/${ch.id}`}
              className="no-underline flex items-start gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-blue-400 transition-colors"
            >
              <span className="text-lg shrink-0">{ch.emoji}</span>
              <span className="text-sm font-medium leading-snug">{ch.title}</span>
            </Link>
          ))}
        </nav>
        <hr className="my-6 border-gray-800" />
        <Link
          href="/tutorial-project"
          className="no-underline flex items-center gap-2 px-4 py-3 rounded-lg text-emerald-400 bg-emerald-950 hover:bg-emerald-900 transition-colors text-sm font-medium"
        >
          📓 前往筆記專案 Demo
        </Link>
      </aside>

      {/* 主內容區 */}
      <main className="flex-1 max-w-4xl px-12 py-10 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
