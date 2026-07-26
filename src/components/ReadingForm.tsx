import React, { useState, useEffect } from 'react';
import { ReadingLog, GoogleSheetConfig } from '../types';
import { postLogToGoogleSheets } from '../utils/storage';
import { 
  PenTool, 
  BookOpen, 
  User, 
  Calendar, 
  Star, 
  Send, 
  CheckCircle, 
  Sparkles, 
  AlertCircle, 
  CloudCheck,
  Bookmark,
  FileText,
  Heart,
  Tag
} from 'lucide-react';

interface ReadingFormProps {
  onAddLog: (log: ReadingLog) => void;
  googleConfig: GoogleSheetConfig;
  prefilledBook?: { title: string; author: string; publisher: string; category: string } | null;
}

export const ReadingForm: React.FC<ReadingFormProps> = ({ onAddLog, googleConfig, prefilledBook }) => {
  // Form State
  const [grade, setGrade] = useState<number>(4);
  const [classNum, setClassNum] = useState<number>(1);
  const [studentName, setStudentName] = useState<string>('');
  const [bookTitle, setBookTitle] = useState<string>('');
  const [author, setAuthor] = useState<string>('');
  const [publisher, setPublisher] = useState<string>('');
  const [category, setCategory] = useState<string>('문학');
  const [rating, setRating] = useState<number>(5);
  const [readDate, setReadDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [plotSummary, setPlotSummary] = useState<string>('');
  const [impression, setImpression] = useState<string>('');

  // Handle prefilled book selection from bookstore shelf
  useEffect(() => {
    if (prefilledBook) {
      if (prefilledBook.title) setBookTitle(prefilledBook.title);
      if (prefilledBook.author) setAuthor(prefilledBook.author);
      if (prefilledBook.publisher) setPublisher(prefilledBook.publisher);
      if (prefilledBook.category) setCategory(prefilledBook.category);
    }
  }, [prefilledBook]);

  // Remember student info in localStorage for quick consecutive entries
  useEffect(() => {
    const savedStudent = localStorage.getItem('last_student_info');
    if (savedStudent) {
      try {
        const parsed = JSON.parse(savedStudent);
        if (parsed.grade) setGrade(parsed.grade);
        if (parsed.classNum) setClassNum(parsed.classNum);
        if (parsed.studentName) setStudentName(parsed.studentName);
      } catch (e) {
        // ignore
      }
    }
  }, []);

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLog, setSubmittedLog] = useState<ReadingLog | null>(null);
  const [sheetSyncStatus, setSheetSyncStatus] = useState<'none' | 'success' | 'failed'>('none');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const categories = ['문학', '과학/IT', '인문/사회', '예술/체육', '역사/지리', '기타'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!studentName.trim()) {
      setErrorMessage('학생 이름을 입력해주세요.');
      return;
    }
    if (!bookTitle.trim()) {
      setErrorMessage('도서명을 입력해주세요.');
      return;
    }
    if (!plotSummary.trim()) {
      setErrorMessage('줄거리를 작성해주세요.');
      return;
    }
    if (!impression.trim()) {
      setErrorMessage('소감 및 느낀점을 작성해주세요.');
      return;
    }

    setIsSubmitting(true);

    // Save student profile to localStorage
    localStorage.setItem(
      'last_student_info',
      JSON.stringify({ grade, classNum, studentName })
    );

    const newLog: ReadingLog = {
      id: 'log_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      grade,
      classNum,
      studentName: studentName.trim(),
      bookTitle: bookTitle.trim(),
      author: author.trim() || '미상',
      publisher: publisher.trim() || '미상',
      category,
      rating,
      readDate,
      plotSummary: plotSummary.trim(),
      impression: impression.trim(),
      createdAt: new Date().toISOString(),
      status: 'approved', // Default approved for smooth classroom workflow
    };

    // Save locally
    onAddLog(newLog);

    // Attempt Google Sheets Sync if URL configured
    let synced = false;
    if (googleConfig.webAppUrl && googleConfig.isEnabled) {
      synced = await postLogToGoogleSheets(newLog, googleConfig.webAppUrl);
      setSheetSyncStatus(synced ? 'success' : 'failed');
    } else {
      setSheetSyncStatus('none');
    }

    setIsSubmitting(false);
    setSubmittedLog(newLog);
  };

  const handleResetForm = () => {
    setSubmittedLog(null);
    setBookTitle('');
    setAuthor('');
    setPublisher('');
    setPlotSummary('');
    setImpression('');
    setRating(5);
    setSheetSyncStatus('none');
  };

  if (submittedLog) {
    return (
      <div className="max-w-2xl mx-auto my-8 p-8 bg-white rounded-3xl shadow-xl border border-indigo-100 text-center animate-in zoom-in-95 duration-300">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
          <CheckCircle className="w-10 h-10" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full mb-2">
          <Sparkles className="w-3.5 h-3.5" /> 제출 완료
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mb-2">
          독서기록장이 성공적으로 등록되었습니다! 🎉
        </h2>
        
        <p className="text-slate-600 text-sm mb-6 max-w-md mx-auto">
          <span className="font-semibold text-slate-800">{submittedLog.studentName}</span> 학생의 
          <span className="font-semibold text-indigo-600"> 『{submittedLog.bookTitle}』</span> 기록이 잘 전달되었습니다.
        </p>

        {/* Sync Status Banner */}
        {sheetSyncStatus === 'success' && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-3 mb-6 text-xs font-semibold flex items-center justify-center gap-2">
            <CloudCheck className="w-4 h-4 text-emerald-600" />
            <span>연동된 구글 시트에 실시간으로 기록이 추가되었습니다.</span>
          </div>
        )}

        {sheetSyncStatus === 'failed' && (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-3 mb-6 text-xs font-semibold flex items-center justify-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <span>구글 시트 연동 실패 (내부 저장소 LocalStorage에는 안전하게 보관됨)</span>
          </div>
        )}

        {/* Card Preview */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left mb-6 text-sm space-y-3">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <span className="font-bold text-slate-900 text-base">
              『{submittedLog.bookTitle}』
            </span>
            <span className="text-xs bg-indigo-100 text-indigo-800 font-bold px-2 py-0.5 rounded">
              {submittedLog.category}
            </span>
          </div>
          <div className="grid grid-cols-2 text-xs text-slate-600 gap-1">
            <p>• 지은이: {submittedLog.author}</p>
            <p>• 출판사: {submittedLog.publisher}</p>
            <p>• 읽은날짜: {submittedLog.readDate}</p>
            <p>• 학년/반/이름: {submittedLog.grade}학년 {submittedLog.classNum}반 {submittedLog.studentName}</p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3">
          <button
            onClick={handleResetForm}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md shadow-indigo-200 transition-all flex items-center gap-2 text-sm"
          >
            <PenTool className="w-4 h-4" />
            <span>또 다른 독서록 쓰기</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto my-6">
      {/* Form Card */}
      <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
        {/* Banner Header */}
        <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-slate-800 text-white p-6 md:p-8">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
              <PenTool className="w-6 h-6 text-indigo-200" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">오늘의 독서기록 작성하기</h2>
              <p className="text-indigo-200 text-xs md:text-sm mt-0.5">
                읽은 책의 마음속 울림과 생각을 차곡차곡 기록해보세요.
              </p>
            </div>
          </div>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="m-6 mb-0 p-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl text-sm flex items-center gap-2">
            <AlertCircle className="w-5 h-5 shrink-0 text-rose-500" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
          {/* Section 1: Student Profile */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <User className="w-4 h-4 text-indigo-600" />
              <span>학생 기본 정보</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">학년</label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                >
                  {[1, 2, 3, 4, 5, 6].map((g) => (
                    <option key={g} value={g}>
                      {g}학년
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">반</label>
                <select
                  value={classNum}
                  onChange={(e) => setClassNum(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                >
                  {Array.from({ length: 15 }, (_, i) => i + 1).map((c) => (
                    <option key={c} value={c}>
                      {c}반
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">학생 이름 *</label>
                <input
                  type="text"
                  placeholder="예: 홍길동"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  required
                />
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Section 2: Book Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span>도서 정보</span>
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">도서명 (책 제목) *</label>
              <input
                type="text"
                placeholder="도서명을 정확히 입력해 주세요"
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">지은이 (저자)</label>
                <input
                  type="text"
                  placeholder="예: 앙투안 드 생텍쥐페리"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">출판사</label>
                <input
                  type="text"
                  placeholder="예: 창비, 비룡소 등"
                  value={publisher}
                  onChange={(e) => setPublisher(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5 text-slate-400" /> 장르 / 분류
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" /> 독서 완료 일자
                </label>
                <input
                  type="date"
                  value={readDate}
                  onChange={(e) => setReadDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">추천 평점 (별점)</label>
                <div className="flex items-center space-x-1 py-1.5 px-3 bg-slate-50 border border-slate-200 rounded-xl justify-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className="p-1 hover:scale-110 transition-transform focus:outline-none"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Section 3: Plot Summary & Impression */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-indigo-600" />
                  줄거리 작성 *
                </span>
                <span className="text-[11px] text-slate-400 font-normal">
                  {plotSummary.length}자
                </span>
              </label>
              <textarea
                rows={4}
                placeholder="책의 전체적인 중심 내용이나 주요 줄거리를 작성해주세요."
                value={plotSummary}
                onChange={(e) => setPlotSummary(e.target.value)}
                className="w-full p-3.5 rounded-2xl border border-slate-200 bg-slate-50 text-slate-800 text-sm leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Heart className="w-4 h-4 text-rose-500" />
                  간단한 소감 및 느낀점 *
                </span>
                <span className="text-[11px] text-slate-400 font-normal">
                  {impression.length}자
                </span>
              </label>
              <textarea
                rows={4}
                placeholder="책을 읽고 가장 인상 깊었던 장면, 깨달은 점, 나의 변화나 다짐을 작성해주세요."
                value={impression}
                onChange={(e) => setImpression(e.target.value)}
                className="w-full p-3.5 rounded-2xl border border-slate-200 bg-slate-50 text-slate-800 text-sm leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>
          </div>

          {/* Form Submit Footer */}
          <div className="pt-4 flex items-center justify-between border-t border-slate-100">
            <div className="text-xs text-slate-400 hidden sm:block">
              * 구글 시트 연동 상태: {googleConfig.webAppUrl ? '실시간 연동 가동 중' : '로컬 자동 저장'}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center space-x-2 text-sm disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>제출 중입니다...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>독서기록 제출하기</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
