import React, { useState } from 'react';
import { 
  BookOpen, 
  PenTool, 
  BookMarked, 
  Trophy, 
  GraduationCap, 
  Settings, 
  Menu, 
  X, 
  CloudCheck, 
  CloudOff,
  CheckCircle2
} from 'lucide-react';
import { GoogleSheetConfig } from '../types';

interface NavbarProps {
  activeTab: 'form' | 'my_journal' | 'reading_king' | 'teacher';
  setActiveTab: (tab: 'form' | 'my_journal' | 'reading_king' | 'teacher') => void;
  openGoogleModal: () => void;
  googleConfig: GoogleSheetConfig;
  isTeacherAuthenticated: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  openGoogleModal,
  googleConfig,
  isTeacherAuthenticated,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'form', label: '독서기록 쓰기', icon: PenTool, color: 'text-indigo-600' },
    { id: 'my_journal', label: '나의 독서록', icon: BookMarked, color: 'text-blue-600' },
    { id: 'reading_king', label: '이달의 독서왕', icon: Trophy, color: 'text-amber-500' },
    { id: 'teacher', label: '교사 대시보드', icon: GraduationCap, color: 'text-purple-600' },
  ] as const;

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('form')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-indigo-200">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-slate-900">
                  우리반 전자 독서기록장
                </h1>
                <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-indigo-200/60">
                  v1.2
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">
                스마트 구글 시트 연동 학급 독서 플랫폼
              </p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.color}`} />
                  <span>{item.label}</span>
                  {item.id === 'teacher' && isTeacherAuthenticated && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Google Sheet Sync Status Button */}
            <button
              onClick={openGoogleModal}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                googleConfig.webAppUrl && googleConfig.isEnabled
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
              title="구글 시트 연동 설정"
            >
              {googleConfig.webAppUrl && googleConfig.isEnabled ? (
                <>
                  <CloudCheck className="w-4 h-4 text-emerald-600" />
                  <span>구글시트 연동됨</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                </>
              ) : (
                <>
                  <CloudOff className="w-4 h-4 text-slate-400" />
                  <span>구글시트 미연동 (로컬)</span>
                  <Settings className="w-3.5 h-3.5 text-slate-400 ml-0.5" />
                </>
              )}
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center space-x-2 md:hidden">
            <button
              onClick={openGoogleModal}
              className="p-2 text-slate-600 rounded-lg hover:bg-slate-100"
              title="연동 설정"
            >
              <Settings className="w-5 h-5 text-indigo-600" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-2 pb-4 space-y-1 shadow-lg animate-in slide-in-from-top-2 duration-200">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : item.color}`} />
                  <span>{item.label}</span>
                </div>
                {item.id === 'teacher' && isTeacherAuthenticated && (
                  <span className="text-xs bg-emerald-500 text-white px-2 py-0.5 rounded-full">인증됨</span>
                )}
              </button>
            );
          })}

          <div className="pt-2 border-t border-slate-100 mt-2">
            <button
              onClick={() => {
                openGoogleModal();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-50 text-slate-700 border border-slate-200"
            >
              <span className="flex items-center gap-2">
                <Settings className="w-4 h-4 text-indigo-600" />
                구글 시트 연동 설정
              </span>
              <span className="text-[11px] text-indigo-600 font-bold">
                {googleConfig.webAppUrl ? '연동 중' : '설정하기'}
              </span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
