import React, { useState, useMemo, useEffect } from 'react';
import { ReadingLog } from '../types';
import { 
  BookMarked, 
  Search, 
  Filter, 
  User, 
  Calendar, 
  Star, 
  BookOpen, 
  ChevronRight, 
  Award, 
  Sparkles,
  Layers,
  Printer
} from 'lucide-react';

interface MyReadingJournalProps {
  logs: ReadingLog[];
  onSelectLog: (log: ReadingLog) => void;
}

export const MyReadingJournal: React.FC<MyReadingJournalProps> = ({ logs, onSelectLog }) => {
  // Filter States
  const [grade, setGrade] = useState<number>(4);
  const [classNum, setClassNum] = useState<number>(1);
  const [studentName, setStudentName] = useState<string>('김민준');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'newest' | 'rating' | 'title'>('newest');

  // Load last saved student info on mount
  useEffect(() => {
    const saved = localStorage.getItem('last_student_info');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.grade) setGrade(parsed.grade);
        if (parsed.classNum) setClassNum(parsed.classNum);
        if (parsed.studentName) setStudentName(parsed.studentName);
      } catch (e) {
        // ignore
      }
    }
  }, []);

  // Filter logs for this student
  const studentLogs = useMemo(() => {
    return logs.filter((log) => {
      const matchGrade = log.grade === grade;
      const matchClass = log.classNum === classNum;
      const matchName = studentName.trim() === '' || log.studentName.trim().includes(studentName.trim());
      return matchGrade && matchClass && matchName;
    });
  }, [logs, grade, classNum, studentName]);

  // Apply search query & sorting
  const processedLogs = useMemo(() => {
    let result = [...studentLogs];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (l) =>
          l.bookTitle.toLowerCase().includes(q) ||
          l.author.toLowerCase().includes(q) ||
          l.plotSummary.toLowerCase().includes(q) ||
          l.impression.toLowerCase().includes(q)
      );
    }

    result.sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.readDate).getTime() - new Date(a.readDate).getTime();
      } else if (sortBy === 'rating') {
        return b.rating - a.rating;
      } else {
        return a.bookTitle.localeCompare(b.bookTitle);
      }
    });

    return result;
  }, [studentLogs, searchQuery, sortBy]);

  // Unique student list suggestion
  const availableStudentNames = useMemo(() => {
    const names = new Set<string>();
    logs.forEach((l) => {
      if (l.grade === grade && l.classNum === classNum) {
        names.add(l.studentName);
      }
    });
    return Array.from(names);
  }, [logs, grade, classNum]);

  // Statistics calculation
  const totalBooks = studentLogs.length;
  const avgRating =
    totalBooks > 0
      ? (studentLogs.reduce((acc, curr) => acc + curr.rating, 0) / totalBooks).toFixed(1)
      : '0.0';

  return (
    <div className="max-w-6xl mx-auto my-6 space-y-6">
      {/* Student Filter Header Card */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100">
              <BookMarked className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">나의 독서록 조회하기</h2>
              <p className="text-slate-500 text-xs mt-0.5">
                소속 학년/반과 이름을 입력하여 지금까지 읽은 책 기록을 확인하세요.
              </p>
            </div>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center gap-3">
            <div className="bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-2xl text-center">
              <span className="text-[11px] text-indigo-600 font-bold block">누적 독서량</span>
              <span className="text-lg font-black text-indigo-900">{totalBooks}권</span>
            </div>
            <div className="bg-amber-50 border border-amber-100 px-4 py-2 rounded-2xl text-center">
              <span className="text-[11px] text-amber-600 font-bold block">평균 별점</span>
              <span className="text-lg font-black text-amber-900">★ {avgRating}</span>
            </div>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/70">
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">학년 선택</label>
            <select
              value={grade}
              onChange={(e) => setGrade(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {[1, 2, 3, 4, 5, 6].map((g) => (
                <option key={g} value={g}>
                  {g}학년
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">반 선택</label>
            <select
              value={classNum}
              onChange={(e) => setClassNum(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {Array.from({ length: 15 }, (_, i) => i + 1).map((c) => (
                <option key={c} value={c}>
                  {c}반
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">학생 이름</label>
            <div className="relative">
              <input
                type="text"
                placeholder="이름 입력 (예: 김민준)"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <User className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">책 제목 / 내용 검색</label>
            <div className="relative">
              <input
                type="text"
                placeholder="도서명 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5" />
            </div>
          </div>
        </div>

        {/* Quick Name Badges if available */}
        {availableStudentNames.length > 0 && (
          <div className="mt-3 flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-semibold text-slate-400">
              {grade}학년 {classNum}반 작성자 목록:
            </span>
            {availableStudentNames.map((name) => (
              <button
                key={name}
                onClick={() => setStudentName(name)}
                className={`text-xs px-2.5 py-1 rounded-full font-medium transition-colors ${
                  studentName === name
                    ? 'bg-indigo-600 text-white font-bold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Sorting & Result Count Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-2">
        <div className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <span>
            <span className="text-indigo-600">{studentName || '전체'}</span> 학생의 독서록 목록
          </span>
          <span className="bg-slate-200 text-slate-700 text-xs px-2 py-0.5 rounded-full font-bold">
            총 {processedLogs.length}건
          </span>
        </div>

        <div className="flex items-center space-x-2 self-end">
          <span className="text-xs text-slate-500 font-medium">정렬:</span>
          <button
            onClick={() => setSortBy('newest')}
            className={`text-xs px-3 py-1.5 rounded-lg border font-semibold ${
              sortBy === 'newest'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            최신순
          </button>
          <button
            onClick={() => setSortBy('rating')}
            className={`text-xs px-3 py-1.5 rounded-lg border font-semibold ${
              sortBy === 'rating'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            별점높은순
          </button>
          <button
            onClick={() => setSortBy('title')}
            className={`text-xs px-3 py-1.5 rounded-lg border font-semibold ${
              sortBy === 'title'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            제목순
          </button>
        </div>
      </div>

      {/* Reading Log Cards Grid */}
      {processedLogs.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 shadow-sm">
          <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-700">조회된 독서 기록이 없습니다</h3>
          <p className="text-slate-500 text-xs mt-1 max-w-sm mx-auto">
            학년/반/이름을 확인하시거나 검색어를 변경해보세요.
            새로운 독서기록을 작성하시면 여기에 누적됩니다!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {processedLogs.map((log) => (
            <div
              key={log.id}
              onClick={() => onSelectLog(log)}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-200 cursor-pointer flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Category & Rating */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                    {log.category || '기타'}
                  </span>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${
                          s <= log.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="font-bold text-slate-900 text-base group-hover:text-indigo-600 transition-colors line-clamp-1">
                  『{log.bookTitle}』
                </h3>

                <p className="text-xs text-slate-500 mt-1 mb-3">
                  지은이: {log.author || '미상'} | 출판사: {log.publisher || '미상'}
                </p>

                {/* Plot Snippet */}
                <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 line-clamp-3 leading-relaxed mb-4">
                  {log.plotSummary}
                </p>
              </div>

              {/* Card Footer */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  {log.readDate}
                </span>

                <span className="text-indigo-600 font-bold flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                  자세히 보기 <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
