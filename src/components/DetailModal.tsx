import React from 'react';
import { ReadingLog } from '../types';
import { X, BookOpen, Calendar, User, Star, Award, Printer, CheckCircle, Clock, FileText, Heart } from 'lucide-react';

interface DetailModalProps {
  log: ReadingLog | null;
  onClose: () => void;
  onApprove?: (id: string) => void;
  onDelete?: (id: string) => void;
  isTeacher?: boolean;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  log,
  onClose,
  onApprove,
  onDelete,
  isTeacher = false,
}) => {
  if (!log) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 w-full max-w-2xl overflow-hidden my-8 print:shadow-none print:border-none print:m-0">
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-slate-800 text-white p-6 relative">
          <div className="flex items-center justify-between pr-8">
            <div className="flex items-center space-x-2">
              <span className="bg-indigo-500/30 text-indigo-100 text-xs font-semibold px-2.5 py-1 rounded-full border border-indigo-400/30">
                {log.grade}학년 {log.classNum}반
              </span>
              <span className="bg-white/20 text-white text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-md">
                {log.category}
              </span>
              {log.status === 'approved' ? (
                <span className="bg-emerald-500/30 text-emerald-100 text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-400/30 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" /> 승인완료
                </span>
              ) : (
                <span className="bg-amber-500/30 text-amber-100 text-xs font-semibold px-2.5 py-1 rounded-full border border-amber-400/30 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> 승인 대기중
                </span>
              )}
            </div>
          </div>

          <h2 className="text-2xl font-bold mt-3 text-white tracking-tight flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-indigo-200 shrink-0" />
            <span>{log.bookTitle}</span>
          </h2>

          <p className="text-indigo-200 text-sm mt-1 flex items-center gap-2">
            <span>지은이: {log.author || '미상'}</span>
            <span>•</span>
            <span>출판사: {log.publisher || '미상'}</span>
          </p>

          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-indigo-200 hover:text-white hover:bg-white/10 rounded-full p-2 transition-colors print:hidden"
            title="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 space-y-6 text-slate-800">
          {/* Metadata Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div>
              <span className="text-xs text-slate-400 block font-medium">학생 이름</span>
              <span className="text-sm font-semibold text-slate-700 flex items-center gap-1 mt-0.5">
                <User className="w-3.5 h-3.5 text-indigo-500" />
                {log.studentName}
              </span>
            </div>

            <div>
              <span className="text-xs text-slate-400 block font-medium">읽은 날짜</span>
              <span className="text-sm font-semibold text-slate-700 flex items-center gap-1 mt-0.5">
                <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                {log.readDate}
              </span>
            </div>

            <div>
              <span className="text-xs text-slate-400 block font-medium">평점</span>
              <div className="flex items-center gap-0.5 text-amber-400 mt-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-3.5 h-3.5 ${
                      star <= log.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs text-slate-400 block font-medium">제출 일시</span>
              <span className="text-xs font-medium text-slate-500 block mt-0.5">
                {new Date(log.createdAt).toLocaleDateString('ko-KR')}
              </span>
            </div>
          </div>

          {/* Plot Summary */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-600" />
              <span>줄거리 요약</span>
            </h3>
            <div className="bg-indigo-50/40 p-4 rounded-xl border border-indigo-100/60 text-slate-700 text-sm leading-relaxed whitespace-pre-wrap">
              {log.plotSummary || '작성된 줄거리가 없습니다.'}
            </div>
          </div>

          {/* Impression */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-500" />
              <span>감상 및 느낀점</span>
            </h3>
            <div className="bg-rose-50/30 p-4 rounded-xl border border-rose-100/60 text-slate-700 text-sm leading-relaxed whitespace-pre-wrap">
              {log.impression || '작성된 감상평이 없습니다.'}
            </div>
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="bg-slate-50 border-t border-slate-100 px-6 py-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>독서록 출력</span>
          </button>

          <div className="flex items-center gap-2">
            {isTeacher && log.status === 'pending' && onApprove && (
              <button
                onClick={() => {
                  onApprove(log.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg shadow-sm transition-colors"
              >
                <CheckCircle className="w-4 h-4" />
                <span>승인하기</span>
              </button>
            )}

            {isTeacher && onDelete && (
              <button
                onClick={() => {
                  if (confirm('이 독서 기록을 정말 삭제하시겠습니까?')) {
                    onDelete(log.id);
                    onClose();
                  }
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 border border-rose-200 px-3 py-2 rounded-lg hover:bg-rose-100 transition-colors"
              >
                <span>삭제</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 px-4 py-2 rounded-lg transition-colors"
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
