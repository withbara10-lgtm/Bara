import React, { useMemo } from 'react';
import { ReadingLog, Notice } from '../types';
import { 
  Trophy, 
  Crown, 
  Award, 
  Target, 
  Sparkles, 
  Bell, 
  Calendar, 
  BookOpen, 
  ChevronRight,
  Flame,
  CheckCircle2,
  Medal
} from 'lucide-react';

interface ReadingKingProps {
  logs: ReadingLog[];
  notices: Notice[];
  onSelectStudentLogs?: (studentName: string, grade: number, classNum: number) => void;
}

export const ReadingKing: React.FC<ReadingKingProps> = ({ logs, notices, onSelectStudentLogs }) => {
  // Current Month calculation
  const currentMonthStr = new Date().toISOString().slice(0, 7); // e.g. "2026-07"
  const currentMonthLabel = `${new Date().getMonth() + 1}월`;

  // Calculate top students this month
  const rankings = useMemo(() => {
    const studentMap: Record<string, { grade: number; classNum: number; studentName: string; count: number; categoryMap: Record<string, number> }> = {};

    logs.forEach((log) => {
      // Filter for this month or all logs if month entries sparse
      const key = `${log.grade}-${log.classNum}-${log.studentName}`;
      if (!studentMap[key]) {
        studentMap[key] = {
          grade: log.grade,
          classNum: log.classNum,
          studentName: log.studentName,
          count: 0,
          categoryMap: {},
        };
      }
      studentMap[key].count += 1;
      const cat = log.category || '기타';
      studentMap[key].categoryMap[cat] = (studentMap[key].categoryMap[cat] || 0) + 1;
    });

    const list = Object.values(studentMap);
    list.sort((a, b) => b.count - a.count);
    return list;
  }, [logs]);

  const top1 = rankings[0];
  const top2 = rankings[1];
  const top3 = rankings[2];

  // Class Goal calculations
  const classGoalTarget = 100;
  const totalReadCountThisMonth = logs.length;
  const goalPercent = Math.min(Math.round((totalReadCountThisMonth / classGoalTarget) * 100), 100);

  return (
    <div className="max-w-6xl mx-auto my-6 space-y-8">
      {/* Hero Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 rounded-3xl p-8 md:p-10 text-white shadow-2xl shadow-indigo-950/20 border border-indigo-700/50">
        <div className="absolute -right-12 -bottom-12 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-20 top-0 w-60 h-60 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/30 text-amber-300 text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{currentMonthLabel} 독서왕 명예의 전당</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              책 속에서 지혜를 넓히는 <br />
              <span className="text-amber-400">우리반 이달의 독서왕!</span> 👑
            </h2>

            <p className="text-indigo-200 text-xs md:text-sm leading-relaxed">
              가장 열정적으로 독서하고 깊은 생각을 기록한 친구들의 명예의 전당입니다. 
              오늘 한 권의 책을 더 읽고 도전해보세요!
            </p>
          </div>

          {/* Goal Progress Widget in Banner */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl w-full md:w-80 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="flex items-center gap-1.5 text-amber-300">
                <Target className="w-4 h-4" /> 학급 총 독서 목표
              </span>
              <span className="text-white">{totalReadCountThisMonth} / {classGoalTarget}권 ({goalPercent}%)</span>
            </div>

            <div className="w-full h-3 bg-indigo-950/60 rounded-full overflow-hidden border border-white/10 p-0.5">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-amber-300 rounded-full transition-all duration-1000 shadow-sm"
                style={{ width: `${goalPercent}%` }}
              />
            </div>

            <p className="text-[11px] text-indigo-200 text-center">
              🎉 달성 시 학급 독서 골든벨 파티 개최!
            </p>
          </div>
        </div>
      </div>

      {/* Podium Top 3 Winners */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <span>이달의 독서왕 BEST 3</span>
          </h3>
          <span className="text-xs text-slate-500">실시간 자동으로 집계됩니다.</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {/* 2nd Place Silver */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-lg shadow-slate-200/50 relative overflow-hidden flex flex-col justify-between order-2 md:order-1 hover:border-slate-300 transition-all">
            <div className="absolute top-0 left-0 right-0 h-2 bg-slate-300" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-black text-slate-600 text-lg shadow-inner">
                  🥈
                </span>
                <span className="text-xs bg-slate-100 text-slate-700 font-bold px-2.5 py-1 rounded-full">
                  2위 (은메달)
                </span>
              </div>

              {top2 ? (
                <div className="space-y-2 text-center my-4">
                  <div className="w-16 h-16 bg-slate-100 text-slate-700 rounded-2xl flex items-center justify-center text-xl font-bold mx-auto border border-slate-200">
                    {top2.studentName[0]}
                  </div>
                  <h4 className="text-lg font-extrabold text-slate-900">
                    {top2.studentName}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {top2.grade}학년 {top2.classNum}반
                  </p>
                  <div className="inline-block bg-slate-100 text-slate-800 text-sm font-black px-4 py-1.5 rounded-full border border-slate-200">
                    총 <span className="text-indigo-600">{top2.count}</span>권 작성
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-slate-400 text-xs">기록 집계 중...</div>
              )}
            </div>
          </div>

          {/* 1st Place Gold */}
          <div className="bg-gradient-to-b from-amber-50/80 to-white rounded-3xl p-6 border-2 border-amber-300 shadow-xl shadow-amber-500/10 relative overflow-hidden flex flex-col justify-between order-1 md:order-2 transform md:-translate-y-2 transition-all">
            <div className="absolute top-0 left-0 right-0 h-2.5 bg-gradient-to-r from-amber-400 to-amber-500" />
            <div className="absolute top-3 right-3">
              <Crown className="w-6 h-6 text-amber-500 animate-bounce" />
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="w-11 h-11 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center font-black text-amber-600 text-xl shadow-md">
                  🥇
                </span>
                <span className="text-xs bg-amber-400 text-amber-950 font-black px-3 py-1 rounded-full shadow-sm">
                  1위 (금메달 👑)
                </span>
              </div>

              {top1 ? (
                <div className="space-y-2 text-center my-4">
                  <div className="w-20 h-20 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center text-2xl font-black mx-auto border-2 border-amber-300 shadow-md">
                    {top1.studentName[0]}
                  </div>
                  <h4 className="text-xl font-black text-slate-900">
                    {top1.studentName}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {top1.grade}학년 {top1.classNum}반
                  </p>
                  <div className="inline-block bg-amber-400/30 text-amber-900 text-base font-black px-5 py-2 rounded-full border border-amber-300 shadow-xs">
                    총 <span className="text-indigo-700 font-extrabold">{top1.count}</span>권 작성
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-slate-400 text-xs">기록 집계 중...</div>
              )}
            </div>
          </div>

          {/* 3rd Place Bronze */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-lg shadow-slate-200/50 relative overflow-hidden flex flex-col justify-between order-3 md:order-3 hover:border-amber-200 transition-all">
            <div className="absolute top-0 left-0 right-0 h-2 bg-amber-700/60" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="w-10 h-10 rounded-full bg-amber-100/60 border border-amber-200 flex items-center justify-center font-black text-amber-800 text-lg shadow-inner">
                  🥉
                </span>
                <span className="text-xs bg-amber-100/80 text-amber-800 font-bold px-2.5 py-1 rounded-full">
                  3위 (동메달)
                </span>
              </div>

              {top3 ? (
                <div className="space-y-2 text-center my-4">
                  <div className="w-16 h-16 bg-amber-50 text-amber-800 rounded-2xl flex items-center justify-center text-xl font-bold mx-auto border border-amber-200">
                    {top3.studentName[0]}
                  </div>
                  <h4 className="text-lg font-extrabold text-slate-900">
                    {top3.studentName}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {top3.grade}학년 {top3.classNum}반
                  </p>
                  <div className="inline-block bg-slate-100 text-slate-800 text-sm font-black px-4 py-1.5 rounded-full border border-slate-200">
                    총 <span className="text-indigo-600">{top3.count}</span>권 작성
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-slate-400 text-xs">기록 집계 중...</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Leaderboard Table & Notice Board Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leaderboard Ranking Table */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-indigo-600" />
              <span>전체 학학생 독서 순위</span>
            </h3>
            <span className="text-xs text-slate-400">총 {rankings.length}명 참여</span>
          </div>

          <div className="divide-y divide-slate-100 overflow-x-auto">
            {rankings.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-400">등록된 독서 기록이 없습니다.</p>
            ) : (
              rankings.map((st, idx) => (
                <div
                  key={`${st.grade}-${st.classNum}-${st.studentName}`}
                  className="py-3.5 px-2 flex items-center justify-between hover:bg-slate-50/80 rounded-xl transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <span
                      className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center ${
                        idx === 0
                          ? 'bg-amber-400 text-amber-950 font-black'
                          : idx === 1
                          ? 'bg-slate-300 text-slate-800'
                          : idx === 2
                          ? 'bg-amber-600 text-white'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div>
                      <span className="font-bold text-slate-900 text-sm">{st.studentName}</span>
                      <span className="text-xs text-slate-400 ml-2">
                        {st.grade}학년 {st.classNum}반
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <span className="text-xs bg-indigo-50 text-indigo-700 font-bold px-3 py-1 rounded-full border border-indigo-100">
                      {st.count}권 완료
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Notice & Guidelines Widget */}
        <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Bell className="w-5 h-5 text-amber-500" />
              <span>독서 이벤트 공지사항</span>
            </h3>
          </div>

          <div className="space-y-3">
            {notices.map((n) => (
              <div
                key={n.id}
                className={`p-4 rounded-2xl border ${
                  n.isImportant
                    ? 'bg-amber-50/50 border-amber-200 text-slate-800'
                    : 'bg-slate-50 border-slate-200/80 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{n.title}</h4>
                  <span className="text-[10px] text-slate-400">{n.date}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{n.content}</p>
              </div>
            ))}
          </div>

          {/* Reward Info Box */}
          <div className="bg-indigo-50/70 p-4 rounded-2xl border border-indigo-100 text-xs text-indigo-900 space-y-2">
            <div className="font-bold text-indigo-950 flex items-center gap-1.5">
              <Medal className="w-4 h-4 text-indigo-600" />
              <span>이달의 독서왕 시상 안내</span>
            </div>
            <p className="text-slate-600 leading-normal">
              매월 말일 기준으로 독서록 작성 수가 가장 많고 진정성 있게 소감을 작성한 상위 학생들에게는 상장과 상품권이 증정됩니다!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
