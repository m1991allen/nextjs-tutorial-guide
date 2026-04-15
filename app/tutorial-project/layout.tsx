export default function TutorialLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-3xl mx-auto p-5 font-sans">
      <header className="border-b border-gray-300 pb-2.5 mb-5">
        <h1 className="text-blue-600 mt-0 mb-2.5">我的 Next.js 簡易筆記 📓</h1>
        <p className="m-0 text-gray-500">一個示範 Server Components 與 Routing 的迷你教學專案！</p>
      </header>
      <main>
        {children}
      </main>
    </div>
  );
}
