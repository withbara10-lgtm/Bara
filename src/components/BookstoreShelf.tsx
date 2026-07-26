import React from 'react';
import { RECOMMENDED_BOOKS, RecommendedBook } from '../data/quotesData';
import { 
  Library, 
  Star, 
  Sparkles, 
  BookOpen, 
  ChevronRight, 
  BookmarkCheck, 
  PenTool,
  Bookmark
} from 'lucide-react';

interface BookstoreShelfProps {
  onSelectBookForWriting?: (title: string, author: string, publisher: string, category: string) => void;
}

export const BookstoreShelf: React.FC<BookstoreShelfProps> = ({ onSelectBookForWriting }) => {
  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-200/50 border border-slate-100 my-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-amber-50 text-amber-700 rounded-2xl border border-amber-200/80 shadow-xs">
            <Library className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">우리반 서재 추천 도서 서가</h2>
              <span className="bg-amber-100 text-amber-900 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full">
                이달의 추천
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              선생님과 친구들이 강력 추천하는 추천 도서를 확인하고 바로 독서록을 작성해보세요!
            </p>
          </div>
        </div>

        <div className="text-xs font-semibold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/80 self-start sm:self-center">
          📚 Total 4권 엄선
        </div>
      </div>

      {/* Grid of Recommended Books styled like Online Bookstore Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {RECOMMENDED_BOOKS.map((book) => (
          <div
            key={book.id}
            className="group bg-gradient-to-b from-slate-50 to-white rounded-2xl p-5 border border-slate-200 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
          >
            {/* Book Badge */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[10px] font-black bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-md border border-indigo-100">
                {book.badge}
              </span>
              <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                {book.recommendedGrade}
              </span>
            </div>

            {/* Stylized Book Spine/Cover Box */}
            <div className={`p-4 rounded-xl bg-gradient-to-br ${book.coverColor} text-white shadow-md my-2 relative group-hover:scale-102 transition-transform duration-300 space-y-2`}>
              <div className="flex justify-between items-start">
                <span className="text-[10px] bg-black/20 px-2 py-0.5 rounded font-mono font-bold">
                  {book.category}
                </span>
                <Bookmark className="w-4 h-4 text-white/70 fill-white/20" />
              </div>

              <h3 className="font-extrabold text-lg tracking-tight text-white line-clamp-1 pt-1">
                『{book.title}』
              </h3>

              <p className="text-xs text-white/80 line-clamp-1">
                {book.author} 저 • {book.publisher}
              </p>
            </div>

            {/* Description */}
            <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 my-2 min-h-[36px]">
              {book.description}
            </p>

            {/* Rating and Action Button */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 mt-2">
              <div className="flex items-center gap-1 text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="text-xs font-black text-slate-800">{book.rating}.0</span>
              </div>

              {onSelectBookForWriting && (
                <button
                  onClick={() => onSelectBookForWriting(book.title, book.author, book.publisher, book.category)}
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-xs transition-colors flex items-center gap-1 shadow-xs"
                >
                  <PenTool className="w-3 h-3" />
                  <span>독서록 쓰기</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
