/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { ReadingLog, GoogleSheetConfig, Notice } from './types';
import { 
  getStoredLogs, 
  saveStoredLogs, 
  getStoredConfig, 
  saveStoredConfig, 
  getStoredNotices, 
  fetchLogsFromGoogleSheets 
} from './utils/storage';

import { Navbar } from './components/Navbar';
import { ReadingForm } from './components/ReadingForm';
import { MyReadingJournal } from './components/MyReadingJournal';
import { ReadingKing } from './components/ReadingKing';
import { TeacherDashboard } from './components/TeacherDashboard';
import { DetailModal } from './components/DetailModal';
import { GoogleSheetModal } from './components/GoogleSheetModal';
import { QuoteHero } from './components/QuoteHero';
import { BookstoreShelf } from './components/BookstoreShelf';

import { BookOpen, Sparkles, Heart, Compass } from 'lucide-react';

export default function App() {
  // Navigation & View State
  const [activeTab, setActiveTab] = useState<'form' | 'my_journal' | 'reading_king' | 'teacher'>('form');
  const [selectedLog, setSelectedLog] = useState<ReadingLog | null>(null);
  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);
  const [prefilledBook, setPrefilledBook] = useState<{ title: string; author: string; publisher: string; category: string } | null>(null);

  // Core Data States
  const [logs, setLogs] = useState<ReadingLog[]>([]);
  const [googleConfig, setGoogleConfig] = useState<GoogleSheetConfig>({ webAppUrl: '', isEnabled: false });
  const [notices, setNotices] = useState<Notice[]>([]);
  const [isTeacherAuthenticated, setIsTeacherAuthenticated] = useState(false);

  const formRef = useRef<HTMLDivElement>(null);

  // Initialize from LocalStorage and sync with Google Sheets on mount
  useEffect(() => {
    const loadedLogs = getStoredLogs();
    const loadedConfig = getStoredConfig();
    const loadedNotices = getStoredNotices();

    setLogs(loadedLogs);
    setGoogleConfig(loadedConfig);
    setNotices(loadedNotices);

    // If Google Sheet WebApp URL is configured, attempt background sync
    if (loadedConfig.webAppUrl && loadedConfig.isEnabled) {
      fetchLogsFromGoogleSheets(loadedConfig.webAppUrl).then((fetched) => {
        if (fetched && fetched.length > 0) {
          // Merge fetched sheet logs with local state (prefer fetched or deduplicate by id)
          const map = new Map<string, ReadingLog>();
          loadedLogs.forEach((l) => map.set(l.id, l));
          fetched.forEach((l) => map.set(l.id, l));
          const merged = Array.from(map.values());
          merged.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
          setLogs(merged);
          saveStoredLogs(merged);
        }
      });
    }
  }, []);

  // Handlers
  const handleAddLog = (newLog: ReadingLog) => {
    const updated = [newLog, ...logs];
    setLogs(updated);
    saveStoredLogs(updated);
  };

  const handleApproveLog = (id: string) => {
    const updated = logs.map((l) => (l.id === id ? { ...l, status: 'approved' as const } : l));
    setLogs(updated);
    saveStoredLogs(updated);
  };

  const handleDeleteLog = (id: string) => {
    const updated = logs.filter((l) => l.id !== id);
    setLogs(updated);
    saveStoredLogs(updated);
  };

  const handleSaveGoogleConfig = (newConfig: GoogleSheetConfig) => {
    setGoogleConfig(newConfig);
    saveStoredConfig(newConfig);
  };

  const handleRefreshData = async () => {
    if (googleConfig.webAppUrl && googleConfig.isEnabled) {
      const fetched = await fetchLogsFromGoogleSheets(googleConfig.webAppUrl);
      if (fetched) {
        setLogs(fetched);
        saveStoredLogs(fetched);
      }
    } else {
      setLogs(getStoredLogs());
    }
  };

  const handleSelectBookForWriting = (title: string, author: string, publisher: string, category: string) => {
    setPrefilledBook({ title, author, publisher, category });
    setActiveTab('form');
    setTimeout(() => {
      if (formRef.current) {
        formRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-slate-50/70 font-sans text-slate-800 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openGoogleModal={() => setIsGoogleModalOpen(true)}
        googleConfig={googleConfig}
        isTeacherAuthenticated={isTeacherAuthenticated}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full space-y-6">
        {activeTab === 'form' && (
          <div className="space-y-6">
            {/* Bookstore & Library Dynamic Header Hero Banner */}
            <QuoteHero />

            {/* Curated Bookstore Recommended Bookshelf */}
            <BookstoreShelf onSelectBookForWriting={handleSelectBookForWriting} />

            {/* Reading Entry Form */}
            <div ref={formRef}>
              <ReadingForm
                onAddLog={handleAddLog}
                googleConfig={googleConfig}
                prefilledBook={prefilledBook}
              />
            </div>
          </div>
        )}

        {activeTab === 'my_journal' && (
          <MyReadingJournal
            logs={logs}
            onSelectLog={(log) => setSelectedLog(log)}
          />
        )}

        {activeTab === 'reading_king' && (
          <ReadingKing
            logs={logs}
            notices={notices}
          />
        )}

        {activeTab === 'teacher' && (
          <TeacherDashboard
            logs={logs}
            onApproveLog={handleApproveLog}
            onDeleteLog={handleDeleteLog}
            onSelectLog={(log) => setSelectedLog(log)}
            isAuthenticated={isTeacherAuthenticated}
            setIsAuthenticated={setIsTeacherAuthenticated}
            onRefreshData={handleRefreshData}
          />
        )}
      </main>

      {/* Detail Modal */}
      <DetailModal
        log={selectedLog}
        onClose={() => setSelectedLog(null)}
        onApprove={handleApproveLog}
        onDelete={handleDeleteLog}
        isTeacher={isTeacherAuthenticated}
      />

      {/* Google Sheets Config Modal */}
      <GoogleSheetModal
        isOpen={isGoogleModalOpen}
        onClose={() => setIsGoogleModalOpen(false)}
        config={googleConfig}
        onSaveConfig={handleSaveGoogleConfig}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200/80 py-6 px-4 mt-12 print:hidden">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
              <BookOpen className="w-3.5 h-3.5" />
            </div>
            <span className="font-semibold text-slate-700">우리반 전자 독서기록장</span>
            <span>•</span>
            <span>스마트 구글 시트 연동 학급 에듀테크 플랫폼</span>
          </div>

          <div className="flex items-center gap-1 text-slate-400">
            <span>함께 만드는 슬기로운 독서 습관</span>
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
          </div>
        </div>
      </footer>
    </div>
  );
}
