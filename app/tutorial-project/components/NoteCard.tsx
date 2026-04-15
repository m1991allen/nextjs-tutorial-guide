import Link from 'next/link';

export default function NoteCard({ id, title, summary }: { id: string; title: string; summary: string }) {
  return (
    <Link 
      href={`/tutorial-project/${id}`} 
      className="no-underline text-inherit"
    >
      <div 
        className="border border-gray-200 rounded-xl p-5 shadow-sm cursor-pointer bg-white hover:shadow-md transition-shadow"
      >
        <h3 className="m-0 mb-2.5 text-xl text-gray-900">{title} ➡️</h3>
        <p className="m-0 text-gray-500 leading-relaxed">{summary}</p>
      </div>
    </Link>
  );
}
