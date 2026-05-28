import fs from 'fs/promises';
import path from 'path';
import Link from 'next/link';
import { MarkdownRenderer } from './MarkdownRenderer';

// 章節列表對應設定
const chapterMap: Record<string, { title: string; file: string; emoji: string }> = {
  '1': { title: '第 1 章：Next.js 核心觀念', file: '01-Nextjs-Core-Concepts.md', emoji: '🧠' },
  '2': { title: '第 2 章：觀念測驗與實作練習', file: '02-Quizzes-and-Exercises.md', emoji: '📝' },
  '3': { title: '第 3 章：迷你專案實戰指南', file: '03-Mini-Project-Guide.md', emoji: '🚀' },
  '4': { title: '第 4 章：狀態管理完整指南', file: '04-State-Management.md', emoji: '🗂️' },
};

// 產生靜態參數，讓 Next.js 知道有哪些頁面
export async function generateStaticParams() {
  return Object.keys(chapterMap).map((id) => ({ id }));
}

export default async function TutorialChapterPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params;
  const id = resolvedParams.id;
  const chapter = chapterMap[id];

  if (!chapter) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-100 mb-4">找不到此章節 😕</h2>
        <Link href="/tutorial" className="text-blue-400 hover:underline">← 返回教學首頁</Link>
      </div>
    );
  }

  // 在 Server Component 中直接讀取檔案系統
  const filePath = path.join(process.cwd(), 'docs', 'tutorial', chapter.file);
  const content = await fs.readFile(filePath, 'utf-8');

  // 計算上/下一章
  const idNum = parseInt(id);
  const prevId = idNum > 1 ? String(idNum - 1) : null;
  const nextId = chapterMap[String(idNum + 1)] ? String(idNum + 1) : null;

  return (
    <div>
      {/* 麵包屑 */}
      <div className="text-sm text-gray-500 mb-6">
        <Link href="/tutorial" className="hover:text-blue-400 transition-colors">教學首頁</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-300">{chapter.emoji} {chapter.title}</span>
      </div>

      {/* Markdown 內容 */}
      <article className="tutorial-article prose prose-invert prose-lg max-w-none
        prose-headings:text-gray-100
        prose-h1:text-4xl prose-h1:font-bold prose-h1:mb-8
        prose-h2:text-3xl prose-h2:font-bold prose-h2:mt-14 prose-h2:mb-6 prose-h2:pb-3 prose-h2:border-b prose-h2:border-slate-600
        prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-8 prose-h3:mb-4
        prose-p:text-gray-300 prose-p:leading-relaxed
        prose-code:bg-slate-700 prose-code:text-pink-400 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:before:content-none prose-code:after:content-none
        prose-pre:bg-slate-800 prose-pre:text-gray-200 prose-pre:rounded-xl prose-pre:shadow-lg prose-pre:border prose-pre:border-slate-600
        prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline
        prose-strong:text-gray-100
        prose-li:text-gray-300
        prose-hr:my-12 prose-hr:border-slate-600
      ">
        <MarkdownRenderer content={content} />
      </article>

      {/* 上/下頁導覽 */}
      <div className="flex justify-between items-center mt-14 pt-6 border-t border-slate-600">
        {prevId ? (
          <Link
            href={`/tutorial/${prevId}`}
            className="no-underline flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-700 text-gray-300 hover:bg-slate-600 transition-colors font-medium"
          >
            ← {chapterMap[prevId].emoji} {chapterMap[prevId].title}
          </Link>
        ) : <div />}
        {nextId ? (
          <Link
            href={`/tutorial/${nextId}`}
            className="no-underline flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-500 transition-colors font-medium"
          >
            {chapterMap[nextId].emoji} {chapterMap[nextId].title} →
          </Link>
        ) : (
          <Link
            href="/tutorial-project"
            className="no-underline flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 text-white hover:bg-emerald-500 transition-colors font-medium"
          >
            📓 開始筆記專案 Demo →
          </Link>
        )}
      </div>
    </div>
  );
}
