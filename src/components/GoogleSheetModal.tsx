import React, { useState } from 'react';
import { GoogleSheetConfig } from '../types';
import { GOOGLE_APPS_SCRIPT_CODE } from '../utils/googleScriptCode';
import { fetchLogsFromGoogleSheets } from '../utils/storage';
import { 
  X, 
  Copy, 
  Check, 
  Cloud, 
  ExternalLink, 
  Save, 
  TestTube, 
  AlertCircle, 
  CheckCircle2, 
  Code,
  HelpCircle,
  Sparkles
} from 'lucide-react';

interface GoogleSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: GoogleSheetConfig;
  onSaveConfig: (config: GoogleSheetConfig) => void;
}

export const GoogleSheetModal: React.FC<GoogleSheetModalProps> = ({
  isOpen,
  onClose,
  config,
  onSaveConfig,
}) => {
  const [webAppUrl, setWebAppUrl] = useState(config.webAppUrl || '');
  const [copied, setCopied] = useState(false);
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'failed'>('idle');
  const [testMessage, setTestMessage] = useState('');

  if (!isOpen) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleTestConnection = async () => {
    if (!webAppUrl.trim()) {
      setTestStatus('failed');
      setTestMessage('구글 앱스 스크립트 웹앱 URL을 입력해주세요.');
      return;
    }

    setTestStatus('testing');
    setTestMessage('구글 시트 연동을 테스트 중입니다...');

    const result = await fetchLogsFromGoogleSheets(webAppUrl.trim());
    if (result !== null) {
      setTestStatus('success');
      setTestMessage(`연동 성공! 구글 시트에서 총 ${result.length}건의 데이터를 확인했습니다.`);
    } else {
      setTestStatus('failed');
      setTestMessage('구글 시트 연동 실패. 웹앱 URL 및 배포 권한("모든 사용자/Anyone")을 확인해주세요.');
    }
  };

  const handleSave = () => {
    const isEnabled = Boolean(webAppUrl.trim());
    onSaveConfig({
      webAppUrl: webAppUrl.trim(),
      isEnabled,
      lastSyncedAt: new Date().toISOString(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 w-full max-w-3xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-slate-800 text-white p-6 relative shrink-0">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
              <Cloud className="w-6 h-6 text-indigo-200" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">구글 스프레드시트 실시간 연동 설정</h2>
              <p className="text-indigo-200 text-xs mt-0.5">
                학생들이 제출한 독서록이 구글 시트에 행으로 실시간 자동 저장되도록 설정합니다.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-indigo-200 hover:text-white hover:bg-white/10 rounded-full p-2 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 overflow-y-auto text-slate-800 flex-1">
          {/* Step 1: Web App URL Input */}
          <div className="bg-indigo-50/50 p-5 rounded-2xl border border-indigo-100/80 space-y-3">
            <label className="block text-sm font-bold text-slate-900 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                구글 앱스 스크립트 웹 앱 URL 입력
              </span>
              <span className="text-xs text-indigo-600 font-semibold">
                {webAppUrl ? '연동 설정 준비됨' : '미연동 (LocalStorage 사용 중)'}
              </span>
            </label>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="url"
                placeholder="https://script.google.com/macros/s/.../exec"
                value={webAppUrl}
                onChange={(e) => setWebAppUrl(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white font-mono text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-xs"
              />

              <button
                type="button"
                onClick={handleTestConnection}
                disabled={testStatus === 'testing'}
                className="px-4 py-2.5 bg-indigo-100 hover:bg-indigo-200 text-indigo-800 font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 shrink-0"
              >
                <TestTube className="w-4 h-4" />
                <span>연동 테스트</span>
              </button>
            </div>

            {testStatus === 'success' && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{testMessage}</span>
              </div>
            )}

            {testStatus === 'failed' && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{testMessage}</span>
              </div>
            )}
          </div>

          {/* Step 2: Step-by-step Setup Guide */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-indigo-600" />
              <span>구글 시트 연동 3단계 가이드</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold inline-flex items-center justify-center mb-2">
                  1
                </span>
                <p className="font-bold text-slate-800 mb-1">구글 시트 생성</p>
                <p className="text-slate-500 leading-normal">
                  구글 드라이브에서 새 스프레드시트를 만들고 메뉴의 [확장 프로그램] → [Apps Script]를 엽니다.
                </p>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold inline-flex items-center justify-center mb-2">
                  2
                </span>
                <p className="font-bold text-slate-800 mb-1">Code.gs 붙여넣기</p>
                <p className="text-slate-500 leading-normal">
                  아래 원본 코드를 복사하여 기존 내용을 지우고 전체 복사해 붙여넣습니다.
                </p>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold inline-flex items-center justify-center mb-2">
                  3
                </span>
                <p className="font-bold text-slate-800 mb-1">웹앱 배포 설정</p>
                <p className="text-slate-500 leading-normal">
                  우측 상단 [배포] → [새 배포] → 액세스 권한을 <span className="font-bold text-indigo-600">"모든 사용자(Anyone)"</span>로 설정 후 배포된 URL을 위에 입력합니다.
                </p>
              </div>
            </div>
          </div>

          {/* Step 3: Code.gs Source Code Block with Copy Button */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Code className="w-4 h-4 text-indigo-600" />
                <span>Code.gs 내장 소스코드</span>
              </span>

              <button
                type="button"
                onClick={handleCopyCode}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-xs transition-colors flex items-center gap-1.5 shadow-xs"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>복사 완료!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>코드 복사하기</span>
                  </>
                )}
              </button>
            </div>

            <div className="relative">
              <pre className="p-4 bg-slate-900 text-slate-100 rounded-2xl font-mono text-[11px] leading-relaxed max-h-56 overflow-y-auto border border-slate-800">
                <code>{GOOGLE_APPS_SCRIPT_CODE}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 border-t border-slate-100 px-6 py-4 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-400">
            * URL을 비워두시면 브라우저 내부 보관(LocalStorage) 모드로 동작합니다.
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 rounded-xl transition-colors"
            >
              취소
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-200 transition-colors flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>설정 저장하기</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
