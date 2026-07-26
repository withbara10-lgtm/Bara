import React, { useState, useMemo } from 'react';
import { ReadingLog } from '../types';
import { exportLogsToCSV, exportLogsToJSON } from '../utils/storage';
import { 
  GraduationCap, 
  Lock, 
  Unlock, 
  Search, 
  Filter, 
  CheckCircle, 
  XCircle, 
  Trash2, 
  Download, 
  BarChart3, 
  BookOpen, 
  Users, 
  Clock, 
  Award,
  Eye,
  PlusCircle,
  RefreshCw,
  Sparkles,
  FileSpreadsheet
} from 'lucide-react';

interface TeacherDashboardProps {
  logs: ReadingLog[];
  onApproveLog: (id: string) => void;
  onDeleteLog: (id: string) => void;
  onSelectLog: (log: ReadingLog) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (auth: boolean) => void;
  onRefreshData?: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  logs,
  onApproveLog,
  onDeleteLog,
  onSelectLog,
  isAuthenticated,
  setIsAuthenticated,
  onRefreshData,
}) => {
  // Passcode gate state
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState(false);

  // Filters state
  const [gradeFilter, setGradeFilter] = useState<string>('all');
  const [classFilter, setClassFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Password verification
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === '1234') {
      setIsAuthenticated(true);
      setPasswordError(false);
      setPasswordInput('');
    } else {
      setPasswordError(true);
    }
  };

  // Filtered Logs
  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      if (gradeFilter !== 'all' && log.grade !== Number(gradeFilter)) return false;
      if (classFilter !== 'all' && log.classNum !== Number(classFilter)) return false;
      if (statusFilter !== 'all' && log.status !== statusFilter) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          log.studentName.toLowerCase().includes(q) ||
          log.bookTitle.toLowerCase().includes(q) ||
          log.author.toLowerCase().includes(q) ||
          log.publisher.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [logs, gradeFilter, classFilter, statusFilter, searchQuery]);

  // Statistics
  const totalLogs = logs.length;
  const approvedLogs = logs.filter((l) => l.status === 'approved').length;
  const pendingLogs = logs.filter((l) => l.status === 'pending').length;

  // Grade Breakdown
  const gradeBreakdown = useMemo(() => {
    const map: Record<number, number> = {};
    logs.forEach((l) => {
      map[l.grade] = (map[l.grade] || 0) + 1;
    });
    return map;
  }, [logs]);

  // Category Breakdown
  const categoryBreakdown = useMemo(() => {
    const map: Record<string, number> = {};
    logs.forEach((l) => {
      const cat = l.category || '기타';
      map[cat] = (map[cat] || 0) + 1;
    });
    return map;
  }, [logs]);

  // Password Login Screen
  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-12 p-8 bg-white rounded-3xl shadow-xl border border-slate-100 text-center space-y-6">
        <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto border border-indigo-100 shadow-xs">
          <Lock className="w-8 h-8" />
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">교사 전용 대시보드 로그인</h2>
          <p className="text-slate-500 text-xs mt-1">
            학생 독서 기록 관리 및 시트 연동 조회를 위해 비밀번호를 입력해주세요. <br />
            <span className="text-indigo-600 font-semibold">(초기 기본 비밀번호: 1234)</span>
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input
              type="password"
              placeholder="비밀번호 입력 (1234)"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-center font-bold text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              autoFocus
            />
            {passwordError && (
              <p className="text-rose-500 text-xs mt-1.5 font-medium">
                비밀번호가 일치하지 않습니다. (기본: 1234)
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md shadow-indigo-200 transition-colors text-sm flex items-center justify-center gap-2"
          >
            <Unlock className="w-4 h-4" />
            <span>대시보드 진입</span>
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto my-6 space-y-8">
      {/* Teacher Dashboard Header */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3.5 bg-purple-50 text-purple-600 rounded-2xl border border-purple-100">
            <GraduationCap className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">교사 전용 독서 관리 센터</h2>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                관리자 모드
              </span>
            </div>
            <p className="text-slate-500 text-xs mt-0.5">
              학생 전체 독서록 승인, 학급별 통계 분석 및 구글 시트 백업 데이터를 통합 관리합니다.
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {onRefreshData && (
            <button
              onClick={onRefreshData}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5"
              title="데이터 새로고침"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>새로고침</span>
            </button>
          )}

          <button
            onClick={() => exportLogsToCSV(logs)}
            className="px-3.5 py-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>CSV 엑셀 출력</span>
          </button>

          <button
            onClick={() => exportLogsToJSON(logs)}
            className="px-3.5 py-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>JSON 백업</span>
          </button>

          <button
            onClick={() => setIsAuthenticated(false)}
            className="px-3 py-2 bg-slate-100 text-slate-600 hover:bg-slate-200 text-xs font-semibold rounded-xl transition-colors"
          >
            로그아웃
          </button>
        </div>
      </div>

      {/* Analytics Overview Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">총 제출 독서록</span>
            <span className="text-2xl font-black text-slate-900 mt-1 block">{totalLogs}건</span>
          </div>
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">승인 완료 건수</span>
            <span className="text-2xl font-black text-emerald-600 mt-1 block">{approvedLogs}건</span>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <CheckCircle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">승인 대기 중</span>
            <span className="text-2xl font-black text-amber-600 mt-1 block">{pendingLogs}건</span>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold block">참여 학년 및 분류</span>
            <span className="text-2xl font-black text-purple-600 mt-1 block">
              {Object.keys(gradeBreakdown).length}개 학년
            </span>
          </div>
          <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
            <Users className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Category Distribution Cards */}
      <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-indigo-600" />
          <span>장르별 독서 분포 인포그래픽</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {Object.entries(categoryBreakdown).map(([cat, countVal]) => {
            const count = Number(countVal);
            const percentage = Math.round((count / (totalLogs || 1)) * 100);
            return (
              <div key={cat} className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/70 text-center">
                <span className="text-xs font-bold text-slate-600 block">{cat}</span>
                <span className="text-lg font-black text-indigo-900 my-1 block">{count}권</span>
                <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-indigo-600 h-full rounded-full"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-400 font-medium block mt-1">{percentage}%</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Log Management Table Section */}
      <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-600" />
            <span>학생 독서록 전체 통합 관리</span>
          </h3>

          {/* Table Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold bg-slate-50 text-slate-700"
            >
              <option value="all">전체 학년</option>
              {[1, 2, 3, 4, 5, 6].map((g) => (
                <option key={g} value={g}>{g}학년</option>
              ))}
            </select>

            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold bg-slate-50 text-slate-700"
            >
              <option value="all">전체 반</option>
              {Array.from({ length: 15 }, (_, i) => i + 1).map((c) => (
                <option key={c} value={c}>{c}반</option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold bg-slate-50 text-slate-700"
            >
              <option value="all">전체 상태</option>
              <option value="approved">승인됨</option>
              <option value="pending">대기중</option>
            </select>

            <div className="relative">
              <input
                type="text"
                placeholder="이름/도서명 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs font-medium bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            </div>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700 border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold">
                <th className="py-3 px-3">소속</th>
                <th className="py-3 px-3">학생명</th>
                <th className="py-3 px-3">도서명 / 지은이</th>
                <th className="py-3 px-3">장르</th>
                <th className="py-3 px-3">독서일자</th>
                <th className="py-3 px-3">상태</th>
                <th className="py-3 px-3 text-right">관리 / 상세</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-slate-400">
                    조건에 맞는 독서기록이 없습니다.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-semibold">
                        {log.grade}-{log.classNum}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-bold text-slate-900 whitespace-nowrap">
                      {log.studentName}
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-bold text-indigo-950 line-clamp-1">『{log.bookTitle}』</div>
                      <div className="text-[11px] text-slate-400">{log.author}</div>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded text-[11px] font-semibold">
                        {log.category}
                      </span>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-slate-500">
                      {log.readDate}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      {log.status === 'approved' ? (
                        <span className="text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full font-bold inline-flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" /> 승인됨
                        </span>
                      ) : (
                        <span className="text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full font-bold inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" /> 대기중
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-right whitespace-nowrap space-x-1">
                      <button
                        onClick={() => onSelectLog(log)}
                        className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg font-semibold text-xs"
                      >
                        보기
                      </button>

                      {log.status === 'pending' && (
                        <button
                          onClick={() => onApproveLog(log.id)}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold text-xs shadow-xs"
                        >
                          승인
                        </button>
                      )}

                      <button
                        onClick={() => {
                          if (confirm(`'${log.studentName}' 학생의 『${log.bookTitle}』 기록을 삭제하시겠습니까?`)) {
                            onDeleteLog(log.id);
                          }
                        }}
                        className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="삭제"
                      >
                        <Trash2 className="w-4 h-4 inline" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
